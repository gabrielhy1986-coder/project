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
import { useRouter } from "vue-router";

import BaseInput from "@/shared/BaseInput.vue";
import BaseButton from "@/shared/BaseButton.vue";

import AuthService from "@/core/services/AuthService";

const router = useRouter();

// Datos del formulario
const username = ref("");
const password = ref("");
const errorMessage = ref("");

// Acción al enviar el formulario
const submitForm = async () => {
  errorMessage.value = "";

  if (!username.value || !password.value) {
    errorMessage.value = "* Todos los campos son obligatorios";
    return;
  }

  try {
    await AuthService.login(username.value, password.value);

    // Redirige al dashboard
    router.push("/dashboard");

  } catch (error: any) {
    errorMessage.value = error.message;
  }
};
</script>

<style scoped></style>
