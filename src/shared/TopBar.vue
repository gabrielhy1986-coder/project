<template>
  <header class= "h-14 flex justify-between items-center px-4 border-b">
    <!-- Sección izquierda: icono menú + logo -->
    <div class="flex items-center space-x-2">
      <!-- Ícono menú -->       
      <Menu/>
      <router-link to="/dashboard" class="flex items-center">
        <FlexisurveyTitle/>
      </router-link>
    </div>

    <!-- Sección derecha: icono usuario + texto -->
    <div class="flex items-center space-x-2">
      <span>
        <UserMenu/>
      </span>

      <p class="text-lg font-semibold">
        Hola Administrador
      </p>
    </div>
  </header>
</template>

<script setup lang="ts">
import FlexisurveyTitle from "./FlexisurveyTitle.vue";
import Menu from "./Menu.vue";
import UserMenu from "./UserMenu.vue";
</script>

<style scoped>
</style>
