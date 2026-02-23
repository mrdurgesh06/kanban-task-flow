import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="task-card" [class.overdue]="isOverdue">
      <div class="task-card-header">
        <span class="badge" [class]="'badge-' + task.priority">{{ task.priority }}</span>
        <div class="task-card-actions">
          <button class="icon-btn" (click)="edit.emit(task)" title="Edit">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="icon-btn danger" (click)="delete.emit(task.id)" title="Delete">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
            </svg>
          </button>
        </div>
      </div>

      <h4 class="task-title">{{ task.title }}</h4>

      @if (task.description) {
        <p class="task-desc">{{ task.description }}</p>
      }

      <div class="task-card-footer">
        <div class="task-meta">
          @if (task.dueDate) {
            <span class="due-date" [class.overdue-date]="isOverdue">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {{ formatDate(task.dueDate) }}
            </span>
          }
        </div>
        <div class="task-assignee">
          @if (task.assignTo) {
            <div class="avatar" [title]="task.assignTo">{{ getInitials(task.assignTo) }}</div>
          } @else {
            <span class="badge badge-unassigned">Unassigned</span>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .task-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 14px;
      cursor: grab;
      transition: var(--transition);
      position: relative;
    }

    .task-card:hover {
      box-shadow: var(--shadow);
      border-color: var(--primary);
      transform: translateY(-1px);
    }

    .task-card.overdue {
      border-left: 3px solid var(--danger);
    }

    .task-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .task-card-actions {
      display: flex;
      gap: 4px;
      opacity: 0;
      transition: var(--transition);
    }

    .task-card:hover .task-card-actions {
      opacity: 1;
    }

    .icon-btn {
      width: 26px; height: 26px;
      border-radius: 6px;
      background: var(--surface-2);
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-muted);
      transition: var(--transition);
    }

    .icon-btn:hover {
      background: var(--primary);
      color: white;
    }

    .icon-btn.danger:hover {
      background: var(--danger);
      color: white;
    }

    .task-title {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 6px;
      line-height: 1.4;
    }

    .task-desc {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 1.5;
      margin-bottom: 10px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .task-card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 10px;
    }

    .task-meta {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .due-date {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      color: var(--text-muted);
      font-weight: 500;
    }

    .due-date.overdue-date {
      color: var(--danger);
      font-weight: 600;
    }

    .task-assignee {
      display: flex;
      align-items: center;
    }
  `]
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();

  get isOverdue(): boolean {
    if (!this.task.dueDate) return false;
    return new Date(this.task.dueDate) < new Date();
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
}
