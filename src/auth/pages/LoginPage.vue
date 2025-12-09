<template>

<main class="flex h-screen max-h-screen">
  <div class="flex h-screen">
      <section class="w-1/2 p-10 grid-flow-col items-center justify-center h-screen mx-16">
        <FlexisurveyTitle class="sm:text-4xl md:text-5xl lg:text-7xl mt-10"/>
        <div >
            <h3 class="mt-14 font-semibold text-xl sm:text-lg md:text-2xl lg:text-4xl">
              BIENVENIDO
            </h3>
            <p class="mt-2 font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl">
              Ingrese sus datos
            </p>
        </div>
        <LoginForm />

    </section>

    <aside class="w-1/2 h-screen">      
      <img 
        :src="asideImage" 
        alt="Imagen decorativa del login" 
        class="max-w-full h-auto object-cover brightness-200" 
      />
    </aside>
</div>
</main>
    
  
</template>

<script setup lang="ts">
import FlexisurveyTitle from "@/shared/FlexisurveyTitle.vue";
import LoginForm from "../components/LoginForm.vue";
import asideImage from '@/assets/asideLogin.png';
</script>

<style scoped>

</style>