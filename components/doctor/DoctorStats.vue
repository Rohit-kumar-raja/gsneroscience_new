<script setup lang="ts">
import { Star, Users, MessageSquare } from 'lucide-vue-next';
import { Doctor } from '../../types.ts';

interface Props {
  doctor: Doctor;
}
defineProps<Props>();
</script>

<template>
  <div class="flex justify-between items-center py-6 mb-8 bg-white/60 backdrop-blur-md rounded-[2rem] border border-white shadow-sm px-1">
    <div class="flex-1 flex flex-col items-center border-r border-slate-100">
        <div class="flex items-center gap-1.5 mb-1 text-yellow-400">
            <Star class="h-4 w-4 fill-current" />
            <span class="text-base font-black text-slate-900">{{ doctor.rating }}</span>
        </div>
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Rating</span>
    </div>
    <div class="flex-1 flex flex-col items-center border-r border-slate-100">
        <div class="flex items-center gap-1.5 mb-1 text-primary-500">
            <Users class="h-4 w-4" />
            <span class="text-base font-black text-slate-900">{{ doctor.patients.toLocaleString() }}+</span>
        </div>
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Patients</span>
    </div>
    <div class="flex-1 flex flex-col items-center">
        <div class="flex items-center gap-1.5 mb-1 text-emerald-500">
            <MessageSquare class="h-4 w-4" />
            <span class="text-base font-black text-slate-900">{{ doctor.experience }} yrs</span>
        </div>
        <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest">Exp.</span>
    </div>
  </div>
</template>