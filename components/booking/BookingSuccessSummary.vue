<script setup lang="ts">
import { CheckCircle, Calendar, Clock, MapPin, Video, Building2 } from 'lucide-vue-next';
import { Doctor } from '../../types.ts';
import Button from '../Button.vue';

interface Props {
  doctor: Doctor;
  date: string;
  time: string;
  patientName: string;
  consultationType: 'virtual' | 'in-person';
  paymentStatus?: string;
}
defineProps<Props>();
const emit = defineEmits(['confirm']);
</script>

<template>
  <div class="text-center">
    <div class="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/10">
        <CheckCircle class="h-10 w-10 text-emerald-600" />
    </div>
    
    <h2 class="text-2xl font-black text-slate-900 mb-2">Request Processed!</h2>
    <p class="text-slate-500 text-sm font-medium mb-8">Your appointment has been successfully scheduled.</p>

    <div class="bg-slate-50 rounded-[2.5rem] p-6 mb-8 text-left border border-slate-100 space-y-5">
        <div class="flex justify-between items-center pb-4 border-b border-slate-200/50">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Doctor</span>
            <span class="text-sm font-black text-slate-900">{{ doctor.name }}</span>
        </div>
        <div class="flex justify-between items-center pb-4 border-b border-slate-200/50">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule</span>
            <div class="text-right">
                <p class="text-sm font-black text-slate-900">{{ date }}</p>
                <p class="text-[10px] font-bold text-slate-400">{{ time }}</p>
            </div>
        </div>
        <div class="flex justify-between items-center pb-4 border-b border-slate-200/50">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Consult Mode</span>
            <div :class="['flex items-center gap-1.5 text-xs font-black uppercase', consultationType === 'virtual' ? 'text-indigo-600' : 'text-emerald-600']">
                <component :is="consultationType === 'virtual' ? Video : Building2" class="h-3.5 w-3.5" />
                {{ consultationType === 'virtual' ? 'Video Consult' : 'In-Clinic' }}
            </div>
        </div>
        <div class="flex justify-between items-center">
            <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment</span>
            <span :class="['text-[10px] font-black px-2 py-0.5 rounded-full uppercase border', 
                paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-orange-50 text-orange-600 border-orange-100']">
                {{ paymentStatus === 'paid' ? 'Paid Online' : 'Pay at Clinic' }}
            </span>
        </div>
    </div>

    <Button @click="emit('confirm')" class="w-full py-4.5 bg-slate-900 text-white rounded-2xl shadow-xl">
        Go to Appointments
    </Button>
  </div>
</template>