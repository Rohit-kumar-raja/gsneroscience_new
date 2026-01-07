<script setup lang="ts">
interface Props {
  dates: Date[];
  selectedDateIndex: number;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  (e: 'select-date', index: number): void;
}>();

// Logic helper functions
const isWeekendDay = (date: Date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

const isToday = (date: Date) => {
  return new Date().toDateString() === date.toDateString();
};
</script>

<template>
  <div class="flex gap-3 overflow-x-auto no-scrollbar pb-6 pt-2 -mx-6 px-6 scroll-smooth snap-x">
    <button v-for="(date, i) in dates" :key="i" @click="emit('select-date', i)"
      class="min-w-[72px] h-[90px] rounded-2xl flex flex-col items-center justify-center border transition-all duration-300 flex-shrink-0 relative overflow-hidden snap-center group"
      :class="[
        i === selectedDateIndex
          ? 'bg-primary-500 text-white border-primary-500 shadow-xl shadow-primary-500/30 scale-105 z-10'
          : isWeekendDay(date)
            ? 'bg-slate-100 text-slate-400 border-slate-200'
            : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:shadow-md'
      ]">
      <!-- Today Indicator -->
      <span v-if="isToday(date) && i !== selectedDateIndex"
        class="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>

      <!-- Weekday Label -->
      <span class="text-[10px] font-bold uppercase tracking-widest mb-1"
        :class="[i === selectedDateIndex ? 'text-white/80' : 'text-slate-400']">
        {{ date.toLocaleDateString('en-US', { weekday: 'short' }) }}
      </span>

      <!-- Day Number -->
      <span class="text-xl font-bold" :class="[i === selectedDateIndex ? 'text-white' : 'text-slate-800']">
        {{ date.getDate() }}
      </span>

      <!-- Weekend Text -->
      <span v-if="isWeekendDay(date) && i !== selectedDateIndex"
        class="text-[8px] font-black text-slate-300 uppercase mt-1 tracking-tighter">
        Weekend
      </span>

      <!-- Active Pulse Indicator -->
      <div v-if="i === selectedDateIndex" class="absolute bottom-2 w-1.5 h-1.5 bg-white rounded-full animate-pulse">
      </div>
    </button>
  </div>
</template>

<style scoped>
/* Utility to hide scrollbar while keeping functionality */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>