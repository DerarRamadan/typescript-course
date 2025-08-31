import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { todoService } from './todoService';
import { Todo, CreateTodoRequest, UpdateTodoRequest, ApiResponse } from '../../types/todo';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req: express.Request, res: express.Response) => {
  res.json({ message: 'Todo App API is running!' });
});

app.get('/api/health', (req: express.Request, res: express.Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Todo Routes
app.get('/api/todos', (req: express.Request, res: express.Response<ApiResponse<Todo[]>>) => {
  const todos = todoService.getAllTodos();
  res.json({ success: true, data: todos });
});

app.get('/api/todos/:id', (req: express.Request, res: express.Response<ApiResponse<Todo>>) => {
  const id = parseInt(req.params.id, 10);
  
  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid todo ID' });
  }

  const todo = todoService.getTodoById(id);
  if (!todo) {
    return res.status(404).json({ success: false, error: 'Todo not found' });
  }

  return res.json({ success: true, data: todo });
});

app.post('/api/todos', (req: express.Request<{}, ApiResponse<Todo>, CreateTodoRequest>, res: express.Response<ApiResponse<Todo>>) => {
  const { text } = req.body;
  
  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({ success: false, error: 'Todo text is required' });
  }

  const newTodo = todoService.createTodo({ text: text.trim() });
  return res.status(201).json({ success: true, data: newTodo });
});

app.put('/api/todos/:id', (req: express.Request<{ id: string }, ApiResponse<Todo>, UpdateTodoRequest>, res: express.Response<ApiResponse<Todo>>) => {
  const id = parseInt(req.params.id, 10);
  
  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid todo ID' });
  }

  const updates = req.body;
  const updatedTodo = todoService.updateTodo(id, updates);
  
  if (!updatedTodo) {
    return res.status(404).json({ success: false, error: 'Todo not found' });
  }

  return res.json({ success: true, data: updatedTodo });
});

app.delete('/api/todos/:id', (req: express.Request, res: express.Response<ApiResponse<null>>) => {
  const id = parseInt(req.params.id, 10);
  
  if (isNaN(id)) {
    return res.status(400).json({ success: false, error: 'Invalid todo ID' });
  }

  const deleted = todoService.deleteTodo(id);
  
  if (!deleted) {
    return res.status(404).json({ success: false, error: 'Todo not found' });
  }

  return res.json({ success: true, data: null });
});

// Start server
app.listen(PORT, () => {
  console.log(`Todo App server is running on port ${PORT}`);
});

export default app;
