import { Todo, CreateTodoRequest, UpdateTodoRequest } from '../../types/todo';

class TodoService {
  private todos: Todo[] = [
    { id: 1, text: 'Learn TypeScript', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master Vue.js', completed: true }
  ];
  private nextId = 4;

  getAllTodos(): Todo[] {
    return this.todos;
  }

  getTodoById(id: number): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  createTodo(request: CreateTodoRequest): Todo {
    const newTodo: Todo = {
      id: this.nextId++,
      text: request.text,
      completed: false
    };
    this.todos.push(newTodo);
    return newTodo;
  }

  updateTodo(id: number, updates: UpdateTodoRequest): Todo | null {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
      return null;
    }

    this.todos[todoIndex] = { ...this.todos[todoIndex], ...updates };
    return this.todos[todoIndex];
  }

  deleteTodo(id: number): boolean {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) {
      return false;
    }

    this.todos.splice(todoIndex, 1);
    return true;
  }
}

export const todoService = new TodoService();
