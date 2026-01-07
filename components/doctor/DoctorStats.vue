<script setup lang="ts">
import { User, Activity, Star } from 'lucide-vue-next';
import type { Doctor } from '../../types';

defineProps<{
  doctor: Doctor;
}>();
</script>

<template>
  <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 text-center">
    <h2 class="text-2xl font-bold text-slate-900">{{ doctor.name }}</h2>
    <p class="text-primary-600 font-semibold">{{ doctor.specialty }}</p>
    
    <div class="flex justify-center items-center gap-4 mt-4">
      <!-- Patients Stat -->
      <div class="text-center">
        <div class="bg-blue-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 text-blue-600">
          <User class="h-5 w-5" />
        </div>
        <p class="text-xs text-slate-400 font-medium mt-1">Patients</p>
        <p class="font-bold text-slate-700">{{ doctor.patients }}+</p>
      </div>

      <!-- Experience Stat -->
      <div class="text-center">
        <div class="bg-green-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 text-green-600">
          <Activity class="h-5 w-5" />
        </div>
        <p class="text-xs text-slate-400 font-medium mt-1">Exp</p>
        <p class="font-bold text-slate-700">{{ doctor.experience }} Yrs</p>
      </div>

      <!-- Rating Stat -->
      <div class="text-center">
        <div class="bg-yellow-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 text-yellow-600">
          <Star class="h-5 w-5 fill-current" />
        </div>
        <p class="text-xs text-slate-400 font-medium mt-1">Rating</p>
        <p class="font-bold text-slate-700">{{ doctor.rating }}</p>
      </div>
    </div>
  </div>
</template>