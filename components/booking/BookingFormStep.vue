<script setup lang="ts">
import { computed } from 'vue';
import { 
  Star, 
  Video, 
  Building2, 
  ShieldCheck, 
  MapPin, 
  Globe, 
  CreditCard 
} from 'lucide-vue-next';
import Button from '../Button.vue';
import type { Doctor } from '../../types';

interface Props {
  doctor: Doctor;
  consultationType: 'virtual' | 'in-person';
  date: string;
  time: string;
  name: string;
  notes: string;
}

const props = defineProps<Props>();

// Defining emits to replace the "setter" props from React
const emit = defineEmits<{
  (e: 'update:date', value: string): void;
  (e: 'update:time', value: string): void;
  (e: 'update:name', value: string): void;
  (e: 'update:notes', value: string): void;
  (e: 'submit', event: Event): void;
}>();

const isVirtual = computed(() => props.consultationType === 'virtual');

const minDate = new Date().toISOString().split('T')[0];

const handleSubmit = (e: Event) => {
  emit('submit', e);
};
</script>

<template>
  <div class="animate-fade-in">
    <!-- Mode Banner - Stronger Differentiation -->
    <div 
      :class="[
        'mb-6 p-4 rounded-2xl border-2 flex items-center gap-4 transition-all',
        isVirtual ? 'bg-indigo-50 border-indigo-200' : 'bg-emerald-50 border-emerald-200'
      ]"
    >
      <div 
        :class="[
          'w-14 h-14 rounded-full flex items-center justify-center shadow-lg shrink-0',
          isVirtual ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white'
        ]"
      >
        <Video v-if="isVirtual" class="h-7 w-7" />
        <Building2 v-else class="h-7 w-7" />
      </div>
      <div class="flex-1">
        <div class="flex items-center gap-2">
          <h4 :class="['text-base font-bold', isVirtual ? 'text-indigo-900' : 'text-emerald-900']">
            {{ isVirtual ? 'Virtual Consultation' : 'In-Person Visit' }}
          </h4>
          <span 
            :class="[
              'px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest',
              isVirtual ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'
            ]"
          >
            {{ isVirtual ? 'Online' : 'On-Site' }}
          </span>
        </div>
        <p :class="['text-[10px] font-bold uppercase tracking-wider mt-1', isVirtual ? 'text-indigo-500' : 'text-emerald-500']">
          {{ isVirtual ? 'Requires Stable Internet' : 'Report to Reception Desk' }}
        </p>
      </div>
    </div>

    <!-- Doctor Quick Profile -->
    <div class="flex items-center gap-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100 shadow-sm">
      <img :src="doctor.image" :alt="doctor.name" class="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-md" />
      <div>
        <h3 class="text-lg font-bold text-slate-900 leading-tight">{{ doctor.name }}</h3>
        <p class="text-primary-500 text-xs font-bold uppercase tracking-tight">{{ doctor.specialty }}</p>
        <div class="flex items-center gap-3 mt-1.5">
          <div class="flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-slate-100">
            <Star class="h-3 w-3 text-yellow-400 fill-current" />
            <span class="text-[10px] font-bold text-slate-700">{{ doctor.rating }}</span>
          </div>
          <span class="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Verified Specialist</span>
        </div>
      </div>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Patient Details -->
      <div>
        <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2.5">Patient Details</label>
        <div class="relative">
          <input 
            required
            type="text" 
            :value="name"
            @input="emit('update:name', ($event.target as HTMLInputElement).value)"
            :class="[
              'w-full px-5 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 text-slate-900 font-bold transition-all',
              isVirtual ? 'focus:border-indigo-400 border-slate-100' : 'focus:border-emerald-400 border-slate-100'
            ]"
            placeholder="Full Legal Name"
          />
          <div class="absolute right-4 top-1/2 -translate-y-1/2">
            <ShieldCheck :class="['h-5 w-5', isVirtual ? 'text-indigo-200' : 'text-emerald-200']" />
          </div>
        </div>
      </div>
      
      <!-- Date and Time Grid -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2.5">Appointment Date</label>
          <input 
            required
            type="date" 
            :value="date"
            @input="emit('update:date', ($event.target as HTMLInputElement).value)"
            :min="minDate"
            :class="[
              'w-full px-4 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 text-slate-900 font-bold text-sm',
              isVirtual ? 'focus:border-indigo-400 border-slate-100' : 'focus:border-emerald-400 border-slate-100'
            ]"
          />
        </div>
        <div>
           <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2.5">Time Slot</label>
           <div class="relative">
              <select 
                required
                :value="time"
                @change="emit('update:time', ($event.target as HTMLSelectElement).value)"
                :class="[
                  'w-full px-4 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 text-slate-900 font-bold text-sm appearance-none',
                  isVirtual ? 'focus:border-indigo-400 border-slate-100' : 'focus:border-emerald-400 border-slate-100'
                ]"
              >
                <option value="">Choose Time</option>
                <option v-for="t in doctor.availability" :key="t" :value="t">{{ t }}</option>
              </select>
           </div>
        </div>
      </div>

      <!-- Notes -->
      <div>
        <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-2.5">Chief Complaint / Reason</label>
        <textarea
          :value="notes"
          @input="emit('update:notes', ($event.target as HTMLTextAreaElement).value)"
          :class="[
            'w-full px-5 py-4 bg-slate-50 border-2 rounded-2xl focus:ring-0 text-slate-900 font-bold placeholder:text-slate-300 resize-none transition-all',
            isVirtual ? 'focus:border-indigo-400 border-slate-100' : 'focus:border-emerald-400 border-slate-100'
          ]"
          placeholder="Describe your symptoms (optional)..."
          rows="2"
        ></textarea>
      </div>

      <!-- Action Footer -->
      <div class="pt-4 pb-4">
        <Button 
          type="submit" 
          :class="[
            'w-full py-4.5 text-base font-bold shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95',
            isVirtual ? 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/30' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/30'
          ]"
        >
          <template v-if="isVirtual">
            <Video class="h-5 w-5 inline-block mr-2" /> 
            Confirm Video Booking
          </template>
          <template v-else>
            <Building2 class="h-5 w-5 inline-block mr-2" />
            Confirm In-Person Visit
          </template>
        </Button>

        <div class="flex items-center justify-center gap-4 mt-6">
          <p class="text-[9px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Globe class="h-3 w-3" /> Secure Connection
          </p>
          <div class="w-1 h-1 bg-slate-200 rounded-full"></div>
          <p class="text-[9px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <CreditCard class="h-3 w-3" /> No Pre-payment
          </p>
        </div>
      </div>
    </form>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>