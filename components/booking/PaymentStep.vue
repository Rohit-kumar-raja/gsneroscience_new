<script setup lang="ts">
import { CreditCard, Banknote, ShieldCheck, ChevronRight } from 'lucide-vue-next';
import Button from '../Button.vue';

interface Props {
  amount: number;
}
defineProps<Props>();
const emit = defineEmits(['pay-now', 'pay-later']);
</script>

<template>
  <div class="space-y-6">
    <div class="bg-primary-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <div class="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div class="relative z-10 text-center">
            <p class="text-white/60 text-xs font-black uppercase tracking-[0.3em] mb-3">Consultation Fee</p>
            <h3 class="text-5xl font-black tracking-tighter mb-1">₹{{ amount }}</h3>
            <p class="text-[10px] font-bold text-accent-300 uppercase tracking-widest">Inclusive of taxes</p>
        </div>
    </div>

    <div class="space-y-3">
        <button 
            @click="emit('pay-now')"
            class="w-full flex items-center justify-between p-5 bg-white border-2 border-primary-500 rounded-3xl group active:scale-[0.98] transition-all shadow-lg shadow-primary-500/10"
        >
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                    <CreditCard class="h-6 w-6" />
                </div>
                <div class="text-left">
                    <span class="block text-sm font-black text-slate-900">Pay Online Now</span>
                    <span class="block text-[10px] font-bold text-slate-400 uppercase">Instant Confirmation</span>
                </div>
            </div>
            <ChevronRight class="h-5 w-5 text-primary-500" />
        </button>

        <button 
            @click="emit('pay-later')"
            class="w-full flex items-center justify-between p-5 bg-slate-50 border-2 border-transparent rounded-3xl group active:scale-[0.98] transition-all"
        >
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-slate-200 group-hover:text-slate-600 transition-colors">
                    <Banknote class="h-6 w-6" />
                </div>
                <div class="text-left">
                    <span class="block text-sm font-black text-slate-900">Pay at Hospital</span>
                    <span class="block text-[10px] font-bold text-slate-400 uppercase">Cash / Card at counter</span>
                </div>
            </div>
            <ChevronRight class="h-5 w-5 text-slate-300" />
        </button>
    </div>

    <div class="flex items-center justify-center gap-2 pt-2 pb-4 opacity-40">
        <ShieldCheck class="h-4 w-4 text-slate-400" />
        <span class="text-[9px] font-black text-slate-500 uppercase tracking-widest">Secure 128-bit Payment Processing</span>
    </div>
  </div>
</template>