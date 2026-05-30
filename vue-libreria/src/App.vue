<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav>
    <RouterLink to="/">Libros</RouterLink>
    <RouterLink to="/nuevoLibro">Nuevo Libro</RouterLink>
  </nav>

  <RouterView />
</template>

<style scoped>
</style>