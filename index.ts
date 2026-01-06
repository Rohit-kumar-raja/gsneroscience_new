import { createRouter, createWebHashHistory } from 'vue-router';
import { authService } from './services/authService.ts';

const routes = [
  { path: '/auth', component: () => import('./pages/AuthPage.vue') },
  { 
    path: '/', 
    component: () => import('./pages/HomePage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/doctors', 
    component: () => import('./pages/DoctorsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/appointments', 
    component: () => import('./pages/AppointmentsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/facilities', 
    component: () => import('./pages/FacilitiesPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/profile', 
    component: () => import('./pages/ProfilePage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/notifications', 
    component: () => import('./pages/NotificationsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/reports', 
    component: () => import('./pages/ReportsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/transactions', 
    component: () => import('./pages/TransactionsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/video-call', 
    component: () => import('./pages/VideoCallPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/personal-info', 
    component: () => import('./pages/PersonalDetailsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/discharge-summary', 
    component: () => import('./pages/DischargeSummaryPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/my-facilities', 
    component: () => import('./pages/MyFacilitiesPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/payment-methods', 
    component: () => import('./pages/PaymentMethodsPage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/insurance', 
    component: () => import('./pages/InsurancePage.vue'),
    meta: { requiresAuth: true }
  },
  { 
    path: '/help', 
    component: () => import('./pages/HelpSupportPage.vue'),
    meta: { requiresAuth: true }
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const user = authService.getCurrentUser();
  if (to.meta.requiresAuth && !user) {
    next('/auth');
  } else {
    next();
  }
});

export default router;