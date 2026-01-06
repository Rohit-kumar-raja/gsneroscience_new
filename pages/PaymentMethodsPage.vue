<script setup lang="ts">
import { ref } from 'vue';
import { CreditCard, Plus, Trash2, ShieldCheck, ChevronRight } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import Button from '../components/Button.vue';

const cards = ref([
  { id: 1, type: 'Visa', last4: '4242', expiry: '12/26', brand: 'primary' },
  { id: 2, type: 'Mastercard', last4: '8812', expiry: '08/25', brand: 'accent' }
]);

const removeCard = (id: number) => {
  cards.value = cards.value.filter(c => c.id !== id);
};
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Payment Methods" show-back />
    
    <div class="p-5 space-y-6">
      <div class="space-y-4">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Saved Cards</h3>
        
        <div v-for="card in cards" :key="card.id" class="relative group">
          <div :class="['rounded-[2rem] p-6 text-white shadow-xl relative overflow-hidden transition-transform active:scale-[0.98]', card.brand === 'primary' ? 'brand-gradient' : 'bg-slate-900']">
            <div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
            
            <div class="flex justify-between items-start mb-10">
              <CreditCard class="h-8 w-8" />
              <button @click="removeCard(card.id)" class="p-2 bg-white/20 rounded-full hover:bg-red-500/40 transition-colors">
                <Trash2 class="h-4 w-4" />
              </button>
            </div>
            
            <div class="space-y-4">
              <p class="text-xl font-bold tracking-[0.2em]">•••• •••• •••• {{ card.last4 }}</p>
              <div class="flex justify-between items-end">
                <div>
                  <p class="text-[8px] font-bold opacity-60 uppercase tracking-widest">Card Holder</p>
                  <p class="text-xs font-bold uppercase">John Doe</p>
                </div>
                <div class="text-right">
                  <p class="text-[8px] font-bold opacity-60 uppercase tracking-widest">Expires</p>
                  <p class="text-xs font-bold">{{ card.expiry }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button class="w-full border-2 border-dashed border-slate-200 rounded-[2rem] p-6 flex flex-col items-center justify-center gap-2 hover:border-primary-300 transition-colors text-slate-400 active:bg-slate-100">
          <div class="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
            <Plus class="h-6 w-6" />
          </div>
          <span class="text-sm font-bold">Add New Card</span>
        </button>
      </div>

      <div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0">
            <ShieldCheck class="h-6 w-6" />
          </div>
          <div>
            <h4 class="text-sm font-bold text-slate-900">Secure Payments</h4>
            <p class="text-xs text-slate-500 leading-relaxed">Your payment information is encrypted and stored securely.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>