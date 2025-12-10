<template>
  <div>
    <div class="flex flex-col w-64 h-full bg-azul-claro-personalizado p-4 fixed">

      <button class="bg-white text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
        v-for="item in menu"
        :key="item.label"
      >
        <!-- Icono -->
        <FontAwesomeIcon :icon="item.icon" class="text-|xl" />

        <!-- Texto -->
        <span>{{ item.label }}</span>
      </button>

    </div>
  </div>
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";


defineProps({});
defineEmits({});


const menu = [
  { 
    label: "Mis Datos",
    icon: [fas, "list-ul"]
  },
  { 
    label: "Configuración",
    icon: [far, "wrench"]
  },
  { 
    label: "Cerrar Sesión",
    icon: [fas, "arrow-right-from-bracket"]
  },
];
</script>
