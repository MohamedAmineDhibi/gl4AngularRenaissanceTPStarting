import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoSignalService } from '../services/todo-signal.service';
import { Todo, TodoStatus } from '../models/todo.model';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class TodoComponent {
  private todoService = inject(TodoSignalService);

  todos = this.todoService.todos;

  waiting    = computed(() => this.todos().filter((t) => t.status === 'waiting'));
  inProgress = computed(() => this.todos().filter((t) => t.status === 'in progress'));
  done       = computed(() => this.todos().filter((t) => t.status === 'done'));

  newTodo = signal({ name: '', content: '' });

  onNameChange(value: string): void {
    this.newTodo.update((n) => ({ ...n, name: value }));
  }

  onContentChange(value: string): void {
    this.newTodo.update((n) => ({ ...n, content: value }));
  }

  addTodo(): void {
    const { name, content } = this.newTodo();
    if (!name.trim()) return;
    this.todoService.add({ name, content });
    this.newTodo.set({ name: '', content: '' });
  }

  moveTo(todo: Todo, status: TodoStatus): void {
    this.todoService.updateStatus(todo.id, status);
  }

  delete(todo: Todo): void {
    this.todoService.delete(todo.id);
  }
}
