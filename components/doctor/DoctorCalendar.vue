<script setup lang="ts">
interface Props {
  dates: Date[];
  selectedDateIndex: number;
}
defineProps<Props>();
const emit = defineEmits(['selectDate']);
</script>

<template>
  <div class="flex gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
    <button 
        v-for="(d, i) in dates"
        :key="i"
        @click="emit('selectDate', i)"
        :class="['flex-shrink-0 w-16 h-20 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 border', 
            selectedDateIndex === i 
                ? 'bg-primary-500 border-primary-500 text-white shadow-xl shadow-primary-500/20 scale-105' 
                : 'bg-white border-slate-100 text-slate-600 hover:border-slate-200'
        ]"
    >
        <span class="text-[10px] font-black uppercase tracking-widest mb-1 opacity-60">
            {{ d.toLocaleDateString('en-US', { weekday: 'short' }) }}
        </span>
        <span class="text-xl font-black leading-none">
            {{ d.getDate() }}
        </span>
    </button>
  </div>
</template>