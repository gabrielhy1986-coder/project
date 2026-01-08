<template>
<div>
    <div class="flex flex-col w-64 h-full bg-azul-claro-personalizado fixed z-50">

      <div class="relative ">
        <button
          class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-center p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full"
          @mouseenter="isUsersDropdownOpen = true"
          @mouseleave="isUsersDropdownOpen = false"
        >
          <FontAwesomeIcon icon="fa-solid fa-user-group"/>
          <span class="pl-3">Usuarios</span>
        </button>

        <div 
          v-if="isUsersDropdownOpen"
          class="absolute left-full top-0 ml-1 w-48 bg-white border border-gray-300 shadow-lg z-10"
          @mouseenter="isUsersDropdownOpen = true"
          @mouseleave="isUsersDropdownOpen = false"
        >
          <div>
            <button @click="handleClick('/createUser')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Crear Usuarios
            </button>
          </div>
          <div>
            <button @click="handleClick('/selectUser')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Ver Usuarios
            </button>
          </div>
        </div>
      </div>

      <div class="relative">
        <button
          class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-center p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full"
          @mouseenter="isSurveysDropdownOpen = true"
          @mouseleave="isSurveysDropdownOpen = false"
        >
          <FontAwesomeIcon icon="fa-regular fa-clipboard"/>
          <span class="pl-3">Encuestas</span>
        </button>

        <div
          v-if="isSurveysDropdownOpen"
          class="absolute left-full top-0 ml-1 w-48 bg-white border border-gray-300 shadow-lg z-10"
          @mouseenter="isSurveysDropdownOpen = true"
          @mouseleave="isSurveysDropdownOpen = false"
        >
          <div>
            <button @click="handleClick('/designSurvey')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full">
              Crear Encuesta
            </button>
          </div>
          <div>
            <button @click="handleClick('/selectSurvey')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full">
              Ver Encuestas
            </button>
          </div>
        </div>
      </div>

      <button
        class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
        @click="handleClick('/metrics')"
      >
        <FontAwesomeIcon icon="fa-solid fa-chart-simple"/>
        <span class="pl-3">Métricas</span>
      </button>

      <div class="relative">
        <button
          class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-center p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full"
          @mouseenter="isScheduleDropdownOpen = true"
          @mouseleave="isScheduleDropdownOpen = false"
        >
          <FontAwesomeIcon icon="fa-regular fa-calendar"/>
          <span class="pl-3">Programación</span>
        </button>

        <div 
          v-if="isScheduleDropdownOpen"
          class="absolute left-full top-0 ml-1 w-72 bg-white border border-gray-300 shadow-lg z-10"
          @mouseenter="isScheduleDropdownOpen = true"
          @mouseleave="isScheduleDropdownOpen = false"
        >
          <div>
            <button @click="handleClick('/scheduleSurvey')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Programar Encuesta
            </button>
          </div>
          <div>
            <button @click="handleClick('/aboutToStart')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Encuestas Próximas a Iniciar
            </button>            
          </div>
          <div>
            <button @click="handleClick('/startedSurvey')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Encuestas Iniciadas
            </button>
          </div>
          <div>
            <button @click="handleClick('/aboutToClose')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Encuestas Próximas a Cerrar
            </button>            
          </div>
          
          <div>
            <button @click="handleClick('/closedSurvey')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex flex-col items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full ">
              Encuestas Cerradas
            </button>            
          </div>
        </div>
      </div>

      <div class="relative">
        <button
          class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-center p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full"
          @mouseenter="isNotificationsDropdownOpen = true"
          @mouseleave="isNotificationsDropdownOpen = false"
        >
          <FontAwesomeIcon icon="fa-regular fa-bell"/>
          <span class="pl-3">Notificaciones</span>
        </button>

        <div
          v-if="isNotificationsDropdownOpen"
          class="absolute left-full top-0 ml-1 w-48 bg-white border border-gray-300 shadow-lg z-10"
          @mouseenter="isNotificationsDropdownOpen = true"
          @mouseleave="isNotificationsDropdownOpen = false"
        >
          <div>
            <button @click="handleClick('/createAlert')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full">
              Generar Alerta
            </button>
          </div>
          <div>
            <button @click="handleClick('/viewAlerts')" class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex items-start p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300 w-full">
              Ver Alertas
            </button>
          </div>
        </div>
      </div>

      

      <button
        class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
        @click="handleClick('/exportData')"
      >
        <FontAwesomeIcon icon="fa-solid fa-download"/>
        <span class="pl-3">Exportar</span>
      </button>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
import { useRouter } from 'vue-router';

// Variables reactivas para controlar la visibilidad de los dropdowns
const isUsersDropdownOpen = ref(false);
const isSurveysDropdownOpen = ref(false);
const isScheduleDropdownOpen = ref(false);
const isNotificationsDropdownOpen = ref(false);

const router = useRouter();

// Función que maneja el clic y usa el router
const handleClick = (route) => {
  if (route) {
    router.push(route);
    // Opcional: Cerrar los dropdowns después de navegar
    isUsersDropdownOpen.value = false;
    isSurveysDropdownOpen.value = false;
    isScheduleDropdownOpen.value = false;
    isNotificationsDropdownOpen.value = false;
  }
};
</script>
