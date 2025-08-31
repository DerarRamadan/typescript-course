<template>
  <div class="todo-app">
    <h2>TypeScript Todo List</h2>
    
    <!-- Add Todo Form -->
    <div class="add-todo">
      <input
        v-model="newTodoText"
        @keyup.enter="addTodo"
        placeholder="Add a new todo..."
        :disabled="addLoading"
        class="todo-input"
      />
      <button 
        @click="addTodo" 
        :disabled="addLoading || !newTodoText.trim()"
        class="add-btn"
      >
        {{ addLoading ? 'Adding...' : 'Add' }}
      </button>
    </div>

    <!-- Error Display -->
    <div v-if="fetchError || addError || updateError || deleteError" class="error">
      {{ fetchError || addError || updateError || deleteError }}
    </div>

    <!-- Loading State -->
    <div v-if="fetchLoading" class="loading">
      Loading todos...
    </div>

    <!-- Todo List -->
    <div v-else-if="todos" class="todo-list">
      <div 
        v-for="todo in todos" 
        :key="todo.id" 
        class="todo-item"
        :class="{ completed: todo.completed }"
      >
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggleTodo(todo)"
          :disabled="updateLoading"
        />
        
        <span class="todo-text">{{ todo.text }}</span>
        
        <button 
          @click="deleteTodoItem(todo.id)"
          :disabled="deleteLoading"
          class="delete-btn"
        >
          {{ deleteLoading ? '...' : '×' }}
        </button>
      </div>
      
      <div v-if="todos.length === 0" class="empty-state">
        No todos yet. Add one above!
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useApi, todoApi } from '@/composables/useApi'
import type { Todo } from '../../../types/todo'

// Reactive state
const newTodoText = ref<string>('')
const todos = ref<Todo[]>([])

// API composables
const { 
  data: fetchedTodos, 
  loading: fetchLoading, 
  error: fetchError, 
  execute: fetchTodos 
} = useApi(todoApi.getAllTodos)

const { 
  data: newTodo, 
  loading: addLoading, 
  error: addError, 
  execute: executeAddTodo 
} = useApi(todoApi.createTodo)

const { 
  data: updatedTodo, 
  loading: updateLoading, 
  error: updateError, 
  execute: executeUpdateTodo 
} = useApi(todoApi.updateTodo)

const { 
  loading: deleteLoading, 
  error: deleteError, 
  execute: executeDeleteTodo 
} = useApi(todoApi.deleteTodo)

// Methods
const loadTodos = async () => {
  await fetchTodos()
  if (fetchedTodos.value) {
    todos.value = fetchedTodos.value
  }
}

const addTodo = async () => {
  if (!newTodoText.value.trim()) return
  
  await executeAddTodo({ text: newTodoText.value.trim() })
  
  if (newTodo.value) {
    todos.value.push(newTodo.value)
    newTodoText.value = ''
  }
}

const toggleTodo = async (todo: Todo) => {
  await executeUpdateTodo(todo.id, { completed: !todo.completed })
  
  if (updatedTodo.value) {
    const index = todos.value.findIndex(t => t.id === todo.id)
    if (index !== -1) {
      todos.value[index] = updatedTodo.value
    }
  }
}

const deleteTodoItem = async (id: number) => {
  await executeDeleteTodo(id)
  
  if (!deleteError.value) {
    todos.value = todos.value.filter(todo => todo.id !== id)
  }
}

// Lifecycle
onMounted(() => {
  loadTodos()
})
</script>

<style scoped>
.todo-app {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.add-todo {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.todo-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.add-btn {
  padding: 0.5rem 1rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.add-btn:hover:not(:disabled) {
  background-color: #369870;
}

.add-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.error {
  color: #d63384;
  margin-bottom: 1rem;
  padding: 0.5rem;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.todo-list {
  border: 1px solid #ddd;
  border-radius: 4px;
  overflow: hidden;
}

.todo-item {
  display: flex;
  align-items: center;
  padding: 1rem;
  border-bottom: 1px solid #eee;
  gap: 0.5rem;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-item.completed {
  background-color: #f8f9fa;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #6c757d;
}

.todo-text {
  flex: 1;
  font-size: 1rem;
}

.delete-btn {
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover:not(:disabled) {
  background-color: #c82333;
}

.delete-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
  font-style: italic;
}
</style>
