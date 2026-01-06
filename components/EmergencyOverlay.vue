<script setup lang="ts">
import { X, Siren, PhoneCall } from 'lucide-vue-next';

interface Props {
  isOpen: boolean;
}
const props = defineProps<Props>();
const emit = defineEmits(['close']);
</script>

<template>
  <div v-if="props.isOpen" class="fixed inset-0 z-[60] bg-red-600/90 backdrop-blur-md flex flex-col items-center justify-center p-6 animate-fade-in text-white">
      <button @click="emit('close')" class="absolute top-6 right-6 p-2 bg-white/20 rounded-full hover:bg-white/30">
          <X class="h-6 w-6" />
      </button>
      
      <div class="bg-white p-4 rounded-full mb-6 shadow-xl animate-bounce">
          <Siren class="h-12 w-12 text-red-600" />
      </div>
      
      <h2 class="text-3xl font-bold mb-2">Emergency Help</h2>
      <p class="text-red-100 text-center mb-8 max-w-xs">If you are in a life-threatening situation, please call emergency services immediately.</p>
      
      <div class="w-full max-w-sm space-y-4">
          <button class="w-full bg-white text-red-600 py-4 px-6 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-transform">
              <PhoneCall class="h-6 w-6" />
              Call Ambulance (911)
          </button>
          <button class="w-full bg-red-800 text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 active:scale-95 transition-transform border border-red-400">
              <PhoneCall class="h-6 w-6" />
              Call Hospital Emergency
          </button>
      </div>
      
      <p class="mt-8 text-sm text-red-200 opacity-80">Your location is being shared with responders.</p>
  </div>
</template>