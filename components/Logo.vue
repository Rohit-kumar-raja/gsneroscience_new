<script setup lang="ts">
interface Props {
  light?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  light: false
});
</script>

<template>
  <div class="flex items-center gap-2">
    <div class="relative w-8 h-8 flex-shrink-0">
      <svg viewBox="0 0 100 100" :class="props.light ? 'text-white' : 'text-primary-500'">
        <path fill="currentColor" d="M50 5C25.1 5 5 25.1 5 50s20.1 45 45 45 45-20.1 45-45S74.9 5 50 5zm0 85c-22.1 0-40-17.9-40-40s17.9-40 40-40 40 17.9 40 40-17.9 40-40 40z"/>
        <path fill="currentColor" d="M50 20c-16.6 0-30 13.4-30 30s13.4 30 30 30 30-13.4 30-30-13.4-30-30-30zm0 55c-13.8 0-25-11.2-25-25s11.2-25 25-25 25 11.2 25 25-11.2 25-25 25z"/>
        <rect x="48" y="10" width="4" height="80" fill="currentColor" opacity="0.5"/>
      </svg>
    </div>
    <div class="flex flex-col leading-none">
      <span class="text-sm font-bold tracking-tighter" :class="props.light ? 'text-white' : 'text-primary-500'">GS NEUROSCIENCE</span>
      <span class="text-[6px] font-medium tracking-[0.2em]" :class="props.light ? 'text-accent-300' : 'text-slate-400'">CLINIC & RESEARCH CENTRE</span>
    </div>
  </div>
</template>