<template>
  <div class="home">
    <h2>Welcome to Your TypeScript Full-Stack App!</h2>
    <p>This is a Vue.js frontend with TypeScript connecting to an Express.js backend.</p>
    
    <div class="api-test">
      <h3>API Connection Test</h3>
      <button @click="testAPI" :disabled="loading">
        {{ loading ? 'Testing...' : 'Test Backend Connection' }}
      </button>
      <div v-if="apiResponse" class="response">
        <h4>Backend Response:</h4>
        <pre>{{ apiResponse }}</pre>
      </div>
      <div v-if="error" class="error">
        <h4>Error:</h4>
        <p>{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import axios from 'axios'

const loading = ref(false)
const apiResponse = ref<any>(null)
const error = ref<string | null>(null)

const testAPI = async () => {
  loading.value = true
  error.value = null
  apiResponse.value = null
  
  try {
    const response = await axios.get('/api/health')
    apiResponse.value = response.data
  } catch (err: any) {
    error.value = err.message || 'Failed to connect to backend'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.home {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
}

.api-test {
  margin-top: 2rem;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover:not(:disabled) {
  background-color: #369870;
}

button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.response {
  margin-top: 1rem;
  text-align: left;
}

.response pre {
  background-color: #f0f0f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
}

.error {
  margin-top: 1rem;
  color: #d63384;
}
</style>
