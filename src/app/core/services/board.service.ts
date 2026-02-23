import { Injectable, signal } from '@angular/core';
import { Column } from '../../models/column.model';
import { Task, Priority } from '../../models/task.model';

@Injectable({ providedIn: 'root' })
export class BoardService {
  private readonly BOARD_KEY = 'tf_board';

  columns = signal<Column[]>(this.loadColumns());

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  private loadColumns(): Column[] {
    const raw = localStorage.getItem(this.BOARD_KEY);
    if (raw) return JSON.parse(raw);
    // Default columns
    const defaults: Column[] = [
      { id: this.generateId(), name: 'To Do', tasks: [] },
      { id: this.generateId(), name: 'In Progress', tasks: [] },
      { id: this.generateId(), name: 'Done', tasks: [] }
    ];
    this.persist(defaults);
    return defaults;
  }

  private persist(cols: Column[]): void {
    localStorage.setItem(this.BOARD_KEY, JSON.stringify(cols));
  }

  private save(cols: Column[]): void {
    this.columns.set([...cols]);
    this.persist(cols);
  }

  addColumn(name: string): void {
    const cols = [...this.columns()];
    cols.push({ id: this.generateId(), name, tasks: [] });
    this.save(cols);
  }

  updateColumnName(columnId: string, name: string): void {
    const cols = this.columns().map(c => c.id === columnId ? { ...c, name } : c);
    this.save(cols);
  }

  deleteColumn(columnId: string): void {
    const cols = this.columns().filter(c => c.id !== columnId);
    this.save(cols);
  }

  addTask(columnId: string, task: Omit<Task, 'id' | 'createdAt' | 'columnId'>): void {
    const cols = this.columns().map(c => {
      if (c.id === columnId) {
        const newTask: Task = {
          ...task,
          id: this.generateId(),
          createdAt: new Date().toISOString(),
          columnId
        };
        return { ...c, tasks: [...c.tasks, newTask] };
      }
      return c;
    });
    this.save(cols);
  }

  updateTask(taskId: string, updates: Partial<Task>): void {
    const cols = this.columns().map(c => ({
      ...c,
      tasks: c.tasks.map(t => t.id === taskId ? { ...t, ...updates } : t)
    }));
    this.save(cols);
  }

  deleteTask(taskId: string): void {
    const cols = this.columns().map(c => ({
      ...c,
      tasks: c.tasks.filter(t => t.id !== taskId)
    }));
    this.save(cols);
  }

  moveTask(taskId: string, fromColumnId: string, toColumnId: string, toIndex: number): void {
    const cols = this.columns().map(c => ({ ...c, tasks: [...c.tasks] }));
    const fromCol = cols.find(c => c.id === fromColumnId);
    const toCol = cols.find(c => c.id === toColumnId);
    if (!fromCol || !toCol) return;

    const taskIdx = fromCol.tasks.findIndex(t => t.id === taskId);
    if (taskIdx === -1) return;

    const [task] = fromCol.tasks.splice(taskIdx, 1);
    task.columnId = toColumnId;
    toCol.tasks.splice(toIndex, 0, task);
    this.save(cols);
  }

  reorderColumns(newOrder: Column[]): void {
    this.save(newOrder);
  }

  reorderTasks(columnId: string, tasks: Task[]): void {
    const cols = this.columns().map(c => c.id === columnId ? { ...c, tasks } : c);
    this.save(cols);
  }

  getAllTasks(): Task[] {
    return this.columns().flatMap(c => c.tasks);
  }

  getStats() {
    const all = this.getAllTasks();
    const now = new Date();
    const cols = this.columns();

    const todoCol = cols.find(c => c.name === 'To Do');
    const inProgressCol = cols.find(c => c.name === 'In Progress');
    const doneCol = cols.find(c => c.name === 'Done');

    const done = doneCol ? doneCol.tasks.length : all.filter(t => {
      const col = cols.find(c => c.id === t.columnId);
      return col?.name.toLowerCase().includes('done');
    }).length;

    const overdue = all.filter(t => {
      if (!t.dueDate) return false;
      const due = new Date(t.dueDate);
      const col = cols.find(c => c.id === t.columnId);
      return due < now && !col?.name.toLowerCase().includes('done');
    }).length;

    const completion = all.length ? Math.round((done / all.length) * 100) : 0;

    // Tasks per person
    const personMap: Record<string, number> = {};
    all.forEach(t => {
      const name = t.assignTo || 'Unassigned';
      personMap[name] = (personMap[name] || 0) + 1;
    });

    return {
      total: all.length,
      todo: todoCol ? todoCol.tasks.length : 0,
      inProgress: inProgressCol ? inProgressCol.tasks.length : 0,
      done,
      overdue,
      completion,
      perPerson: Object.entries(personMap).map(([name, count]) => ({ name, count }))
    };
  }
}
