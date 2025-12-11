<template>
  <header>
    <TopBar/>
  </header>
          
<main class="bg-azul-personalizado bg-opacity-50 flex flex-col h-screen items-center"> 
    
    <div class=" h-full w-1/2 flex flex-col"> 
      
      <div class="flex flex-col h-full"> 
        
        <section class="border-2 border-azul-personalizado flex-1 p-4">
          <h2 class="font-semibold text-xl">Encuestas Próximas a Cerrar</h2>
          <DashboardCards :items="closingSurveys" class="mt-12" />
        </section>

        <section class="border-x-2 border-azul-personalizado flex-1 p-4">
          <h2 class="font-semibold text-xl">Encuestas Recientes</h2>
          <DashboardCards :items="recentSurveys" class="mt-12" />
        </section >

        <section class="border-2 border-azul-personalizado flex-1 p-4">
          <h2 class="font-semibold text-xl">Estados Generales</h2>
          <div class="flex justify-around items-center h-full">
            <div>
              <p class="flex items-center"> 
                <FontAwesomeIcon icon="fa-solid fa-circle-check" class="flex px-3 text-2xl text-green-500"/>
                Completadas
              </p>
            </div>
            <div>
              <p class="flex items-center"> 
                <FontAwesomeIcon icon="fa-solid fa-circle-pause" class="flex px-3 text-2xl text-yellow-300"/>
                En progreso
              </p>
            </div>
            <div>
              <p class="flex items-center"> 
                <FontAwesomeIcon icon="fa-solid fa-circle-xmark" class="flex px-3 text-2xl text-red-600"/>
                Pendientes
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<script lang="ts" setup>
import DashboardCards from "@/shared/DasboardCards.vue";
import TopBar from "@/shared/TopBar.vue";
// 1. Importar el componente FontAwesomeIcon
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";

const closingSurveys = ["Encuesta1", "Encuesta2", "Encuesta3"];
const recentSurveys = ["EncuestaA", "EncuestaB", "EncuestaC"];
</script>

