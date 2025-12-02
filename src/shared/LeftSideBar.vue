<template>
  <div>

        <nav>

      <button
        v-for="item in menu"
        :key="item.label"        
      >
        <span>{{ item.icon }}</span>
        <span>{{ item.label }}</span>
      </button>

    </nav>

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
