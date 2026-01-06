<script setup lang="ts">
import { X, Calendar, MapPin, Phone } from 'lucide-vue-next';
import Button from './Button.vue';

interface Props {
  serviceName: string | null;
}
const props = defineProps<Props>();
const emit = defineEmits(['close', 'confirm']);
</script>

<template>
  <div v-if="props.serviceName" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="emit('close')">
    <div class="bg-white rounded-t-[2.5rem] p-8 pb-10 w-full animate-slide-up shadow-2xl" @click.stop>
      <div class="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-8"></div>
      
      <div class="flex justify-between items-start mb-6">
        <div>
          <h2 class="text-2xl font-bold text-slate-900">{{ props.serviceName }}</h2>
          <p class="text-slate-500 font-medium">Professional healthcare at your doorstep</p>
        </div>
        <button @click="emit('close')" class="p-2 bg-slate-50 rounded-full hover:bg-slate-100">
          <X class="h-6 w-6 text-slate-400" />
        </button>
      </div>

      <div class="space-y-6 mb-8">
        <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <Calendar class="h-5 w-5 text-primary-500" />
          <div class="flex-1">
            <span class="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Available Timing</span>
            <span class="text-sm font-bold text-slate-800">Mon-Sat, 07:00 AM - 08:00 PM</span>
          </div>
        </div>
        
        <div class="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
          <MapPin class="h-5 w-5 text-primary-500" />
          <div class="flex-1">
            <span class="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Service Area</span>
            <span class="text-sm font-bold text-slate-800">Within 15km of Medical District</span>
          </div>
        </div>
      </div>

      <div class="flex gap-4">
        <Button variant="outline" class="flex-1 py-4 text-slate-700 border-slate-200">
          <Phone class="h-4 w-4" /> Enquire
        </Button>
        <Button @click="emit('confirm')" class="flex-[2] py-4 bg-primary-600 shadow-xl shadow-primary-600/20">
          Confirm Home Visit
        </Button>
      </div>
    </div>
  </div>
</template>