<template>
  <form class="space-y-3" @submit.prevent="onSubmit">
    <div class="grid md:grid-cols-2 gap-3">
      <div>
        <label class="lbl">Paciente</label>
        <input v-model.trim="form.patientName" type="text" class="input w-full" required />
      </div>
      <div>
        <label class="lbl">Doctor</label>
        <input v-model.trim="form.doctorName" type="text" class="input w-full" required />
      </div>
      <div>
        <label class="lbl">Fecha</label>
        <input v-model="form.date" type="date" class="input w-full" required />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="lbl">Hora inicio</label>
          <input v-model="form.startTime" type="time" class="input w-full" required />
        </div>
        <div>
          <label class="lbl">Hora fin</label>
          <input v-model="form.endTime" type="time" class="input w-full" required />
        </div>
      </div>
      <div class="md:col-span-2">
        <label class="lbl">Motivo</label>
        <textarea v-model.trim="form.reason" class="input w-full" rows="3" required />
      </div>
      <div>
        <label class="lbl">Estado</label>
        <select v-model="form.status" class="input w-full" required>
          <option value="scheduled">Programada</option>
          <option value="completed">Completada</option>
          <option value="cancelled">Cancelada</option>
        </select>
      </div>
    </div>

    <ConflictAlert
      :visible="conflicts.length > 0"
      :conflicts="conflicts"
      @cancel="conflicts = []"
      @view="$emit('viewConflicts')"
    />

    <div class="flex gap-2 pt-2">
      <button type="button" class="btn" @click="check()">Verificar conflictos</button>
      <button type="submit" class="btn-primary">Guardar</button>
      <RouterLink to="/" class="btn">Cancelar</RouterLink>
    </div>

    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import ConflictAlert from '@/components/ConflictAlert.vue'
import { checkConflicts, type Appointment } from '@/services/api'

const props = defineProps<{ modelValue: Appointment }>()
const emit = defineEmits<{ (e: 'submit', value: Appointment): void; (e: 'viewConflicts'): void; (e: 'update:modelValue', value: Appointment): void }>()

const form = ref<Appointment>({ ...props.modelValue })
// Mantener sincronizado el formulario con los cambios del padre (al cargar datos para editar)
watch(
  () => props.modelValue,
  (v) => {
    form.value = { ...v }
  },
  { immediate: true, deep: true }
)
const conflicts = ref<Appointment[]>([])
const error = ref<string>('')

function validTimes(a: string, b: string) {
  return a < b
}

async function check() {
  error.value = ''
  conflicts.value = []
  if (!validTimes(form.value.startTime, form.value.endTime)) {
    error.value = 'La hora fin debe ser posterior a la hora inicio'
    return
  }
  const cs = await checkConflicts({
    doctorName: form.value.doctorName,
    date: form.value.date,
    startTime: form.value.startTime,
    endTime: form.value.endTime,
    excludeId: form.value._id,
  })
  conflicts.value = cs
}

async function onSubmit() {
  await check()
  if (conflicts.value.length) return
  emit('submit', form.value)
}
</script>

<style scoped>
.input { @apply border rounded px-3 py-2 text-sm; }
.lbl { @apply block text-xs font-medium text-gray-700 mb-1; }
.btn { @apply border rounded px-3 py-2 text-sm hover:bg-gray-50; }
.btn-primary { @apply bg-blue-600 text-white rounded px-3 py-2 text-sm hover:bg-blue-700; }
</style>
