<script setup lang="ts">
import { UserProfile } from '../../types.ts';

interface Props {
  user: UserProfile;
}
defineProps<Props>();
</script>

<template>
  <div class="flex justify-between items-center">
    <div>
      <p class="text-slate-400 text-xs font-bold uppercase tracking-widest">Good Morning</p>
      <h2 class="text-2xl font-bold text-primary-900 tracking-tight">{{ user.name }}</h2>
    </div>
    <div class="text-right">
       <span class="inline-block px-3 py-1 bg-primary-50 rounded-full border border-primary-100 text-[10px] font-bold text-primary-600 uppercase tracking-wider">Active Patient</span>
    </div>
  </div>
</template>