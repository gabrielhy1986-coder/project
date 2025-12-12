<template>
  <div>

        <div class="flex flex-col w-64 h-full bg-azul-claro-personalizado fixed"> 
          <button class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
      v-for="item in menu"
      :key="item.label"
      @click="handleClick(item.route)"
    >
        <span class="mr-2 text-xl">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </button>

    </div>

  </div>
</template>

<script setup>

import { useRouter } from 'vue-router';
const router = useRouter();
// Función que maneja el clic y usa el router
const handleClick = (route) => {
  if (route) {
    router.push(route);
  }
};

const menu = [
  { icon: "👤", label: "Usuarios" },
  { icon: "📋", label: "Encuestas" },
  { icon: "📊", label: "Métricas", route: "/metrics"},
  { icon: "🗓️", label: "Programación" },
  { icon: "🔔", label: "Notificaciones" },
  { icon: "⬇️", label: "Exportar", route: "/exportData" },
];
</script>
