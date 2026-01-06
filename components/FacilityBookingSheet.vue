<script setup lang="ts">
import { ref } from 'vue';
import { X, Calendar, Clock, ChevronRight, CheckCircle } from 'lucide-vue-next';
import { Facility } from '../types.ts';
import Button from './Button.vue';

interface Props {
  facility: Facility | null;
}
const props = defineProps<Props>();
const emit = defineEmits(['close', 'confirm']);

const step = ref(1); // 1: Select, 2: Success
const selectedDate = ref('');
const selectedTime = ref('');

const handleBook = () => {
    if (!selectedDate.value || !selectedTime.value) return;
    step.value = 2;
};

const handleConfirm = () => {
    emit('confirm');
    step.value = 1;
};
</script>

<template>
  <div v-if="props.facility" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="emit('close')">
    <div class="bg-white rounded-t-[2.5rem] p-8 pb-10 w-full animate-slide-up shadow-2xl relative" @click.stop>
      <div v-if="step === 1" class="space-y-6">
          <div class="flex justify-between items-center mb-2">
              <h2 class="text-2xl font-black text-slate-900">Schedule Service</h2>
              <button @click="emit('close')" class="p-2 bg-slate-50 rounded-full hover:bg-slate-100">
                  <X class="h-6 w-6 text-slate-400" />
              </button>
          </div>

          <div class="bg-primary-50 p-4 rounded-2xl border border-primary-100 mb-6">
              <span class="text-[10px] font-black text-primary-600 uppercase tracking-widest block mb-1">Service Unit</span>
              <h4 class="text-sm font-black text-primary-900 uppercase tracking-tight">{{ props.facility.name }}</h4>
          </div>

          <div class="space-y-4">
              <div>
                  <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Select Date</label>
                  <input type="date" v-model="selectedDate" class="w-full px-5 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl font-bold text-sm focus:border-primary-500 outline-none" />
              </div>
              <div>
                  <label class="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Select Time</label>
                  <div class="grid grid-cols-3 gap-2">
                      <button 
                        v-for="t in ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM']" 
                        :key="t"
                        @click="selectedTime = t"
                        :class="['py-3 rounded-xl text-[10px] font-black transition-all border', selectedTime === t ? 'bg-primary-500 border-primary-500 text-white' : 'bg-white border-slate-100 text-slate-600']"
                      >
                          {{ t }}
                      </button>
                  </div>
              </div>
          </div>

          <Button @click="handleBook" :disabled="!selectedDate || !selectedTime" class="w-full py-5 text-base shadow-xl shadow-primary-600/20 mt-4">
              Book Appointment <ChevronRight class="h-5 w-5" />
          </Button>
      </div>

      <div v-if="step === 2" class="text-center py-6">
          <div class="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle class="h-10 w-10 text-emerald-600" />
          </div>
          <h2 class="text-2xl font-black text-slate-900 mb-2">Slot Reserved!</h2>
          <p class="text-slate-500 text-sm font-medium mb-8">Our team at {{ props.facility.name }} is expecting you.</p>
          
          <div class="bg-slate-50 rounded-3xl p-6 mb-8 text-left border border-slate-100">
              <div class="flex justify-between items-center mb-3">
                  <span class="text-[10px] font-black text-slate-400 uppercase">Date</span>
                  <span class="text-sm font-black">{{ selectedDate }}</span>
              </div>
              <div class="flex justify-between items-center">
                  <span class="text-[10px] font-black text-slate-400 uppercase">Time</span>
                  <span class="text-sm font-black">{{ selectedTime }}</span>
              </div>
          </div>

          <Button @click="handleConfirm" class="w-full py-4.5 bg-slate-900 text-white rounded-2xl shadow-xl">
              Done
          </Button>
      </div>
    </div>
  </div>
</template>