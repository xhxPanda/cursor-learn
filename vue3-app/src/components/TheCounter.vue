<script setup lang="ts">
import { useCounterStore } from "../stores/counter";

const counter = useCounterStore();
</script>

<template>
  <div class="counter">
    <span>计数器：{{ counter.count }}</span>
    <div class="counter__actions">
      <button type="button" @click="counter.decrement()">-1</button>
      <button type="button" @click="counter.increment()">+1</button>
    </div>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.counter__actions {
  display: flex;
  gap: 0.5rem;
}

button {
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background-color: #1d4ed8;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  background-color: #1e40af;
}
</style>

