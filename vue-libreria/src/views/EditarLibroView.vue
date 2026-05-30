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

      <button class="btn enviar" type="submit">Guardar cambios</button>
    </form>
  </main>
</template>

<style scoped>
form {
  width: 90%;
  margin: 25px auto;
  padding: 20px;
  border: 1px solid #000;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
}

label {
  font-weight: bold;
  margin-bottom: 5px;
  display: block;
  font-size: 1rem;
}

input {
  width: 100%;
  padding: 5px;
  border: 1px solid #000;
  margin-bottom: 15px;
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
}

input:focus {
  outline: none;
}

.btn {
  background-color: transparent;
  border: none;
  padding: 10px 15px;
  text-decoration: none;
  font-family: 'Roboto', sans-serif;
  font-size: 1rem;
  color: #000;
  border-radius: 5px;
  cursor: pointer;
  transition:
    background-color 0.3s ease-in-out,
    color 0.3s ease-in-out;
}

.enviar {
  width: 100%;
  background-color: green;
  color: #fff;
}

.enviar:hover {
  background-color: rgb(1, 98, 1);
  color: #fff;
}

</style>
