import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled'
export interface Appointment {
  _id: string
  patientName: string
  doctorName: string
  date: string // YYYY-MM-DD
  startTime: string // HH:mm
  endTime: string // HH:mm
  reason: string
  status: AppointmentStatus
  createdAt?: string
  updatedAt?: string
}
export type NewAppointment = Omit<Appointment, '_id' | 'createdAt' | 'updatedAt'>

export async function listAppointments(params?: {
  date?: string
  doctorName?: string
  status?: Appointment['status']
}) {
  const { data } = await api.get<Appointment[]>('/appointments', { params })
  return data
}

export async function getAppointment(id: string) {
  const { data } = await api.get<Appointment>(`/appointments/${id}`)
  return data
}

export async function createAppointment(payload: NewAppointment) {
  const { data } = await api.post<Appointment>('/appointments', payload)
  return data
}

export async function updateAppointment(id: string, payload: Partial<NewAppointment>) {
  const { data } = await api.put<Appointment>(`/appointments/${id}`, payload)
  return data
}

export async function deleteAppointment(id: string) {
  const { data } = await api.delete<{ message: string }>(`/appointments/${id}`)
  return data
}

export async function checkConflicts(params: {
  doctorName: string
  date: string
  startTime: string
  endTime: string
  excludeId?: string
}) {
  const { data } = await api.get<Appointment[]>(`/appointments/conflicts/check`, { params })
  return data
}
