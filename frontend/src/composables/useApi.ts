import { ref, type Ref } from 'vue'
import axios, { type AxiosResponse } from 'axios'
import type { Todo, CreateTodoRequest, UpdateTodoRequest, ApiResponse } from '../../../types/todo'

export interface UseApiReturn<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  execute: (...args: any[]) => Promise<void>
}

export function useApi<T>(
  apiCall: (...args: any[]) => Promise<AxiosResponse<ApiResponse<T>>>
): UseApiReturn<T> {
  const data = ref<T | null>(null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<string | null>(null)

  const execute = async (...args: any[]) => {
    loading.value = true
    error.value = null
    data.value = null

    try {
      const response = await apiCall(...args)
      if (response.data.success) {
        data.value = response.data.data || null
      } else {
        error.value = response.data.error || 'Unknown error occurred'
      }
    } catch (err: any) {
      error.value = err.response?.data?.error || err.message || 'Network error'
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    execute
  }
}

// Specific API functions
export const todoApi = {
  getAllTodos: () => axios.get<ApiResponse<Todo[]>>('/api/todos'),
  
  getTodoById: (id: number) => 
    axios.get<ApiResponse<Todo>>(`/api/todos/${id}`),
  
  createTodo: (request: CreateTodoRequest) => 
    axios.post<ApiResponse<Todo>>('/api/todos', request),
  
  updateTodo: (id: number, updates: UpdateTodoRequest) => 
    axios.put<ApiResponse<Todo>>(`/api/todos/${id}`, updates),
  
  deleteTodo: (id: number) => 
    axios.delete<ApiResponse<null>>(`/api/todos/${id}`)
}
