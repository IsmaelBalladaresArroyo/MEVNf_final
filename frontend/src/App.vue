<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b">
      <div class="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 class="text-lg font-semibold">Gestión de Citas</h1>
        <nav class="space-x-3">
          <RouterLink to="/" class="text-sm text-blue-700 hover:underline">Inicio</RouterLink>
          <RouterLink to="/appointments/new" class="text-sm text-blue-700 hover:underline">Nueva Cita</RouterLink>
        </nav>
      </div>
    </header>
    <main class="max-w-5xl mx-auto px-4 py-6">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
// Layout-only
</script>

<style scoped>
/* Layout styles via Tailwind */
</style>
