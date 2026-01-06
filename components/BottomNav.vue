<script setup lang="ts">
import { useRoute } from 'vue-router';
import { Home, Stethoscope, Calendar, Building2, MoreHorizontal } from 'lucide-vue-next';

const route = useRoute();
const navItems = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Doctors', path: '/doctors', icon: Stethoscope },
  { name: 'Appts', path: '/appointments', icon: Calendar },
  { name: 'Facilities', path: '/facilities', icon: Building2 },
  { name: 'More', path: '/profile', icon: MoreHorizontal },
];
</script>

<template>
  <div class="bg-white border-t border-slate-200 px-4 py-2 pb-5 sticky bottom-0 z-40 flex justify-between items-center shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
    <router-link 
      v-for="item in navItems"
      :key="item.path" 
      :to="item.path" 
      class="flex flex-col items-center gap-1 min-w-[50px] transition-all duration-300"
      :class="route.path === item.path ? 'text-primary-600 scale-105' : 'text-slate-400 hover:text-slate-500'"
    >
      <component :is="item.icon" class="h-6 w-6" :class="route.path === item.path ? 'fill-current' : ''" :stroke-width="route.path === item.path ? 2.5 : 2" />
      <span class="text-[10px] font-medium">{{ item.name }}</span>
    </router-link>
  </div>
</template>