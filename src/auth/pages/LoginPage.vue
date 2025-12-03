<template>
  <div>

    <div>

      <div>
        <FlexisurveyTitle/>
        <div>
            <h3>BIENVENIDO</h3>
            <p>Ingrese sus datos</p>
        </div>
      </div>

      <!-- Componente del formulario -->
      <LoginForm />
      
    </div>
  </div>
</template>

<script setup lang="ts">
import FlexisurveyTitle from "@/shared/FlexisurveyTitle.vue";
import LoginForm from "../components/LoginForm.vue";
</script>

<style scoped>
</style>