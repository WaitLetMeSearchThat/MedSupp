import { createRouter, createWebHistory } from 'vue-router'
import DoctorView from '../views/DoctorView.vue'
import LoginView from '../views/LoginView.vue'
import NurseView from '../views/NurseView.vue'
import PatientView from '../views/PatientView.vue'
import Kiosk from '../views/Kiosk.vue'
import OfficeKiosk from '../views/OfficeKiosk.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView
    },
    {
      path: '/nurse',
      name: 'nurse',
      component: NurseView
    },
    {
      path: '/patient',
      name: 'patient',
      component: PatientView
    },
    {
      path: '/doctor',
      name: 'doctor',
      component: DoctorView
    },
    {
      path: '/kiosk',
      name: 'kiosk',
      component: Kiosk
    },
    {
      path: '/office-kiosk',
      name: 'office-kiosk',
      component: OfficeKiosk
    }
  ]
})

export default router
