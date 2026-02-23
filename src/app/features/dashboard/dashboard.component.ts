import { Component, inject, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardService } from '../../core/services/board.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="page-container">
      <div class="dash-header fade-in">
        <div>
          <h1 class="page-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
            Dashboard
          </h1>
          <p class="page-sub">Hi {{ userName() }}! Here's your team's progress overview.</p>
        </div>
        <div class="last-update">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          Live data from LocalStorage
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="stat-grid fade-in">
        <div class="stat-card total">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().total }}</div>
            <div class="stat-label">Total Tasks</div>
          </div>
        </div>
        <div class="stat-card todo">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().todo }}</div>
            <div class="stat-label">To Do</div>
          </div>
        </div>
        <div class="stat-card inprogress">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().inProgress }}</div>
            <div class="stat-label">In Progress</div>
          </div>
        </div>
        <div class="stat-card done">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().done }}</div>
            <div class="stat-label">Done</div>
          </div>
        </div>
        <div class="stat-card overdue">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().overdue }}</div>
            <div class="stat-label">Overdue</div>
          </div>
        </div>
        <div class="stat-card completion">
          <div class="stat-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ stats().completion }}%</div>
            <div class="stat-label">Completion</div>
          </div>
        </div>
      </div>

      <!-- Progress + Column breakdown -->
      <div class="dash-grid">
        <!-- Overall Progress -->
        <div class="card slide-in">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
              <line x1="6" y1="20" x2="6" y2="14"/>
            </svg>
            Overall Progress
          </h3>
          <div class="progress-section">
            <div class="progress-label">
              <span>Completion Rate</span>
              <strong>{{ stats().completion }}%</strong>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" [style.width]="stats().completion + '%'"></div>
            </div>
          </div>

          <!-- Column breakdown -->
          @for (col of columnBreakdown(); track col.id) {
            <div class="col-breakdown">
              <div class="col-breakdown-header">
                <span class="col-breakdown-name">{{ col.name }}</span>
                <span class="col-breakdown-count">{{ col.count }} tasks</span>
              </div>
              <div class="progress-bar-bg small">
                <div class="progress-bar-fill col-fill" [style.width]="col.percent + '%'"></div>
              </div>
            </div>
          }

          @if (stats().total === 0) {
            <div class="empty-state">
              <p>No tasks yet. <a href="/board">Create some tasks</a> on the board!</p>
            </div>
          }
        </div>

        <!-- CSS Status Chart -->
        <div class="card slide-in">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/>
            </svg>
            Status Distribution
          </h3>
          @if (stats().total > 0) {
            <div class="donut-wrapper">
              <div class="donut-chart">
                <div class="donut-center">
                  <div class="donut-num">{{ stats().total }}</div>
                  <div class="donut-lbl">Total</div>
                </div>
              </div>
              <div class="chart-legend">
                @for (col of columnBreakdown(); track col.id) {
                  <div class="legend-item">
                    <div class="legend-dot" [style.background]="col.color"></div>
                    <span class="legend-name">{{ col.name }}</span>
                    <span class="legend-count">{{ col.count }}</span>
                    <span class="legend-pct">{{ col.percent }}%</span>
                  </div>
                }
              </div>
            </div>
            <div class="stacked-bar">
              @for (col of columnBreakdown(); track col.id) {
                @if (col.percent > 0) {
                  <div class="stacked-segment" [style.width]="col.percent + '%'"
                    [style.background]="col.color" [title]="col.name + ': ' + col.count"></div>
                }
              }
            </div>
          } @else {
            <div class="empty-state">No data to display.</div>
          }
        </div>

        <!-- Tasks Per Person -->
        <div class="card slide-in">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
            Tasks Per Team Member
          </h3>
          @if (stats().perPerson.length > 0) {
            <div class="person-list">
              @for (person of stats().perPerson; track person.name) {
                <div class="person-row">
                  <div class="avatar">{{ getInitials(person.name) }}</div>
                  <div class="person-info">
                    <div class="person-name">{{ person.name }}</div>
                    <div class="person-bar-bg">
                      <div class="person-bar-fill"
                        [style.width]="getPersonWidth(person.count) + '%'"></div>
                    </div>
                  </div>
                  <span class="person-count">{{ person.count }}</span>
                </div>
              }
            </div>
          } @else {
            <div class="empty-state">No assignments yet.</div>
          }
        </div>

        <!-- Priority breakdown -->
        <div class="card slide-in">
          <h3 class="card-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
              <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            Priority Breakdown
          </h3>
          <div class="priority-chart">
            @for (p of priorityBreakdown(); track p.label) {
              <div class="priority-row">
                <span class="badge" [class]="'badge-' + p.key">{{ p.label }}</span>
                <div class="priority-bar-bg">
                  <div class="priority-bar-fill" [style.width]="p.percent + '%'"
                    [style.background]="p.color"></div>
                </div>
                <span class="priority-count">{{ p.count }}</span>
              </div>
            }
          </div>
          @if (stats().total === 0) {
            <div class="empty-state">No tasks to analyze.</div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-title {
      font-size: 28px;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 4px;
    }
    .page-sub {
      color: var(--text-secondary);
      font-size: 14px;
    }
    .dash-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 28px;
      flex-wrap: wrap;
      gap: 12px;
    }
    .last-update {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--text-muted);
      background: var(--surface-2);
      padding: 6px 12px;
      border-radius: 20px;
      border: 1px solid var(--border);
    }

    /* Stat Grid */
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 16px;
      margin-bottom: 28px;
    }
    .stat-card {
      background: var(--surface);
      border-radius: var(--radius);
      padding: 20px;
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: 14px;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
    }
    .stat-card:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow);
    }
    .stat-icon {
      width: 44px; height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .stat-card.total .stat-icon { background: #EEF2FF; color: var(--primary); }
    .stat-card.todo .stat-icon { background: #FFF7ED; color: #EA580C; }
    .stat-card.inprogress .stat-icon { background: #FEF3C7; color: #D97706; }
    .stat-card.done .stat-icon { background: #F0FDF4; color: #16A34A; }
    .stat-card.overdue .stat-icon { background: #FEF2F2; color: var(--danger); }
    .stat-card.completion .stat-icon { background: #F5F3FF; color: #7C3AED; }

    :host-context(body.dark-mode) .stat-card.total .stat-icon { background: rgba(79,70,229,0.15); }
    :host-context(body.dark-mode) .stat-card.todo .stat-icon { background: rgba(234,88,12,0.15); }
    :host-context(body.dark-mode) .stat-card.inprogress .stat-icon { background: rgba(217,119,6,0.15); }
    :host-context(body.dark-mode) .stat-card.done .stat-icon { background: rgba(22,163,74,0.15); }
    :host-context(body.dark-mode) .stat-card.overdue .stat-icon { background: rgba(239,68,68,0.15); }
    :host-context(body.dark-mode) .stat-card.completion .stat-icon { background: rgba(124,58,237,0.15); }

    .stat-number {
      font-size: 28px;
      font-weight: 800;
      font-family: var(--font-heading);
      line-height: 1;
    }
    .stat-label {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 600;
      margin-top: 2px;
    }

    /* Dash Grid */
    .dash-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
      gap: 20px;
    }
    .card-title {
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-primary);
    }

    /* Progress */
    .progress-section {
      margin-bottom: 20px;
    }
    .progress-label {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 8px;
    }
    .progress-label strong {
      color: var(--primary);
      font-weight: 700;
    }
    .progress-bar-bg {
      height: 10px;
      background: var(--surface-2);
      border-radius: 5px;
      overflow: hidden;
    }
    .progress-bar-bg.small { height: 6px; }
    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 5px;
      transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .col-fill {
      background: linear-gradient(90deg, var(--primary-light), var(--secondary));
    }
    .col-breakdown {
      margin-bottom: 12px;
    }
    .col-breakdown-header {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 5px;
    }
    .col-breakdown-name { font-weight: 600; }
    .col-breakdown-count { color: var(--text-muted); }

    /* Donut */
    .donut-wrapper {
      display: flex;
      align-items: center;
      gap: 24px;
      margin-bottom: 16px;
    }
    .donut-chart {
      width: 100px; height: 100px;
      border-radius: 50%;
      background: conic-gradient(
        var(--primary) 0deg 120deg,
        var(--warning) 120deg 200deg,
        var(--success) 200deg 360deg
      );
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      position: relative;
    }
    .donut-center {
      width: 68px; height: 68px;
      border-radius: 50%;
      background: var(--surface);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .donut-num {
      font-size: 20px;
      font-weight: 800;
      font-family: var(--font-heading);
      color: var(--text-primary);
    }
    .donut-lbl {
      font-size: 9px;
      color: var(--text-muted);
      font-weight: 600;
      text-transform: uppercase;
    }
    .chart-legend {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }
    .legend-dot {
      width: 10px; height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .legend-name {
      flex: 1;
      color: var(--text-secondary);
    }
    .legend-count {
      font-weight: 700;
      color: var(--text-primary);
      min-width: 20px;
    }
    .legend-pct {
      color: var(--text-muted);
      min-width: 36px;
      text-align: right;
    }
    .stacked-bar {
      display: flex;
      height: 8px;
      border-radius: 4px;
      overflow: hidden;
      gap: 1px;
    }
    .stacked-segment {
      height: 100%;
      transition: var(--transition);
    }

    /* Per person */
    .person-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .person-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .person-info { flex: 1; }
    .person-name {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 5px;
    }
    .person-bar-bg {
      height: 6px;
      background: var(--surface-2);
      border-radius: 3px;
      overflow: hidden;
    }
    .person-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 3px;
      transition: width 0.8s ease;
    }
    .person-count {
      font-size: 13px;
      font-weight: 700;
      color: var(--primary);
      min-width: 28px;
      text-align: right;
    }

    /* Priority */
    .priority-chart {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .priority-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .priority-row .badge {
      min-width: 70px;
      justify-content: center;
    }
    .priority-bar-bg {
      flex: 1;
      height: 8px;
      background: var(--surface-2);
      border-radius: 4px;
      overflow: hidden;
    }
    .priority-bar-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 0.8s ease;
    }
    .priority-count {
      font-size: 13px;
      font-weight: 700;
      min-width: 28px;
      text-align: right;
      color: var(--text-secondary);
    }

    .empty-state {
      text-align: center;
      color: var(--text-muted);
      font-size: 13px;
      padding: 20px;
    }

    @media (max-width: 768px) {
      .dash-grid { grid-template-columns: 1fr; }
      .stat-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class DashboardComponent {
  private boardSvc = inject(BoardService);
  private authSvc = inject(AuthService);

  stats = computed(() => this.boardSvc.getStats());
  userName = computed(() => this.authSvc.currentUser()?.name?.split(' ')[0] ?? 'there');

  columnBreakdown = computed(() => {
    const cols = this.boardSvc.columns();
    const total = cols.reduce((s, c) => s + c.tasks.length, 0);
    const colors = ['#4F46E5', '#F59E0B', '#22C55E', '#EF4444', '#8B5CF6', '#06B6D4'];
    return cols.map((c, i) => ({
      id: c.id,
      name: c.name,
      count: c.tasks.length,
      percent: total ? Math.round((c.tasks.length / total) * 100) : 0,
      color: colors[i % colors.length]
    }));
  });

  priorityBreakdown = computed(() => {
    const tasks = this.boardSvc.getAllTasks();
    const total = tasks.length;
    const counts = { high: 0, medium: 0, low: 0 };
    tasks.forEach(t => counts[t.priority]++);
    return [
      { key: 'high', label: 'High', count: counts.high, percent: total ? Math.round(counts.high / total * 100) : 0, color: '#EF4444' },
      { key: 'medium', label: 'Medium', count: counts.medium, percent: total ? Math.round(counts.medium / total * 100) : 0, color: '#F59E0B' },
      { key: 'low', label: 'Low', count: counts.low, percent: total ? Math.round(counts.low / total * 100) : 0, color: '#22C55E' }
    ];
  });

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  getPersonWidth(count: number): number {
    const max = Math.max(...this.stats().perPerson.map(p => p.count));
    return max ? Math.round((count / max) * 100) : 0;
  }
}
