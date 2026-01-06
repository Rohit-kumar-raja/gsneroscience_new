<script setup lang="ts">
import { ref } from 'vue';
import { Shield, ChevronRight, FileText, CheckCircle, Info } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import Button from '../components/Button.vue';

const policy = ref({
  provider: 'Blue Shield Healthcare',
  number: 'POL-8829-1029',
  type: 'Executive Family Plan',
  expiry: 'Dec 31, 2024',
  status: 'Active',
  coverage: '₹10,00,000'
});
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Insurance" show-back />
    
    <div class="p-5 space-y-6">
      <div class="bg-primary-900 rounded-[2.5rem] p-6 text-white relative overflow-hidden shadow-xl">
        <div class="absolute top-0 right-0 w-40 h-40 bg-accent-400/20 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        
        <div class="flex justify-between items-center mb-8 relative z-10">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Shield class="h-5 w-5" />
            </div>
            <span class="text-xs font-bold tracking-widest uppercase">{{ policy.provider }}</span>
          </div>
          <span class="bg-emerald-500 text-[10px] font-black px-3 py-1 rounded-full uppercase">{{ policy.status }}</span>
        </div>
        
        <div class="relative z-10 space-y-4">
          <div>
            <p class="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] mb-1">Policy Member</p>
            <p class="text-lg font-bold">John Doe</p>
          </div>
          
          <div class="flex justify-between items-end">
            <div>
              <p class="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] mb-1">Member ID</p>
              <p class="text-sm font-bold tracking-widest">{{ policy.number }}</p>
            </div>
            <div class="text-right">
              <p class="text-[10px] font-bold text-white/50 uppercase tracking-[0.2em] mb-1">Valid Thru</p>
              <p class="text-sm font-bold">{{ policy.expiry }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <p class="text-[10px] font-bold text-slate-400 uppercase mb-1">Coverage</p>
          <p class="text-xl font-black text-slate-900">{{ policy.coverage }}</p>
        </div>
        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
          <p class="text-[10px] font-bold text-slate-400 uppercase mb-1">Plan</p>
          <p class="text-sm font-black text-primary-600">Premium</p>
        </div>
      </div>

      <div class="bg-white rounded-3xl shadow-sm border border-slate-100 divide-y divide-slate-50">
        <button v-for="item in [
          { name: 'Policy Document', icon: FileText, sub: 'Download PDF' },
          { name: 'Claim History', icon: Info, sub: 'View 2 claims' },
          { name: 'Cashless Network', icon: CheckCircle, sub: '1,200+ Hospitals' }
        ]" :key="item.name" class="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-primary-50 text-primary-500 rounded-xl flex items-center justify-center">
              <component :is="item.icon" class="h-5 w-5" />
            </div>
            <div class="text-left">
              <p class="text-sm font-bold text-slate-900">{{ item.name }}</p>
              <p class="text-[10px] font-bold text-slate-400 uppercase">{{ item.sub }}</p>
            </div>
          </div>
          <ChevronRight class="h-4 w-4 text-slate-300 group-hover:text-primary-500 transition-colors" />
        </button>
      </div>

      <Button class="w-full py-4.5 bg-slate-900 shadow-xl">Update Policy Details</Button>
    </div>
  </div>
</template>