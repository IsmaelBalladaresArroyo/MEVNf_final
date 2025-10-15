<template>
  <div class="p-4 space-y-4">
    <h1 class="text-2xl font-semibold">{{ isEdit ? 'Editar Cita' : 'Nueva Cita' }}</h1>

    <AppointmentForm
      :model-value="form"
      @submit="onSubmit"
      @viewConflicts="() => $router.push('/')"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppointmentForm from '@/components/AppointmentForm.vue'
import { getAppointment, createAppointment, updateAppointment, type Appointment } from '@/services/api'

const route = useRoute()
const router = useRouter()
const id = route.params.id as string | undefined
const isEdit = !!id

const today = new Date().toISOString().slice(0, 10)
const form = ref<Appointment>({
  _id: undefined,
  patientName: '',
  doctorName: '',
  date: today,
  startTime: '09:00',
  endTime: '10:00',
  reason: '',
  status: 'scheduled',
})

onMounted(async () => {
  if (isEdit && id) {
    const data = await getAppointment(id)
    // Adapt backend date (ISO) to YYYY-MM-DD
    data.date = data.date.slice(0, 10)
    form.value = data
  }
})

async function onSubmit(value: Appointment) {
  if (isEdit && id) {
    await updateAppointment(id, value)
  } else {
    await createAppointment(value)
  }
  router.push('/')
}
</script>
