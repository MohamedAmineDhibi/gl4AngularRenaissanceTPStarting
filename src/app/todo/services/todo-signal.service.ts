import { Injectable, signal } from '@angular/core';
import { Todo, TodoStatus } from '../models/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoSignalService {
  private _todos = signal<Todo[]>([
    { id: 1, name: 'Faire les courses', content: 'Acheter du pain', status: 'waiting' },
    { id: 2, name: 'Réviser Angular', content: 'Signaux et RxJS', status: 'in progress' },
    { id: 3, name: 'Sport', content: 'Course de 5km', status: 'done' },
  ]);

  private nextId = 4;

  readonly todos = this._todos.asReadonly();

  add(payload: { name: string; content: string }): void {
    this._todos.update((list) => [
      ...list,
      { id: this.nextId++, name: payload.name, content: payload.content, status: 'waiting' },
    ]);
  }

  updateStatus(id: number, status: TodoStatus): void {
    this._todos.update((list) =>
      list.map((t) => (t.id === id ? { ...t, status } : t))
    );
  }

  delete(id: number): void {
    this._todos.update((list) => list.filter((t) => t.id !== id));
  }
}
