import { createRouter, createWebHistory } from 'vue-router'
import AppointmentsView from '../views/AppointmentsView.vue'
import AppointmentEditView from '../views/AppointmentEditView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'appointments', component: AppointmentsView },
    { path: '/appointments/new', name: 'appointment-new', component: AppointmentEditView },
    { path: '/appointments/:id/edit', name: 'appointment-edit', component: AppointmentEditView, props: true },
  ],
})

export default router
