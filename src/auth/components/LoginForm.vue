<template>
  <form @submit.prevent="submitForm">
    <!-- Campo Usuario -->
    <div>
        <BaseInput label="Usuario" placeholder="Ingrese su Usuario"/>
    </div>
    <!-- Campo Contraseña -->
    <div>
        <BaseInput type="password" label="Contraseña" placeholder="Ingrese su Contraseña"/>
    </div>

    <!-- Mensaje de error -->
    <p v-if="errorMessage">
      {{ errorMessage }}
    </p>

    <!-- Botón -->
    <BaseButton>Ingresar</BaseButton>
  </form>
</template>

<script setup lang="ts">
import BaseButton from "@/shared/BaseButton.vue";
import BaseInput from "@/shared/BaseInput.vue";
import { ref } from "vue";

// Datos básicos del formulario (solo frontend)
const username = ref("");
const password = ref("");
const errorMessage = ref("");

// Lógica simple solo del frontend (sin backend)
const submitForm = () => {
  errorMessage.value = "";

  if (!username.value || !password.value) {
    errorMessage.value = "Todos los campos son obligatorios";
    return;
  }

};
</script>

<style scoped>
</style>