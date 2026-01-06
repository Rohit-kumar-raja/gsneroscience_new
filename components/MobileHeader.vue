<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { ChevronLeft, Siren, Bell } from 'lucide-vue-next';
import { NOTIFICATIONS } from '../constants.ts';
import { authService } from '../services/authService.ts';
import Logo from './Logo.vue';

interface Props {
  title: string;
  showBack?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showBack: false
});

const emit = defineEmits(['emergency']);

const router = useRouter();
const user = computed(() => authService.getCurrentUser());
const unreadCount = computed(() => NOTIFICATIONS.filter(n => !n.read).length);

const goBack = () => router.back();
</script>

<template>
  <div class="bg-white/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm border-b border-slate-100 transition-all duration-300">
    <div class="flex items-center gap-3">
      <button v-if="props.showBack" @click="goBack" class="p-1 -ml-1 text-slate-600 hover:bg-slate-50 rounded-full">
        <ChevronLeft class="h-6 w-6" />
      </button>
      <Logo v-else class="h-7" />
      <h1 v-if="props.showBack" class="text-lg font-bold text-slate-800 tracking-tight">{{ props.title }}</h1>
    </div>
    <div class="flex items-center gap-3">
      <button @click="emit('emergency')" class="p-2 bg-red-50 text-red-600 rounded-full animate-pulse border border-red-100">
        <Siren class="h-5 w-5" />
      </button>
      <router-link to="/notifications" class="p-2 text-slate-500 hover:bg-slate-50 rounded-full relative transition-colors">
        <Bell class="h-6 w-6" />
        <span v-if="unreadCount > 0" class="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
      </router-link>
      <router-link to="/profile" class="w-9 h-9 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white hover:ring-accent-100 transition-all">
        {{ user?.initials || '??' }}
      </router-link>
    </div>
  </div>
</template>