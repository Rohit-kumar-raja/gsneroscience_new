<script setup lang="ts">
// Defining props with TypeScript and default values
interface Props {
  className?: string;
  light?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  className: "h-8",
  light: false
});
</script>

<template>
  <div :class="['flex items-center gap-2', props.className]">
    <!-- Brain/Circuit Graphic Placeholder -->
    <div class="relative w-8 h-8 flex-shrink-0">
      <img src="https://bitbytefly.com/gsnero/icon.png" alt="" />
    </div>

    <div class="flex flex-col leading-none">
      <span :class="[
        'text-sm font-bold tracking-tighter',
        light ? 'text-white' : 'text-primary-500'
      ]">
        GS NEUROSCIENCE
      </span>
      <span :class="[
        'text-[6px] font-medium tracking-[0.2em]',
        light ? 'text-accent-300' : 'text-slate-400'
      ]">
        CLINIC & RESEARCH CENTRE
      </span>
    </div>
  </div>
</template>