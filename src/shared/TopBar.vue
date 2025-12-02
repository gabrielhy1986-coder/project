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
        <FontAwesomeIcon :icon="['far', 'circle-user']" />
      </span>

      <p>
        Hola Administrador
      </p>
    </div>
  </header>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import FlexisurveyTitle from "./FlexisurveyTitle.vue";
import Menu from "./Menu.vue";
</script>

<style scoped>
</style>
