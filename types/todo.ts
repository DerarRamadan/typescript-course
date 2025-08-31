export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface CreateTodoRequest {
  text: string;
}

export interface UpdateTodoRequest extends Partial<Pick<Todo, 'text' | 'completed'>> {}

export interface TodoResponse {
  todos: Todo[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
