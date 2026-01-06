<script setup lang="ts">
import { Clock } from 'lucide-vue-next';

interface Props {
  availability: string[];
  selectedTime: string | null;
  isWeekend?: boolean;
  isLoading?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  isWeekend: false,
  isLoading: false
});
const emit = defineEmits(['selectTime']);
</script>

<template>
  <div v-if="props.isLoading" class="flex flex-col items-center justify-center h-40">
      <div class="w-8 h-8 border-4 border-primary-100 border-t-primary-500 rounded-full animate-spin mb-4"></div>
      <p class="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Checking Availability...</p>
  </div>
  <div v-else-if="props.isWeekend" class="flex flex-col items-center justify-center h-40 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
      <Clock class="h-8 w-8 text-slate-300 mb-3" />
      <p class="text-sm font-black text-slate-400 uppercase tracking-widest">No Slots Available</p>
      <p class="text-[10px] font-medium text-slate-400">Please choose a weekday</p>
  </div>
  <div v-else class="grid grid-cols-3 gap-3">
    <button 
        v-for="time in props.availability"
        :key="time"
        @click="emit('selectTime', time)"
        :class="['py-3.5 rounded-2xl text-sm font-black transition-all border flex items-center justify-center gap-2', 
            props.selectedTime === time 
                ? 'bg-accent-400 border-accent-400 text-white shadow-lg shadow-accent-400/20 active:scale-95' 
                : 'bg-white border-slate-100 text-slate-700 hover:border-primary-100 active:scale-95'
        ]"
    >
        <Clock class="h-3.5 w-3.5 opacity-40" />
        {{ time }}
    </button>
  </div>
</template>