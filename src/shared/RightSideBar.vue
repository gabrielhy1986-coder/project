<template>
  <div>
    <nav class="flex flex-col gap-4">

      <button
        v-for="item in menu"
        :key="item.label"
        class="flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
      >
        <!-- Icono -->
        <FontAwesomeIcon :icon="item.icon" class="text-xl" />

        <!-- Texto -->
        <span>{{ item.label }}</span>
      </button>

    </nav>
  </div>
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";

// Registrar el componente global dentro del archivo
// (en Vue 3 con script setup se hace así)
defineProps({});
defineEmits({});

// Menú con los iconos solicitados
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
