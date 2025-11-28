<template>
  <AppShell breadcrumb="Dashboard / Dashboard">
    <section class="dashboard-hero">
      <p class="hero-subtitle">欢迎登录</p>
      <h1>Boomlive Operation Management System</h1>
    </section>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from "../components/AppShell.vue";
</script>

<style scoped>
.dashboard-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 220px);
  padding: 4rem 2rem;
  color: #0f172a;
  text-align: center;
}

.hero-subtitle {
  font-size: 1.5rem;
  color: #374151;
  margin-bottom: 1rem;
}

h1 {
  font-size: 2.8rem;
  margin: 0;
  color: #1abc9c;
}
</style>

