<template>
  <div>

        <div class="flex flex-col w-64 h-full bg-azul-claro-personalizado fixed"> 
          <button class="bg-verde-personalizado text-azul-personalizado font-semibold text-xl flex p-2 border-2 border-azul-personalizado hover:bg-azul-personalizado hover:text-white transition-colors duration-300"
      v-for="item in menu"
      :key="item.label"
    >
        <span class="mr-2 text-xl">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </button>

    </div>

  </div>
</template>

<script setup>
const menu = [
  { icon: "👤", label: "Usuarios" },
  { icon: "📋", label: "Encuestas" },
  { icon: "📊", label: "Métricas" },
  { icon: "🗓️", label: "Programación" },
  { icon: "🔔", label: "Notificaciones" },
  { icon: "⬇️", label: "Exportar" },
];
</script>
