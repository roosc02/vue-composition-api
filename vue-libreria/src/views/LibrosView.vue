<script>
import axios from 'axios'
import { ref, onMounted } from 'vue'

export default {
  setup() {

    const eliminarLibro = async (id, titulo) => {
  const confirmDelete = window.confirm(`¿Está seguro de eliminar el libro ${titulo}?`)

  if (confirmDelete) {
    try {
      await axios.delete(`http://localhost:3000/libros/${id}`)
      listarLibros()
    } catch (error) {
      console.log('Error al eliminar el libro', error)
    }
  }
}

    const libros = ref([])

    const listarLibros = async () => {
      try {
        const response = await axios.get('http://localhost:3000/libros')
        libros.value = response.data
        console.log(libros.value)
      } catch (error) {
        console.log('Error al leer los libros desde el endpoint', error)
      }
    }

    onMounted(() => {
      listarLibros()
    })

    return {
    libros,
    eliminarLibro,
    }
  },
}
</script>

<template>
  <main>
    <table>
      <thead>
        <tr>
          <th>id</th>
          <th>Título</th>
          <th>ISBN</th>
          <th>Género</th>
          <th>Precio</th>
          <th>Disponibilidad</th>
          <th>Acciones</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="libro in libros" :key="libro.id">
          <td class="alinear">{{ libro.id }}</td>
          <td>{{ libro.titulo }}</td>
          <td>{{ libro.ISBN }}</td>
          <td>{{ libro.genero }}</td>
          <td class="alinear">{{ libro.precio }}</td>
          <td>{{ libro.disponibilidad }}</td>
          <td>
            <div class="botones">
              <button class="btn eliminar" @click="eliminarLibro(libro.id, libro.titulo)">
                Eliminar
              </button>
              <RouterLink class="btn editar" :to="'/editarLibro/' + libro.id">
                Editar
              </RouterLink>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </main>
</template>

<style scoped>

table {
  width: 90%;
  border-collapse: collapse;
  margin: 25px auto;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);
}

td,
th {
  border: 1px solid #000;
  padding: 10px;
}

th {
  background-color: #e2e2e2;
}

.alinear {
  text-align: center;
}

.botones {
  display: flex;
  justify-content: space-around;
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
  margin: 5px;
  transition:
    background-color 0.3s ease-in-out,
    color 0.3s ease-in-out;
}

.eliminar {
  background-color: red;
  color: #fff;
}

.eliminar:hover {
  background-color: rgb(180, 0, 0);
  color: #fff;
}

.editar {
  background-color: orange;
  color: #fff;
}

.editar:hover {
  background-color: rgb(190, 125, 5);
  color: #fff;
}
</style>
