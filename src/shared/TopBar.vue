<template>
  <header >
    <!-- Sección izquierda: icono menú + logo -->
    <div>
      <!-- Ícono menú -->       
      <Menu/>
      <FlexisurveyTitle/>
    </div>

    <!-- Sección derecha: icono usuario + texto -->
    <div>
      <span>
        <UserMenu/>
      </span>

      <p>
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
