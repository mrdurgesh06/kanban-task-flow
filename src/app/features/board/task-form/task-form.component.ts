import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Task } from '../../../models/task.model';
import { Column } from '../../../models/column.model';
import { ModalComponent } from '../../../shared/modal/modal.component';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, ModalComponent],
  template: `
    <app-modal [title]="task ? 'Edit Task' : 'Create New Task'" (close)="cancel.emit()">
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Title *</label>
          <input formControlName="title" class="form-control"
            [class.error]="submitted && f['title'].errors"
            placeholder="Task title...">
          @if (submitted && f['title'].errors) {
            <span class="error-msg">Title is required</span>
          }
        </div>
        <div class="form-group">
          <label>Description</label>
          <textarea formControlName="description" class="form-control" rows="3"
            placeholder="Describe the task..."></textarea>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Priority</label>
            <select formControlName="priority" class="form-control">
              <option value="low">🟢 Low</option>
              <option value="medium">🟡 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>
          <div class="form-group">
            <label>Due Date</label>
            <input type="date" formControlName="dueDate" class="form-control">
          </div>
        </div>
        <div class="form-group">
          <label>Assign To</label>
          <input formControlName="assignTo" class="form-control"
            placeholder="Team member name..."
            list="assignees-list">
          <datalist id="assignees-list">
            @for (name of existingAssignees; track name) {
              <option [value]="name">{{ name }}</option>
            }
          </datalist>
        </div>
        @if (columns.length > 1 && !task) {
          <div class="form-group">
            <label>Add to Column</label>
            <select formControlName="columnId" class="form-control">
              @for (col of columns; track col.id) {
                <option [value]="col.id">{{ col.name }}</option>
              }
            </select>
          </div>
        }
        <div class="form-actions">
          <button type="button" class="btn btn-ghost" (click)="cancel.emit()">Cancel</button>
          <button type="submit" class="btn btn-primary">
            @if (task) { 💾 Save Changes } @else { ➕ Add Task }
          </button>
        </div>
      </form>
    </app-modal>
  `,
  styles: [`
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    textarea.form-control {
      resize: vertical;
      min-height: 80px;
    }
    select.form-control {
      cursor: pointer;
    }
    .form-actions {
      display: flex;
      gap: 10px;
      justify-content: flex-end;
      margin-top: 8px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
    }
    @media (max-width: 480px) {
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class TaskFormComponent implements OnInit {
  @Input() task: Task | null = null;
  @Input() defaultColumnId = '';
  @Input() columns: Column[] = [];
  @Input() existingAssignees: string[] = [];
  @Output() save = new EventEmitter<{ data: Omit<Task, 'id' | 'createdAt'>; columnId: string }>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  submitted = false;

  form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    priority: ['medium'],
    dueDate: [''],
    assignTo: [''],
    columnId: ['']
  });

  get f() { return this.form.controls; }

  ngOnInit() {
    const colId = this.task?.columnId || this.defaultColumnId || this.columns[0]?.id || '';
    if (this.task) {
      this.form.patchValue({
        title: this.task.title,
        description: this.task.description,
        priority: this.task.priority,
        dueDate: this.task.dueDate,
        assignTo: this.task.assignTo,
        columnId: this.task.columnId
      });
    } else {
      this.form.patchValue({ columnId: colId });
    }
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) return;
    const v = this.form.value;
    const columnId = this.task ? this.task.columnId : (v.columnId || this.defaultColumnId);
    this.save.emit({
      data: {
        title: v.title!,
        description: v.description || '',
        priority: (v.priority as any) || 'medium',
        dueDate: v.dueDate || '',
        assignTo: v.assignTo || '',
        columnId: columnId!
      },
      columnId: columnId!
    });
  }
}
