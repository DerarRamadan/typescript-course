<template>
  <div id="app">
    <header>
      <h1>TypeScript Todo App</h1>
      <p>Vue.js + TypeScript + Express.js</p>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
// Main App component
</script>

<style scoped>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

header {
  margin-bottom: 2rem;
}

h1 {
  color: #42b883;
  margin-bottom: 0.5rem;
}

p {
  color: #666;
  margin: 0;
}
</style>
