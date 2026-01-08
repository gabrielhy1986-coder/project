<template>
  <form @submit.prevent="submitForm" class="flex flex-col">

    <!-- Campo Usuario -->
    <BaseInput
      v-model="username"
      label="Usuario"
      placeholder="Ingrese su Usuario"
    />

    <!-- Campo Contraseña -->
    <BaseInput
      v-model="password"
      type="password"
      label="Contraseña"
      placeholder="Ingrese su Contraseña"
    />

    <!-- Mensaje de error -->
    <p v-if="errorMessage" class="text-red-500 text-sm">
      {{ errorMessage }}
    </p>

    <!-- Botón -->
    <BaseButton type="submit" class="bg-blue-500 text-white mt-14 hover:bg-verde-personalizado hover:text-azul-personalizado">
      Ingresar
    </BaseButton>

  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";

import BaseInput from "@/shared/BaseInput.vue";
import BaseButton from "@/shared/BaseButton.vue";

// Datos del formulario
const username = ref("");
const password = ref("");
const errorMessage = ref("");

const submitForm = () => {
  errorMessage.value = ""; 

  if (!username.value || !password.value) {
    errorMessage.value = "* Por favor, ingrese su usuario y contraseña.";
    return; // Detiene la ejecución si hay un error
  }

  // 3. Lógica de Autenticación (si la validación es exitosa)
  console.log("Formulario enviado con:", username.value, password.value);
  // Aquí puedes agregar la llamada a tu API (ej: axios.post('/login', ...))
};

</script>

<style scoped></style>
