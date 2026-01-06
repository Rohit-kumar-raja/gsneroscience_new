<script setup lang="ts">
import { Building2, Video } from 'lucide-vue-next';

interface Props {
  type: 'virtual' | 'in-person';
  title: string;
  subtitle: string;
  active?: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(['select']);
</script>

<template>
  <button 
    @click="emit('select', props.type)"
    :class="[
      'flex-1 flex flex-col items-center p-4 rounded-3xl border-2 transition-all duration-300 relative group',
      props.active 
        ? 'bg-primary-500 border-primary-500 text-white shadow-xl shadow-primary-500/30' 
        : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200'
    ]"
  >
    <div :class="[
      'w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-colors',
      props.active ? 'bg-white/20' : 'bg-slate-50'
    ]">
      <Video v-if="props.type === 'virtual'" class="h-6 w-6" :class="props.active ? 'text-white' : 'text-primary-500'" />
      <Building2 v-else class="h-6 w-6" :class="props.active ? 'text-white' : 'text-primary-500'" />
    </div>
    <span class="text-xs font-black uppercase tracking-widest mb-1">{{ props.title }}</span>
    <span class="text-[9px] font-bold opacity-60 uppercase">{{ props.subtitle }}</span>
    
    <div v-if="props.active" class="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent-400 rounded-full border-2 border-white flex items-center justify-center animate-bounce">
       <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
    </div>
  </button>
</template>