<template>
  <div class="p-4 space-y-4">
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
      <h1 class="text-2xl font-semibold">Citas</h1>
      <div class="flex gap-2">
        <input v-model="filters.date" type="date" class="input" />
        <input v-model="filters.doctorName" type="text" placeholder="Doctor" class="input" />
        <select v-model="filters.status" class="input">
          <option value="">Estado</option>
          <option value="scheduled">Programada</option>
          <option value="completed">Completada</option>
          <option value="cancelled">Cancelada</option>
        </select>
        <button @click="load()" class="btn">Filtrar</button>
        <RouterLink to="/appointments/new" class="btn-primary">Nueva</RouterLink>
      </div>
    </div>

    <AppointmentList
      :appointments="appointments"
      @edit="onEdit"
      @remove="remove"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { listAppointments, deleteAppointment, type Appointment } from '@/services/api'
import AppointmentList from '@/components/AppointmentList.vue'

const appointments = ref<Appointment[]>([])
const filters = ref<{ date?: string; doctorName?: string; status?: string }>({})
const router = useRouter()

async function load() {
  appointments.value = await listAppointments({
    date: filters.value.date,
    doctorName: filters.value.doctorName,
    status: filters.value.status as any,
  })
}

function onEdit(id: string) {
  router.push({ name: 'appointment-edit', params: { id } })
}

async function remove(id: string) {
  if (!confirm('¿Eliminar cita?')) return
  await deleteAppointment(id)
  await load()
}

onMounted(load)
</script>

<style scoped>
.input { @apply border rounded px-3 py-2 text-sm; }
.btn { @apply border rounded px-3 py-2 text-sm hover:bg-gray-50; }
.btn-primary { @apply bg-blue-600 text-white rounded px-3 py-2 text-sm hover:bg-blue-700; }
</style>
