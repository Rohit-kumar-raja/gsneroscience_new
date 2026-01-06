<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'outline' | 'ghost' | 'icon' | 'danger' | 'emergency' | 'accent';
  disabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  disabled: false
});

const baseStyle = "font-bold transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50";
const variants = {
  primary: "bg-primary-500 text-white shadow-lg shadow-primary-500/20 rounded-xl py-3 px-4 hover:bg-primary-600",
  accent: "bg-accent-400 text-white shadow-lg shadow-accent-400/20 rounded-xl py-3 px-4 hover:bg-accent-500",
  outline: "border-2 border-primary-500 text-primary-500 bg-transparent rounded-xl py-2 px-4 hover:bg-primary-50",
  ghost: "text-slate-600 hover:bg-slate-100 rounded-lg p-2",
  icon: "p-2 rounded-full hover:bg-black/5",
  danger: "bg-red-50 text-red-600 rounded-xl py-3 px-4 hover:bg-red-100",
  emergency: "bg-red-600 text-white shadow-lg shadow-red-500/30 rounded-xl py-3 px-4 hover:bg-red-700 animate-pulse"
};
</script>

<template>
  <button 
    :class="[baseStyle, variants[props.variant]]"
    :disabled="props.disabled"
  >
    <slot />
  </button>
</template>