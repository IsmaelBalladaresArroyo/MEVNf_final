<template>
  <div v-if="visible" class="p-3 border border-yellow-400 bg-yellow-50 rounded">
    <div class="font-semibold mb-2">Conflictos detectados</div>
    <ul class="list-disc pl-5 space-y-1">
      <li v-for="c in conflicts" :key="c._id">
        {{ c.doctorName }} | {{ formatDate(c.date) }} | {{ c.startTime }} - {{ c.endTime }} | {{ c.patientName }}
      </li>
    </ul>
    <div class="mt-3 flex gap-2">
      <button class="btn" @click="$emit('cancel')">Cancelar</button>
      <button class="btn" @click="$emit('view')">Ver citas</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Appointment } from '@/services/api'

defineProps<{ visible: boolean; conflicts: Appointment[] }>()

defineEmits<{ (e: 'cancel'): void; (e: 'view'): void }>()

function formatDate(d?: string) {
  return d?.slice(0, 10)
}
</script>

<style scoped>
.btn { @apply border rounded px-3 py-1 text-sm hover:bg-gray-50; }
</style>
