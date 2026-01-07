<script setup lang="ts">
import { Calendar, Check, Clock, Loader2 } from 'lucide-vue-next';

interface Props {
  availability: string[];
  selectedTime: string | null;
  isWeekend: boolean;
  isLoading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isLoading: false
});

const emit = defineEmits<{
  (e: 'select-time', time: string): void;
}>();
</script>

<template>
  <!-- Loading State -->
  <div 
    v-if="isLoading" 
    class="flex flex-col items-center justify-center h-40 bg-slate-50/50 rounded-2xl border border-slate-200 border-dashed animate-pulse"
  >
    <Loader2 class="h-8 w-8 text-primary-300 animate-spin mb-2" />
    <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">Updating Slots...</p>
  </div>

  <!-- Weekend State -->
  <div 
    v-else-if="isWeekend" 
    class="flex flex-col items-center justify-center h-40 bg-slate-50 rounded-2xl border border-slate-200 border-dashed"
  >
    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
      <Calendar class="h-6 w-6 text-slate-300" />
    </div>
    <p class="text-sm font-bold text-slate-500 uppercase tracking-tight">Doctor Unavailable</p>
    <p class="text-[10px] text-slate-400 mt-1 font-bold uppercase tracking-widest">Closed on Weekends</p>
  </div>

  <!-- Available Slots State -->
  <div v-else class="animate-fade-in">
    <div class="flex justify-between items-center mb-4 px-1">
      <p class="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1.5">
        <Clock class="h-3 w-3 text-primary-500" /> Available Time
      </p>
      <span class="text-[10px] font-bold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-full border border-primary-100">
        {{ availability.length }} Open Slots
      </span>
    </div>

    <div class="grid grid-cols-3 gap-3">
      <button 
        v-for="(time, i) in availability" 
        :key="i" 
        @click="emit('select-time', time)"
        :class="[
          'py-4 px-2 flex items-center justify-center gap-2 rounded-2xl text-sm font-bold transition-all border-2',
          selectedTime === time 
            ? 'bg-primary-500 text-white border-primary-500 shadow-lg shadow-primary-500/30 scale-[1.03]' 
            : 'bg-white text-slate-700 border-slate-100 hover:border-primary-200 hover:bg-slate-50 active:scale-95'
        ]"
      >
        {{ time }}
        <Check 
          v-if="selectedTime === time" 
          class="h-3.5 w-3.5" 
          :stroke-width="3" 
        />
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Ensure the fade-in animation exists if not defined globally */
.animate-fade-in {
  animation: fadeIn 0.3s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>