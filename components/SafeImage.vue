<script setup lang="ts">
import { ref } from 'vue';

interface Props {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: any;
}

const props = withDefaults(defineProps<Props>(), {
  className: ''
});

const error = ref(false);

const handleError = () => {
  error.value = true;
};
</script>

<template>
  <div v-if="!props.src || error" :class="['bg-slate-100 flex items-center justify-center overflow-hidden relative', props.className]">
    <div class="absolute inset-0 brand-gradient opacity-10"></div>
    <component v-if="props.fallbackIcon" :is="props.fallbackIcon" class="h-12 w-12 text-slate-300 relative z-10" />
    <div v-else class="text-slate-300 font-bold text-xs uppercase tracking-widest relative z-10">GS Medical</div>
  </div>
  <img 
    v-else
    :src="props.src" 
    :alt="props.alt" 
    @error="handleError"
    :class="['object-cover', props.className]" 
  />
</template>