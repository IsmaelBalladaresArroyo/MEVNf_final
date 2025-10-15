<template>
  <div class="overflow-x-auto">
    <table class="min-w-full border divide-y">
      <thead class="bg-gray-50">
        <tr>
          <th class="th">Paciente</th>
          <th class="th">Doctor</th>
          <th class="th">Fecha</th>
          <th class="th">Inicio</th>
          <th class="th">Fin</th>
          <th class="th">Motivo</th>
          <th class="th">Estado</th>
          <th class="th w-32">Acciones</th>
        </tr>
      </thead>
      <tbody class="divide-y">
        <tr v-for="a in appointments" :key="a._id">
          <td class="td">{{ a.patientName }}</td>
          <td class="td">{{ a.doctorName }}</td>
          <td class="td">{{ formatDate(a.date) }}</td>
          <td class="td">{{ a.startTime }}</td>
          <td class="td">{{ a.endTime }}</td>
          <td class="td">{{ a.reason }}</td>
          <td class="td">
            <span :class="badgeClass(a.status)">{{ a.status }}</span>
          </td>
          <td class="td">
            <div class="flex gap-2">
              <button class="btn" @click="$emit('edit', a._id!)">Editar</button>
              <button class="btn-danger" @click="$emit('remove', a._id!)">Eliminar</button>
            </div>
          </td>
        </tr>
        <tr v-if="!appointments.length">
          <td class="td text-center" colspan="8">Sin resultados</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import type { Appointment } from '@/services/api'

defineProps<{ appointments: Appointment[] }>()
defineEmits<{ (e: 'edit', id: string): void; (e: 'remove', id: string): void }>()

function formatDate(d: string) {
  return d?.slice(0, 10)
}

function badgeClass(status: Appointment['status']) {
  if (status === 'scheduled') return 'badge bg-blue-100 text-blue-700'
  if (status === 'completed') return 'badge bg-green-100 text-green-700'
  return 'badge bg-gray-200 text-gray-800'
}
</script>

<style scoped>
.th { @apply text-left text-xs font-semibold text-gray-700 px-3 py-2; }
.td { @apply text-sm px-3 py-2; }
.btn { @apply border rounded px-2 py-1 text-xs hover:bg-gray-50; }
.btn-danger { @apply border border-red-600 text-red-700 rounded px-2 py-1 text-xs hover:bg-red-50; }
.badge { @apply inline-block rounded px-2 py-0.5 text-xs font-medium; }
</style>

