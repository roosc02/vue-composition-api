<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar">
    <RouterLink class="link-navbar" to="/">Libros</RouterLink>
    <RouterLink class="link-navbar" to="/nuevoLibro">Nuevo Libro</RouterLink>
  </nav>

  <RouterView />
</template>

<style scoped>
.navbar {
  background-color: rgba(0, 0, 0, 0.1);
  margin: 15px auto;
  width: 300px;
  display: flex;
  justify-content: space-around;
  border-radius: 5px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
}

.link-navbar {
  text-decoration: none;
  padding: 10px;
  font-weight: 700;
  font-size: 1.3rem;
  color: #555;
  transition: color 0.3s ease-in-out;
}

.link-navbar:hover {
  color: #000;
}
</style>