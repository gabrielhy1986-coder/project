<template>
  <div>
    <div class="flex flex-col w-64 h-full bg-azul-claro-personalizado p-4 fixed">

      <button class="bg-white text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
        v-for="item in menu"
        :key="item.label"
        @click="handleClick(item.route)"
      >
        
        <FontAwesomeIcon :icon="item.icon" class="text-|xl" />

       
        <span>{{ item.label }}</span>
      </button>

    </div>
  </div>
</template>

<script setup>
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { useRouter } from 'vue-router';

const router = useRouter();

defineProps({});
defineEmits({});


const menu = [
  { 
    label: "Mis Datos",
    icon: [fas, "list-ul"],
    route: "/myData"
  },
  { 
    label: "Configuración",
    icon: [far, "wrench"],
    route: "/settings"
  },
  { 
    label: "Cerrar Sesión",
    icon: [fas, "arrow-right-from-bracket"]
  },
];

// Función que maneja el clic y usa el router
const handleClick = (route) => {
  if (route) {
    router.push(route);
  }
};
</script>
