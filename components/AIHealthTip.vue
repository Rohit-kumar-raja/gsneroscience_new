<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Sparkles, RefreshCcw } from 'lucide-vue-next';
import { getHealthTip } from '../services/geminiService.ts';

const tip = ref('');
const loading = ref(true);

const fetchTip = async () => {
  loading.value = true;
  tip.value = await getHealthTip();
  loading.value = false;
};

onMounted(fetchTip);
</script>

<template>
  <div class="bg-gradient-to-r from-accent-50 to-white p-4 rounded-2xl border border-accent-100 flex items-start gap-3 shadow-sm relative overflow-hidden">
    <div class="absolute top-0 right-0 p-2">
      <Sparkles class="h-4 w-4 text-accent-300 opacity-50" />
    </div>
    
    <div class="w-10 h-10 bg-accent-400 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-accent-400/20">
      <Sparkles class="h-5 w-5 text-white" />
    </div>
    
    <div class="flex-1">
      <div class="flex justify-between items-center mb-1">
        <span class="text-[10px] font-black text-accent-600 uppercase tracking-widest">AI Wellness Insight</span>
        <button @click="fetchTip" :disabled="loading" class="text-accent-400 hover:text-accent-600 transition-colors">
          <RefreshCcw :class="['h-3 w-3', loading ? 'animate-spin' : '']" />
        </button>
      </div>
      
      <p v-if="loading" class="text-xs text-slate-400 animate-pulse font-medium">Brewing a new tip for you...</p>
      <p v-else class="text-xs font-bold text-slate-700 leading-relaxed">{{ tip }}</p>
    </div>
  </div>
</template>