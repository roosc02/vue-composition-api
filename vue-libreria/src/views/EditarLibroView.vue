<script>
import axios from 'axios'
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()

    const editarLibro = ref({
      id: null,
      titulo: '',
      autor: '',
      ISBN: '',
      genero: '',
      precio: '',
      disponibilidad: '',
    })

    const cargarLibro = async () => {
      const libroId = route.params.id

      try {
        const response = await axios.get(`http://localhost:3000/libros/${libroId}`)
        editarLibro.value = response.data
      } catch (error) {
        console.log('Error al cargar el libro para editar', error)
      }
    }

    const actualizarLibro = async () => {
      try {
        await axios.put(
          `http://localhost:3000/libros/${editarLibro.value.id}`,
          editarLibro.value
        )

        setTimeout(() => {
          alert('Libro editado con éxito')
        }, 500)

        router.push('/')
      } catch (error) {
        console.log('Error al editar el libro', error)
      }
    }

    onMounted(() => {
      cargarLibro()
    })

    return {
      editarLibro,
      actualizarLibro,
      cargarLibro,
    }
  },
}
</script>

<template>
  <main>
    <form @submit.prevent="actualizarLibro">
      <div>
        <label for="titulo">Título</label>
        <input
          v-model="editarLibro.titulo"
          type="text"
          id="titulo"
          name="titulo"
          placeholder="titulo"
          required
        />
      </div>

      <div>
        <label for="autor">Autor</label>
        <input
          v-model="editarLibro.autor"
          type="text"
          id="autor"
          name="autor"
          placeholder="autor"
          required
        />
      </div>

      <div>
        <label for="ISBN">ISBN</label>
        <input
          v-model="editarLibro.ISBN"
          type="text"
          id="ISBN"
          name="ISBN"
          placeholder="ISBN"
          required
        />
      </div>

      <div>
        <label for="genero">Género</label>
        <input
          v-model="editarLibro.genero"
          type="text"
          id="genero"
          name="genero"
          placeholder="genero"
          required
        />
      </div>

      <div>
        <label for="precio">Precio</label>
        <input
          v-model="editarLibro.precio"
          type="text"
          id="precio"
          name="precio"
          placeholder="precio"
          required
        />
      </div>

      <div>
        <label for="disponibilidad">Disponibilidad</label>
        <input
          v-model="editarLibro.disponibilidad"
          type="text"
          id="disponibilidad"
          name="disponibilidad"
          placeholder="disponibilidad"
          required
        />
      </div>

      <button type="submit">Guardar cambios</button>
    </form>
  </main>
</template>

<style scoped>
</style>