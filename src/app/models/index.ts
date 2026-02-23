// src/app/models/user.model.ts
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

// src/app/models/task.model.ts
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  assignTo: string;
  createdAt: string;
  columnId: string;
}

// src/app/models/column.model.ts
export interface Column {
  id: string;
  name: string;
  tasks: Task[];
}
