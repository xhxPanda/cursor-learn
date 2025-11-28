<script setup lang="ts">
defineProps<{
  msg: string;
}>();
</script>

<template>
  <div class="hello-world">
    <h1>{{ msg }}</h1>
    <p>使用 Vite、Vue Router、Pinia、Vitest、Cypress 和 ESLint 的现代开发环境已经准备好啦。</p>
    <slot />
  </div>
</template>

<style scoped>
.hello-world {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
}

h1 {
  margin: 0;
  font-size: 2.25rem;
}
</style>





