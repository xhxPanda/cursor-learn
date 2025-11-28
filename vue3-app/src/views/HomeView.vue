<script setup lang="ts">
import HelloWorld from "../components/HelloWorld.vue";
import TheCounter from "../components/TheCounter.vue";
</script>

<template>
  <section class="home-view">
    <HelloWorld msg="Vue 3 开发环境">
      <TheCounter />
    </HelloWorld>
  </section>
</template>

<style scoped>
.home-view {
  display: flex;
  justify-content: center;
}
</style>





