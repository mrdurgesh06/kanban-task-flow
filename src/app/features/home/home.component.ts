import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-text">
          <div class="hero-badge">🚀 New: Real-time Dashboard Analytics</div>
          <h1 class="hero-heading">
            Organize Your Work.<br>
            <span class="gradient-text">Boost Your Productivity.</span>
          </h1>
          <p class="hero-desc">
            Kanban Task Flow helps teams manage tasks with a powerful drag-and-drop Kanban board,
            analytics dashboard, and smart assignment system.
          </p>
          <div class="hero-actions">
            <a routerLink="/signup" class="btn btn-primary btn-lg">
              🚀 Get Started Free
            </a>
            <a routerLink="/login" class="btn btn-secondary btn-lg">
              🔐 Login
            </a>
          </div>
          <div class="hero-stats">
            <div class="stat"><strong>∞</strong> Tasks</div>
            <div class="stat-divider"></div>
            <div class="stat"><strong>100%</strong> Free</div>
            <div class="stat-divider"></div>
            <div class="stat"><strong>CDK</strong> Drag & Drop</div>
          </div>
        </div>
        <div class="hero-preview">
          <div class="preview-card">
            <div class="preview-header">
              <div class="preview-dot red"></div>
              <div class="preview-dot yellow"></div>
              <div class="preview-dot green"></div>
              <span class="preview-title">Kanban Task Flow Board</span>
            </div>
            <div class="preview-board">
              <div class="preview-col">
                <div class="preview-col-header todo">📌 To Do <span class="preview-count">3</span></div>
                <div class="preview-task">
                  <div class="preview-task-title">Design Landing Page</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge high">High</span>
                    <div class="preview-avatar">DK</div>
                  </div>
                </div>
                <div class="preview-task">
                  <div class="preview-task-title">API Integration</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge medium">Med</span>
                    <div class="preview-avatar">RS</div>
                  </div>
                </div>
                <div class="preview-task">
                  <div class="preview-task-title">Write Docs</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge low">Low</span>
                    <div class="preview-avatar">AK</div>
                  </div>
                </div>
              </div>
              <div class="preview-col">
                <div class="preview-col-header inprogress">⚡ In Progress <span class="preview-count">2</span></div>
                <div class="preview-task active-task">
                  <div class="preview-task-title">Auth Module</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge high">High</span>
                    <div class="preview-avatar">MK</div>
                  </div>
                </div>
                <div class="preview-task">
                  <div class="preview-task-title">Dashboard UI</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge medium">Med</span>
                    <div class="preview-avatar">DK</div>
                  </div>
                </div>
              </div>
              <div class="preview-col">
                <div class="preview-col-header done">✅ Done <span class="preview-count">4</span></div>
                <div class="preview-task done-task">
                  <div class="preview-task-title">Project Setup</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge low">Done</span>
                  </div>
                </div>
                <div class="preview-task done-task">
                  <div class="preview-task-title">DB Schema</div>
                  <div class="preview-task-meta">
                    <span class="preview-badge low">Done</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="section features-section">
      <div class="section-inner">
        <div class="section-badge">Why Choose Us</div>
        <h2 class="section-heading">Why Choose Kanban Task Flow?</h2>
        <p class="section-sub">Everything your team needs to stay organized and productive.</p>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="6" height="18" rx="1"/>
                <rect x="10" y="3" width="6" height="12" rx="1"/>
                <rect x="18" y="3" width="4" height="8" rx="1"/>
              </svg>
            </div>
            <h3>Drag & Drop Board</h3>
            <p>Smooth task movement using Angular CDK with fluid animations and real-time updates.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
            </div>
            <h3>Task Assignment</h3>
            <p>Assign tasks manually with smart avatar display and initials. Track who owns what.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/>
              </svg>
            </div>
            <h3>Real-Time Dashboard</h3>
            <p>Track progress and team performance with live stats and completion analytics.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
            </div>
            <h3>Secure Access</h3>
            <p>Login-protected workspace with route guards. Your data stored securely and privately.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works -->
    <section class="section how-section">
      <div class="section-inner">
        <div class="section-badge">Simple Process</div>
        <h2 class="section-heading">How It Works</h2>
        <p class="section-sub">Get started in minutes. No learning curve required.</p>
        <div class="steps-container">
          <div class="step">
            <div class="step-num">1</div>
            <div class="step-connector"></div>
            <div class="step-icon">📝</div>
            <h3>Create Tasks</h3>
            <p>Add tasks with title, description, priority, due date and assignee in a simple form.</p>
          </div>
          <div class="step-arrow">→</div>
          <div class="step">
            <div class="step-num">2</div>
            <div class="step-connector"></div>
            <div class="step-icon">👥</div>
            <h3>Assign & Manage</h3>
            <p>Assign tasks to team members, drag them between columns, filter and sort effortlessly.</p>
          </div>
          <div class="step-arrow">→</div>
          <div class="step">
            <div class="step-num">3</div>
            <div class="step-connector"></div>
            <div class="step-icon">📊</div>
            <h3>Track Progress</h3>
            <p>Monitor completion rates, overdue tasks, and team performance on the dashboard.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- UI Preview -->
    <section class="section preview-section">
      <div class="section-inner">
        <div class="section-badge">Product Preview</div>
        <h2 class="section-heading">See It In Action</h2>
        <p class="section-sub">A clean, modern interface designed for maximum productivity.</p>
        <div class="previews-grid">
          <div class="ui-preview-card main-preview">
            <div class="ui-preview-header">
              <span class="ui-dot"></span><span class="ui-dot"></span><span class="ui-dot"></span>
              <span class="ui-preview-label">📊 Dashboard</span>
            </div>
            <div class="ui-preview-content dash-preview">
              <div class="dash-stat-row">
                <div class="dash-stat blue-stat"><div class="dash-stat-num">12</div><div class="dash-stat-lbl">Total</div></div>
                <div class="dash-stat orange-stat"><div class="dash-stat-num">5</div><div class="dash-stat-lbl">To Do</div></div>
                <div class="dash-stat purple-stat"><div class="dash-stat-num">4</div><div class="dash-stat-lbl">In Progress</div></div>
                <div class="dash-stat green-stat"><div class="dash-stat-num">3</div><div class="dash-stat-lbl">Done</div></div>
              </div>
              <div class="dash-progress-bar">
                <div class="dash-progress-fill" style="width:65%"></div>
              </div>
              <div class="dash-people">
                <div class="dash-person"><div class="preview-avatar">DK</div><span>Durgesh Kumar</span><div class="dash-tasks-bar"><div style="width:80%"></div></div></div>
                <div class="dash-person"><div class="preview-avatar">RS</div><span>Rahul Singh</span><div class="dash-tasks-bar"><div style="width:50%"></div></div></div>
              </div>
            </div>
          </div>

          <div class="ui-preview-card">
            <div class="ui-preview-header">
              <span class="ui-dot"></span><span class="ui-dot"></span><span class="ui-dot"></span>
              <span class="ui-preview-label">🗃 Kanban Board</span>
            </div>
            <div class="ui-preview-content mini-board">
              <div class="mini-col todo-col">
                <div class="mini-col-h">To Do (3)</div>
                <div class="mini-task"><span class="mini-badge high">H</span>Design UI</div>
                <div class="mini-task"><span class="mini-badge medium">M</span>Write API</div>
              </div>
              <div class="mini-col ip-col">
                <div class="mini-col-h">In Progress (2)</div>
                <div class="mini-task dragging"><span class="mini-badge high">H</span>Auth Module</div>
              </div>
              <div class="mini-col done-col">
                <div class="mini-col-h">Done (4)</div>
                <div class="mini-task completed"><span class="mini-badge low">✓</span>Setup</div>
              </div>
            </div>
          </div>

          <div class="ui-preview-card">
            <div class="ui-preview-header">
              <span class="ui-dot"></span><span class="ui-dot"></span><span class="ui-dot"></span>
              <span class="ui-preview-label">✏️ Task Modal</span>
            </div>
            <div class="ui-preview-content task-modal-preview">
              <div class="modal-field"><div class="modal-label">Title</div><div class="modal-input">Design Landing Page</div></div>
              <div class="modal-field"><div class="modal-label">Priority</div><div class="modal-input high-sel">🔴 High</div></div>
              <div class="modal-field"><div class="modal-label">Assign To</div><div class="modal-input">Durgesh Kumar</div></div>
              <div class="modal-field"><div class="modal-label">Due Date</div><div class="modal-input">2026-03-15</div></div>
              <div class="modal-btn">+ Add Task</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-inner">
        <h2>Ready to organize your work flow?</h2>
        <p>Join thousands of teams already using Kanban Task Flow to get more done.</p>
        <a routerLink="/signup" class="btn btn-lg cta-btn">
          🎉 Create Free Account
        </a>
      </div>
    </section>
  `,
  styles: [`
    /* ===== HERO ===== */
    .hero {
      position: relative;
      overflow: hidden;
      background: linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4c1d95 100%);
      padding: 80px 32px;
    }

    .hero-bg-shapes {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .shape {
      position: absolute;
      border-radius: 50%;
      opacity: 0.12;
    }

    .shape-1 {
      width: 500px; height: 500px;
      background: radial-gradient(circle, #818cf8, transparent);
      top: -200px; right: -100px;
      animation: float1 8s ease-in-out infinite;
    }

    .shape-2 {
      width: 300px; height: 300px;
      background: radial-gradient(circle, #a78bfa, transparent);
      bottom: -100px; left: 10%;
      animation: float2 10s ease-in-out infinite;
    }

    .shape-3 {
      width: 200px; height: 200px;
      background: radial-gradient(circle, #60a5fa, transparent);
      top: 50%; left: 40%;
      animation: float1 12s ease-in-out infinite reverse;
    }

    @keyframes float1 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-30px) rotate(10deg); }
    }

    @keyframes float2 {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(20px) rotate(-8deg); }
    }

    .hero-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      position: relative;
      z-index: 1;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.2);
      color: #c7d2fe;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 24px;
      animation: fadeIn 0.6s ease;
    }

    .hero-heading {
      font-size: clamp(32px, 4vw, 54px);
      font-weight: 800;
      color: white;
      line-height: 1.15;
      margin-bottom: 20px;
      animation: fadeIn 0.7s ease;
    }

    .gradient-text {
      background: linear-gradient(90deg, #a5b4fc, #c4b5fd, #93c5fd);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-desc {
      color: #c7d2fe;
      font-size: 17px;
      line-height: 1.7;
      margin-bottom: 32px;
      animation: fadeIn 0.8s ease;
    }

    .hero-actions {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      animation: fadeIn 0.9s ease;
    }

    .hero-actions .btn-primary {
      background: white;
      color: var(--primary-dark);
    }
    .hero-actions .btn-primary:hover {
      background: #e0e7ff;
      box-shadow: 0 8px 30px rgba(255,255,255,0.25);
    }
    .hero-actions .btn-secondary {
      border-color: rgba(255,255,255,0.4);
      color: white;
      background: rgba(255,255,255,0.1);
    }
    .hero-actions .btn-secondary:hover {
      background: rgba(255,255,255,0.2);
    }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-top: 32px;
      animation: fadeIn 1s ease;
    }

    .stat {
      font-size: 13px;
      color: #a5b4fc;
    }

    .stat strong {
      display: block;
      font-size: 18px;
      font-weight: 700;
      color: white;
    }

    .stat-divider {
      width: 1px;
      height: 36px;
      background: rgba(255,255,255,0.2);
    }

    /* Preview Card */
    .preview-card {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 16px;
      overflow: hidden;
      backdrop-filter: blur(10px);
      animation: fadeIn 0.8s ease;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }

    .preview-header {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 12px 16px;
      background: rgba(255,255,255,0.05);
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .preview-dot {
      width: 10px; height: 10px;
      border-radius: 50%;
    }
    .preview-dot.red { background: #EF4444; }
    .preview-dot.yellow { background: #F59E0B; }
    .preview-dot.green { background: #22C55E; }

    .preview-title {
      font-size: 12px;
      color: rgba(255,255,255,0.6);
      margin-left: 6px;
      font-weight: 500;
    }

    .preview-board {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      padding: 14px;
    }

    .preview-col {
      background: rgba(255,255,255,0.04);
      border-radius: 10px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .preview-col-header {
      font-size: 11px;
      font-weight: 700;
      padding: 5px 8px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .preview-col-header.todo { background: rgba(99,102,241,0.2); color: #a5b4fc; }
    .preview-col-header.inprogress { background: rgba(245,158,11,0.2); color: #fcd34d; }
    .preview-col-header.done { background: rgba(34,197,94,0.2); color: #86efac; }

    .preview-count {
      background: rgba(255,255,255,0.15);
      border-radius: 10px;
      padding: 1px 6px;
      font-size: 10px;
    }

    .preview-task {
      background: rgba(255,255,255,0.07);
      border-radius: 8px;
      padding: 8px 10px;
      border: 1px solid rgba(255,255,255,0.08);
    }

    .preview-task.active-task {
      border-color: rgba(245,158,11,0.4);
      background: rgba(245,158,11,0.08);
    }

    .preview-task.done-task {
      opacity: 0.6;
    }

    .preview-task-title {
      font-size: 11px;
      color: rgba(255,255,255,0.85);
      font-weight: 500;
      margin-bottom: 6px;
    }

    .preview-task-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .preview-badge {
      font-size: 9px;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 10px;
      text-transform: uppercase;
    }
    .preview-badge.high { background: rgba(239,68,68,0.25); color: #fca5a5; }
    .preview-badge.medium { background: rgba(245,158,11,0.25); color: #fcd34d; }
    .preview-badge.low { background: rgba(34,197,94,0.25); color: #86efac; }

    .preview-avatar {
      width: 22px; height: 22px;
      border-radius: 50%;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: white;
      font-size: 8px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* ===== SECTIONS ===== */
    .section {
      padding: 80px 32px;
    }

    .section-inner {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
    }

    .section-badge {
      display: inline-block;
      background: linear-gradient(135deg, #EEF2FF, #E0E7FF);
      color: var(--primary);
      padding: 5px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
    }

    body.dark-mode .section-badge {
      background: rgba(79,70,229,0.15);
    }

    .section-heading {
      font-size: clamp(28px, 3vw, 42px);
      font-weight: 800;
      margin-bottom: 14px;
    }

    .section-sub {
      font-size: 17px;
      color: var(--text-secondary);
      margin-bottom: 56px;
    }

    /* Features */
    .features-section {
      background: var(--surface-2);
    }

    body.dark-mode .features-section {
      background: var(--surface);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 24px;
    }

    .feature-card {
      background: var(--surface);
      border-radius: var(--radius);
      padding: 28px;
      text-align: left;
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
      cursor: default;
    }

    body.dark-mode .feature-card {
      background: var(--surface-2);
    }

    .feature-card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-lg);
      border-color: var(--primary);
    }

    .feature-icon {
      width: 52px; height: 52px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 18px;
    }

    .feature-icon.blue { background: #EEF2FF; color: var(--primary); }
    .feature-icon.purple { background: #F5F3FF; color: #7C3AED; }
    .feature-icon.green { background: #F0FDF4; color: #16A34A; }
    .feature-icon.orange { background: #FFF7ED; color: #EA580C; }

    body.dark-mode .feature-icon.blue { background: rgba(79,70,229,0.15); }
    body.dark-mode .feature-icon.purple { background: rgba(124,58,237,0.15); }
    body.dark-mode .feature-icon.green { background: rgba(22,163,74,0.15); }
    body.dark-mode .feature-icon.orange { background: rgba(234,88,12,0.15); }

    .feature-card h3 {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 10px;
    }

    .feature-card p {
      font-size: 14px;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* How It Works */
    .how-section {
      background: var(--bg);
    }

    .steps-container {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0;
      flex-wrap: wrap;
    }

    .step {
      flex: 1;
      min-width: 200px;
      max-width: 280px;
      text-align: center;
      padding: 32px 20px;
      background: var(--surface);
      border-radius: var(--radius);
      border: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
      position: relative;
      transition: var(--transition);
    }

    .step:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow);
    }

    .step-num {
      position: absolute;
      top: -16px;
      left: 50%;
      transform: translateX(-50%);
      width: 32px; height: 32px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 800;
      font-family: var(--font-heading);
    }

    .step-icon {
      font-size: 40px;
      margin-bottom: 16px;
    }

    .step h3 {
      font-size: 17px;
      font-weight: 700;
      margin-bottom: 8px;
    }

    .step p {
      font-size: 13px;
      color: var(--text-secondary);
      line-height: 1.6;
    }

    .step-arrow {
      font-size: 28px;
      color: var(--text-muted);
      padding: 0 8px;
      flex-shrink: 0;
    }

    /* Preview Section */
    .preview-section {
      background: var(--surface-2);
    }

    body.dark-mode .preview-section {
      background: var(--surface);
    }

    .previews-grid {
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 20px;
    }

    .ui-preview-card {
      background: var(--surface);
      border-radius: var(--radius);
      overflow: hidden;
      border: 1px solid var(--border);
      box-shadow: var(--shadow);
      transition: var(--transition);
    }

    body.dark-mode .ui-preview-card {
      background: var(--surface-2);
    }

    .ui-preview-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-lg);
    }

    .ui-preview-header {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 10px 14px;
      background: var(--surface-2);
      border-bottom: 1px solid var(--border);
    }

    body.dark-mode .ui-preview-header {
      background: rgba(255,255,255,0.05);
    }

    .ui-dot {
      width: 9px; height: 9px;
      border-radius: 50%;
      background: var(--border);
    }

    .ui-preview-label {
      font-size: 11px;
      color: var(--text-muted);
      margin-left: 5px;
      font-weight: 600;
    }

    .ui-preview-content {
      padding: 16px;
    }

    /* Dashboard preview content */
    .dash-stat-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .dash-stat {
      border-radius: 8px;
      padding: 8px;
      text-align: center;
    }

    .blue-stat { background: #EEF2FF; }
    .orange-stat { background: #FFF7ED; }
    .purple-stat { background: #F5F3FF; }
    .green-stat { background: #F0FDF4; }

    body.dark-mode .blue-stat { background: rgba(79,70,229,0.15); }
    body.dark-mode .orange-stat { background: rgba(245,158,11,0.15); }
    body.dark-mode .purple-stat { background: rgba(124,58,237,0.15); }
    body.dark-mode .green-stat { background: rgba(34,197,94,0.15); }

    .dash-stat-num {
      font-size: 18px;
      font-weight: 800;
      font-family: var(--font-heading);
      color: var(--text-primary);
    }

    .dash-stat-lbl {
      font-size: 10px;
      color: var(--text-muted);
      font-weight: 600;
    }

    .dash-progress-bar {
      height: 6px;
      background: var(--surface-2);
      border-radius: 3px;
      overflow: hidden;
      margin-bottom: 12px;
    }

    .dash-progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 3px;
    }

    .dash-people {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .dash-person {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      color: var(--text-secondary);
    }

    .dash-person span {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .dash-tasks-bar {
      width: 60px;
      height: 4px;
      background: var(--surface-2);
      border-radius: 2px;
      overflow: hidden;
    }

    .dash-tasks-bar div {
      height: 100%;
      background: linear-gradient(90deg, var(--primary), var(--secondary));
      border-radius: 2px;
    }

    /* Mini board */
    .mini-board {
      display: flex;
      gap: 8px;
    }

    .mini-col {
      flex: 1;
      border-radius: 8px;
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .todo-col { background: rgba(79,70,229,0.06); }
    .ip-col { background: rgba(245,158,11,0.06); }
    .done-col { background: rgba(34,197,94,0.06); }

    .mini-col-h {
      font-size: 9px;
      font-weight: 700;
      color: var(--text-muted);
      margin-bottom: 4px;
    }

    .mini-task {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 6px;
      font-size: 10px;
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      gap: 5px;
    }

    body.dark-mode .mini-task {
      background: rgba(255,255,255,0.05);
    }

    .mini-task.dragging {
      border-color: var(--warning);
      background: rgba(245,158,11,0.08);
      box-shadow: 0 4px 12px rgba(245,158,11,0.2);
    }

    .mini-task.completed {
      opacity: 0.5;
      text-decoration: line-through;
    }

    .mini-badge {
      font-size: 8px;
      font-weight: 700;
      padding: 1px 5px;
      border-radius: 4px;
      flex-shrink: 0;
    }

    .mini-badge.high { background: #FEE2E2; color: #991B1B; }
    .mini-badge.medium { background: #FEF3C7; color: #92400E; }
    .mini-badge.low { background: #D1FAE5; color: #065F46; }

    /* Task modal preview */
    .task-modal-preview {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .modal-field {}

    .modal-label {
      font-size: 10px;
      font-weight: 700;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }

    .modal-input {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 7px 10px;
      font-size: 11px;
      color: var(--text-secondary);
    }

    .modal-input.high-sel {
      border-color: #EF4444;
      background: #FEE2E2;
      color: #991B1B;
    }

    body.dark-mode .modal-input.high-sel {
      background: rgba(239,68,68,0.15);
      color: #FCA5A5;
    }

    .modal-btn {
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      border-radius: 6px;
      padding: 8px;
      font-size: 11px;
      font-weight: 700;
      text-align: center;
      margin-top: 4px;
    }

    /* CTA */
    .cta-section {
      background: linear-gradient(135deg, #4F46E5 0%, #6366F1 50%, #7C3AED 100%);
      padding: 80px 32px;
      text-align: center;
    }

    .cta-inner {
      max-width: 600px;
      margin: 0 auto;
    }

    .cta-section h2 {
      font-size: clamp(28px, 3vw, 42px);
      font-weight: 800;
      color: white;
      margin-bottom: 14px;
    }

    .cta-section p {
      color: #c7d2fe;
      font-size: 17px;
      margin-bottom: 32px;
    }

    .cta-btn {
      background: white;
      color: var(--primary-dark);
      font-weight: 700;
      box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    }

    .cta-btn:hover {
      background: #e0e7ff;
      transform: translateY(-2px);
      box-shadow: 0 12px 40px rgba(0,0,0,0.25);
    }

    @media (max-width: 900px) {
      .hero-inner {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      .previews-grid {
        grid-template-columns: 1fr;
      }
      .steps-container {
        flex-direction: column;
      }
      .step-arrow {
        transform: rotate(90deg);
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  private auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit() {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/board']);
    }
  }
}
