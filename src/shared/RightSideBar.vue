<template>
  <div>
    <nav>

      <button
        v-for="item in menu"
        :key="item.label"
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
