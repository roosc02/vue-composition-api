<script>
import axios from 'axios'
import { ref } from 'vue'

export default {
  setup() {
    const nuevoLibro = ref({
      titulo: '',
      autor: '',
      ISBN: '',
      genero: '',
      precio: '',
      disponibilidad: '',
    })

    const crearLibro = async () => {
      try {
        const response = await axios.post('http://localhost:3000/libros', nuevoLibro.value)

        console.log('Libro creado con éxito', response.data)

        setTimeout(() => {
          alert('Libro creado con éxito')
        }, 200)

        nuevoLibro.value = {
          titulo: '',
          autor: '',
          ISBN: '',
          genero: '',
          precio: '',
          disponibilidad: '',
        }
      } catch (error) {
        console.log('No se pudo crear el libro', error)
      }
    }

    return {
      nuevoLibro,
      crearLibro,
    }
  },
}
</script>

<template>
  <main>
    <form @submit.prevent="crearLibro">
      <div>
        <label for="titulo">Título</label>
        <input
          v-model="nuevoLibro.titulo"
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
          v-model="nuevoLibro.autor"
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
          v-model="nuevoLibro.ISBN"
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
          v-model="nuevoLibro.genero"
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
          v-model="nuevoLibro.precio"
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
          v-model="nuevoLibro.disponibilidad"
          type="text"
          id="disponibilidad"
          name="disponibilidad"
          placeholder="disponibilidad"
          required
        />
      </div>

      <button class="btn enviar" type="submit">Crear Nuevo Libro</button>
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