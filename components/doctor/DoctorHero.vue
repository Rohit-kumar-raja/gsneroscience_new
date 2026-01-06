<script setup lang="ts">
import { ChevronLeft, Share2, Video, Building2 } from 'lucide-vue-next';
import { Doctor } from '../../types.ts';
import DoctorAvatar from '../DoctorAvatar.vue';

interface Props {
  doctor: Doctor;
  mode: 'virtual' | 'in-person';
}
defineProps<Props>();
const emit = defineEmits(['close']);
</script>

<template>
  <div class="relative h-64 w-full shrink-0">
    <DoctorAvatar 
        :src="doctor.image" 
        :gender="doctor.gender" 
        :name="doctor.name" 
        class="w-full h-full object-cover" 
    />
    <div class="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-black/20"></div>
    
    <div class="absolute top-6 left-6 right-6 flex justify-between items-center">
        <button @click="emit('close')" class="p-2.5 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg active:scale-90 transition-all text-slate-800">
            <ChevronLeft class="h-6 w-6" />
        </button>
        <div class="flex gap-3">
            <button class="p-2.5 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg active:scale-90 transition-all text-slate-800">
                <Share2 class="h-5 w-5" />
            </button>
        </div>
    </div>

    <div class="absolute bottom-16 left-6 right-6">
        <div class="flex items-center gap-2 mb-2">
            <div :class="['px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-sm', 
                mode === 'virtual' ? 'bg-indigo-600 text-white' : 'bg-emerald-600 text-white']">
                <component :is="mode === 'virtual' ? Video : Building2" class="h-3 w-3" />
                {{ mode === 'virtual' ? 'Tele-Consult' : 'In-Person Visit' }}
            </div>
            <span class="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[9px] font-black text-slate-900 uppercase tracking-widest shadow-sm">
                {{ doctor.specialty }}
            </span>
        </div>
        <h2 class="text-3xl font-black text-slate-900 tracking-tight leading-none mb-1">{{ doctor.name }}</h2>
    </div>
  </div>
</template>