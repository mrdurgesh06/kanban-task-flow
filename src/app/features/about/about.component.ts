import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-container">
      <div class="about-header fade-in">
        <div class="about-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="7" height="7" rx="2" fill="white" opacity="0.9"/>
            <rect x="14" y="3" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
            <rect x="3" y="14" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
            <rect x="14" y="14" width="7" height="7" rx="2" fill="white" opacity="0.5"/>
          </svg>
        </div>
        <div>
          <h1 class="about-title">KanbanTask Flow</h1>
          <p class="about-version">Team Collaboration Kanban Board v1.0</p>
        </div>
      </div>

      <div class="about-grid">
        <!-- Project Description -->
        <div class="card fade-in">
          <h2 class="section-h">
            <span class="section-icon">📋</span> About the Project
          </h2>
          <p class="about-text">
            Kanban Task Flow is a modern, production-ready team collaboration tool built with Angular 19.
            It provides a powerful drag-and-drop Kanban board experience with real-time analytics,
            secure authentication, and a beautiful, responsive UI.
          </p>
          <p class="about-text">
            Designed for teams of all sizes, Kanban Task Flow helps you visualize work, limit work-in-progress,
            and maximize efficiency. Every task can be assigned, prioritized, and tracked through
            customizable columns.
          </p>
          <div class="about-cta">
            <a routerLink="/signup" class="btn btn-primary">🚀 Get Started</a>
            <a routerLink="/board" class="btn btn-ghost">View Board</a>
          </div>
        </div>

        <!-- Features List -->
        <div class="card fade-in">
          <h2 class="section-h">
            <span class="section-icon">✨</span> Key Features
          </h2>
          <ul class="feature-list">
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Drag & Drop Kanban</strong> — Angular CDK powered board with smooth animations</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Task Management</strong> — Create, edit, delete tasks with rich details</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Priority System</strong> — Low, Medium, High priorities with visual badges</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Team Assignment</strong> — Assign tasks to members with avatar initials</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Dynamic Columns</strong> — Add, rename, reorder, and delete columns</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Smart Filtering</strong> — Filter by assignee, priority in real-time</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Analytics Dashboard</strong> — Live progress tracking and team performance</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Secure Auth</strong> — Fake login/signup with LocalStorage persistence</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Dark Mode</strong> — Toggle with preference saved in LocalStorage</div>
            </li>
            <li>
              <div class="feature-check">✓</div>
              <div><strong>Responsive Design</strong> — Works perfectly on desktop and mobile</div>
            </li>
          </ul>
        </div>

        <!-- Tech Stack -->
        <div class="card fade-in">
          <h2 class="section-h">
            <span class="section-icon">⚙️</span> Tech Stack
          </h2>
          <div class="tech-grid">
            <div class="tech-item">
              <div class="tech-badge angular">A</div>
              <div>
                <div class="tech-name">Angular 19</div>
                <div class="tech-sub">Frontend Framework</div>
              </div>
            </div>
            <div class="tech-item">
              <div class="tech-badge ts">TS</div>
              <div>
                <div class="tech-name">TypeScript 5.6</div>
                <div class="tech-sub">Static Typing</div>
              </div>
            </div>
            <div class="tech-item">
              <div class="tech-badge cdk">CDK</div>
              <div>
                <div class="tech-name">Angular CDK</div>
                <div class="tech-sub">Drag & Drop</div>
              </div>
            </div>
            <div class="tech-item">
              <div class="tech-badge rx">Rx</div>
              <div>
                <div class="tech-name">Signals</div>
                <div class="tech-sub">State Management</div>
              </div>
            </div>
            <div class="tech-item">
              <div class="tech-badge rf">RF</div>
              <div>
                <div class="tech-name">Reactive Forms</div>
                <div class="tech-sub">Form Validation</div>
              </div>
            </div>
            <div class="tech-item">
              <div class="tech-badge ls">LS</div>
              <div>
                <div class="tech-name">LocalStorage</div>
                <div class="tech-sub">Data Persistence</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Developer -->
        <div class="card fade-in developer-card">
          <h2 class="section-h">
            <span class="section-icon">👨‍💻</span> Developer
          </h2>
          <div class="dev-profile">
            <div class="dev-avatar">DK</div>
            <div>
              <div class="dev-name">Durgesh Kumar</div>
              <div class="dev-role">Full Stack Developer</div>
              <p class="dev-bio">
                Passionate about building modern web applications with cutting-edge technologies.
                Specialized in Angular, React, and Node.js ecosystems.
              </p>
            </div>
          </div>
          <div class="dev-skills">
            <span class="skill-tag">Angular</span>
            <span class="skill-tag">TypeScript</span>
            <span class="skill-tag">Node.js</span>
            <span class="skill-tag">UI/UX Design</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-header {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-bottom: 36px;
      padding: 28px 32px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: var(--radius-lg);
      color: white;
    }
    .about-logo {
      width: 64px; height: 64px;
      background: rgba(255,255,255,0.15);
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .about-title {
      font-size: 32px;
      font-weight: 800;
      color: white;
      margin-bottom: 4px;
    }
    .about-version {
      color: rgba(255,255,255,0.75);
      font-size: 14px;
    }

    .about-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
      gap: 20px;
    }

    .section-h {
      font-size: 18px;
      font-weight: 800;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .section-icon {
      font-size: 20px;
    }
    .about-text {
      color: var(--text-secondary);
      font-size: 14px;
      line-height: 1.7;
      margin-bottom: 14px;
    }
    .about-cta {
      display: flex;
      gap: 12px;
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid var(--border);
    }

    .feature-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .feature-list li {
      display: flex;
      gap: 12px;
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.5;
    }
    .feature-check {
      width: 22px; height: 22px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .feature-list li strong { color: var(--text-primary); }

    .tech-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 14px;
    }
    .tech-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: var(--surface-2);
      border-radius: 10px;
      border: 1px solid var(--border);
    }
    .tech-badge {
      width: 40px; height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 800;
      color: white;
      flex-shrink: 0;
    }
    .tech-badge.angular { background: #DD0031; }
    .tech-badge.ts { background: #3178C6; }
    .tech-badge.cdk { background: var(--primary); }
    .tech-badge.rx { background: #B7178C; }
    .tech-badge.rf { background: #EA580C; }
    .tech-badge.ls { background: #16A34A; }
    .tech-name { font-size: 13px; font-weight: 700; }
    .tech-sub { font-size: 11px; color: var(--text-muted); }

    .developer-card { grid-column: span 2; }

    .dev-profile {
      display: flex;
      gap: 20px;
      margin-bottom: 16px;
    }
    .dev-avatar {
      width: 64px; height: 64px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      font-weight: 800;
      flex-shrink: 0;
    }
    .dev-name { font-size: 20px; font-weight: 800; margin-bottom: 2px; }
    .dev-role { font-size: 13px; color: var(--primary); font-weight: 600; margin-bottom: 8px; }
    .dev-bio { font-size: 14px; color: var(--text-secondary); line-height: 1.6; }
    .dev-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .skill-tag {
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .about-grid { grid-template-columns: 1fr; }
      .developer-card { grid-column: span 1; }
      .tech-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class AboutComponent {}
