<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ConsultOptionCard from './ConsultOptionCard.vue';

const router = useRouter();
const selectedMode = ref<'virtual' | 'in-person'>('in-person');

const handleSearch = () => {
  router.push({ path: '/doctors', state: { mode: selectedMode.value } });
};
</script>

<template>
  <div class="space-y-4">
    <div class="flex justify-between items-center px-1">
      <h3 class="font-bold text-primary-900 text-lg">Consultation Mode</h3>
    </div>
    <div class="flex gap-4">
      <ConsultOptionCard 
        type="in-person"
        title="In-Person"
        subtitle="Clinic Visit"
        :active="selectedMode === 'in-person'"
        @select="selectedMode = $event"
      />
      <ConsultOptionCard 
        type="virtual"
        title="Virtual"
        subtitle="Video Call"
        :active="selectedMode === 'virtual'"
        @select="selectedMode = $event"
      />
    </div>
    <button 
      @click="handleSearch"
      class="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-slate-900/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
    >
      Find Available Specialists
    </button>
  </div>
</template>