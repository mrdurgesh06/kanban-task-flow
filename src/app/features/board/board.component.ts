import {
  Component, inject, computed, signal, ChangeDetectionStrategy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem
} from '@angular/cdk/drag-drop';
import { BoardService } from '../../core/services/board.service';
import { Column } from '../../models/column.model';
import { Task } from '../../models/task.model';
import { TaskCardComponent } from './task-card/task-card.component';
import { TaskFormComponent } from './task-form/task-form.component';
import { ModalComponent } from '../../shared/modal/modal.component';

@Component({
  selector: 'app-board',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, DragDropModule, TaskCardComponent, TaskFormComponent, ModalComponent],
  template: `
    <div class="board-page">
      <!-- Header -->
      <div class="board-header">
        <div class="board-title-area">
          <h1 class="board-title">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="6" height="18" rx="1"/>
              <rect x="10" y="3" width="6" height="12" rx="1"/>
              <rect x="18" y="3" width="4" height="8" rx="1"/>
            </svg>
            Kanban Board
          </h1>
          <span class="task-count-badge">{{ totalTasks() }} tasks</span>
        </div>
        <div class="board-controls">
          <!-- Filters -->
          <div class="filter-group">
            <input class="filter-input" [(ngModel)]="filterAssignee" placeholder="🔍 Filter by person..."
              (ngModelChange)="applyFilter()">
            <select class="filter-input" [(ngModel)]="filterPriority" (ngModelChange)="applyFilter()">
              <option value="">All Priorities</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
          </div>
          <button class="btn btn-primary btn-sm" (click)="openAddTask()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Task
          </button>
          <button class="btn btn-ghost btn-sm" (click)="showAddColumn = true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            Add Column
          </button>
        </div>
      </div>

      <!-- Board -->
      <div class="board-container" cdkDropList cdkDropListOrientation="horizontal"
        [cdkDropListData]="columns()"
        (cdkDropListDropped)="dropColumn($event)">

        @for (col of filteredColumns(); track col.id) {
          <div class="kanban-col" cdkDrag [cdkDragData]="col">
            <div class="col-header">
              <div class="col-title-area">
                @if (editingColId() === col.id) {
                  <input class="col-name-input" [value]="col.name"
                    #colInput
                    (blur)="saveColName(col.id, colInput.value)"
                    (keydown.enter)="saveColName(col.id, colInput.value)"
                    (keydown.escape)="editingColId.set(null)"
                    [autofocus]="true">
                } @else {
                  <span class="col-name" (dblclick)="editingColId.set(col.id)">{{ col.name }}</span>
                }
                <span class="col-count">{{ col.tasks.length }}</span>
              </div>
              <div class="col-actions">
                <button class="icon-btn-sm" (click)="editingColId.set(col.id)" title="Rename">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                </button>
                <button class="icon-btn-sm danger" (click)="confirmDeleteCol(col)" title="Delete">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Task Drop List -->
            <div class="task-list"
              cdkDropList
              [id]="col.id"
              [cdkDropListData]="col.tasks"
              [cdkDropListConnectedTo]="connectedLists()"
              (cdkDropListDropped)="dropTask($event, col.id)">

              @for (task of col.tasks; track task.id) {
                <div cdkDrag [cdkDragData]="task">
                  <app-task-card [task]="task"
                    (edit)="openEditTask($event)"
                    (delete)="confirmDeleteTask($event)" />
                  <div *cdkDragPlaceholder class="task-placeholder"></div>
                </div>
              }

              @if (col.tasks.length === 0) {
                <div class="empty-col">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
                  </svg>
                  <p>No tasks yet</p>
                  <button class="btn btn-ghost btn-sm" (click)="openAddTask(col.id)">Add task</button>
                </div>
              }
            </div>

            <!-- Quick Add -->
            <button class="quick-add-btn" (click)="openAddTask(col.id)">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add card
            </button>
          </div>
        }
      </div>
    </div>

    <!-- Task Form Modal -->
    @if (showTaskForm()) {
      <app-task-form
        [task]="editingTask()"
        [defaultColumnId]="addToColumnId()"
        [columns]="columns()"
        [existingAssignees]="existingAssignees()"
        (save)="onTaskSave($event)"
        (cancel)="showTaskForm.set(false); editingTask.set(null)" />
    }

    <!-- Add Column Modal -->
    @if (showAddColumn) {
      <app-modal title="Add New Column" (close)="showAddColumn = false">
        <div class="form-group">
          <label>Column Name</label>
          <input class="form-control" [(ngModel)]="newColName" placeholder="e.g. Review, Testing..."
            (keydown.enter)="addColumn()">
        </div>
        <div class="modal-actions">
          <button class="btn btn-ghost" (click)="showAddColumn = false">Cancel</button>
          <button class="btn btn-primary" (click)="addColumn()" [disabled]="!newColName.trim()">Add Column</button>
        </div>
      </app-modal>
    }

    <!-- Delete Task Confirm -->
    @if (deleteTaskId()) {
      <app-modal title="Delete Task" (close)="deleteTaskId.set(null)">
        <p style="color: var(--text-secondary); margin-bottom: 20px;">Are you sure you want to delete this task? This action cannot be undone.</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" (click)="deleteTaskId.set(null)">Cancel</button>
          <button class="btn btn-danger" (click)="doDeleteTask()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
            </svg>
            Delete Task
          </button>
        </div>
      </app-modal>
    }

    <!-- Delete Col Confirm -->
    @if (deleteColTarget()) {
      <app-modal title="Delete Column" (close)="deleteColTarget.set(null)">
        <p style="color: var(--text-secondary); margin-bottom: 8px;">
          Delete column <strong>"{{ deleteColTarget()!.name }}"</strong>?
        </p>
        <p style="font-size: 13px; color: var(--danger); margin-bottom: 20px;">
          ⚠ All {{ deleteColTarget()!.tasks.length }} tasks in this column will also be deleted.
        </p>
        <div class="modal-actions">
          <button class="btn btn-ghost" (click)="deleteColTarget.set(null)">Cancel</button>
          <button class="btn btn-danger" (click)="doDeleteColumn()">Delete Column</button>
        </div>
      </app-modal>
    }
  `,
  styles: [`
    .board-page {
      padding: 24px 32px;
      height: calc(100vh - var(--navbar-height) - 80px);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .board-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
      flex-shrink: 0;
      flex-wrap: wrap;
      gap: 12px;
    }

    .board-title-area {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .board-title {
      font-size: 22px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .task-count-badge {
      background: var(--primary);
      color: white;
      padding: 3px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
    }

    .board-controls {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .filter-group {
      display: flex;
      gap: 8px;
    }

    .filter-input {
      padding: 8px 12px;
      border: 1.5px solid var(--border);
      border-radius: var(--radius-sm);
      background: var(--surface);
      color: var(--text-primary);
      font-size: 13px;
      font-family: var(--font);
      transition: var(--transition);
      min-width: 160px;
    }

    .filter-input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(79,70,229,0.12);
    }

    /* Board Container */
    .board-container {
      display: flex;
      gap: 18px;
      overflow-x: auto;
      overflow-y: hidden;
      flex: 1;
      padding-bottom: 16px;
      align-items: flex-start;
    }

    /* Kanban Column */
    .kanban-col {
      min-width: 296px;
      width: 296px;
      background: var(--surface-2);
      border-radius: var(--radius);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      max-height: 100%;
      flex-shrink: 0;
    }

    .col-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 14px 12px;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }

    .col-title-area {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1;
    }

    .col-name {
      font-weight: 700;
      font-size: 14px;
      font-family: var(--font-heading);
      cursor: pointer;
    }

    .col-name-input {
      border: 1.5px solid var(--primary);
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 14px;
      font-weight: 700;
      font-family: var(--font-heading);
      background: var(--surface);
      color: var(--text-primary);
      width: 140px;
      outline: none;
    }

    .col-count {
      background: var(--border);
      color: var(--text-secondary);
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
    }

    .col-actions {
      display: flex;
      gap: 4px;
    }

    .icon-btn-sm {
      width: 26px; height: 26px;
      border-radius: 6px;
      background: transparent;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: var(--transition);
    }

    .icon-btn-sm:hover {
      background: var(--surface);
      color: var(--primary);
    }

    .icon-btn-sm.danger:hover {
      background: #FEF2F2;
      color: var(--danger);
    }

    /* Task list */
    .task-list {
      flex: 1;
      overflow-y: auto;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-height: 80px;
    }

    .task-placeholder {
      height: 80px;
      border: 2px dashed var(--primary);
      border-radius: var(--radius);
      background: rgba(79,70,229,0.05);
    }

    .empty-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 32px 16px;
      color: var(--text-muted);
      text-align: center;
      gap: 10px;
    }

    .empty-col p {
      font-size: 13px;
    }

    .quick-add-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 10px 14px;
      background: transparent;
      border: none;
      border-top: 1px solid var(--border);
      cursor: pointer;
      color: var(--text-muted);
      font-size: 13px;
      width: 100%;
      transition: var(--transition);
      border-radius: 0 0 var(--radius) var(--radius);
      font-family: var(--font);
    }

    .quick-add-btn:hover {
      background: var(--surface);
      color: var(--primary);
    }

    .modal-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }

    @media (max-width: 768px) {
      .board-page { padding: 16px; }
      .filter-group { display: none; }
    }
  `]
})
export class BoardComponent {
  private boardSvc = inject(BoardService);

  columns = this.boardSvc.columns;

  showTaskForm = signal(false);
  editingTask = signal<Task | null>(null);
  addToColumnId = signal('');
  editingColId = signal<string | null>(null);
  deleteTaskId = signal<string | null>(null);
  deleteColTarget = signal<Column | null>(null);

  showAddColumn = false;
  newColName = '';
  filterAssignee = '';
  filterPriority = '';

  filteredColumns = computed(() => {
    if (!this.filterAssignee && !this.filterPriority) return this.columns();
    return this.columns().map(col => ({
      ...col,
      tasks: col.tasks.filter(t => {
        const matchAssignee = !this.filterAssignee ||
          t.assignTo.toLowerCase().includes(this.filterAssignee.toLowerCase());
        const matchPriority = !this.filterPriority || t.priority === this.filterPriority;
        return matchAssignee && matchPriority;
      })
    }));
  });

  totalTasks = computed(() => this.columns().reduce((s, c) => s + c.tasks.length, 0));

  connectedLists = computed(() => this.columns().map(c => c.id));

  existingAssignees = computed(() => {
    const names = this.boardSvc.getAllTasks().map(t => t.assignTo).filter(Boolean);
    return [...new Set(names)];
  });

  applyFilter() {} // triggers computed

  openAddTask(colId?: string) {
    this.editingTask.set(null);
    this.addToColumnId.set(colId || this.columns()[0]?.id || '');
    this.showTaskForm.set(true);
  }

  openEditTask(task: Task) {
    this.editingTask.set(task);
    this.showTaskForm.set(true);
  }

  onTaskSave(event: { data: Omit<Task, 'id' | 'createdAt'>; columnId: string }) {
    const editing = this.editingTask();
    if (editing) {
      this.boardSvc.updateTask(editing.id, event.data);
    } else {
      this.boardSvc.addTask(event.columnId, event.data);
    }
    this.showTaskForm.set(false);
    this.editingTask.set(null);
  }

  confirmDeleteTask(taskId: string) {
    this.deleteTaskId.set(taskId);
  }

  doDeleteTask() {
    const id = this.deleteTaskId();
    if (id) this.boardSvc.deleteTask(id);
    this.deleteTaskId.set(null);
  }

  confirmDeleteCol(col: Column) {
    this.deleteColTarget.set(col);
  }

  doDeleteColumn() {
    const col = this.deleteColTarget();
    if (col) this.boardSvc.deleteColumn(col.id);
    this.deleteColTarget.set(null);
  }

  saveColName(colId: string, name: string) {
    if (name.trim()) {
      this.boardSvc.updateColumnName(colId, name.trim());
    }
    this.editingColId.set(null);
  }

  addColumn() {
    if (!this.newColName.trim()) return;
    this.boardSvc.addColumn(this.newColName.trim());
    this.newColName = '';
    this.showAddColumn = false;
  }

  dropTask(event: CdkDragDrop<Task[]>, toColumnId: string) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      this.boardSvc.reorderTasks(toColumnId, event.container.data);
    } else {
      const fromColumnId = event.previousContainer.id;
      const task = event.previousContainer.data[event.previousIndex];
      transferArrayItem(event.previousContainer.data, event.container.data,
        event.previousIndex, event.currentIndex);
      this.boardSvc.moveTask(task.id, fromColumnId, toColumnId, event.currentIndex);
    }
  }

  dropColumn(event: CdkDragDrop<Column[]>) {
    const cols = [...this.columns()];
    moveItemInArray(cols, event.previousIndex, event.currentIndex);
    this.boardSvc.reorderColumns(cols);
  }
}
