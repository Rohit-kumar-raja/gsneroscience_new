<script setup lang="ts">
interface Props {
  color?: string;
}
const props = withDefaults(defineProps<Props>(), {
  color: 'bg-primary-50 text-primary-700'
});
</script>

<template>
  <span :class="['px-2.5 py-1 rounded-md text-xs font-semibold', props.color]">
    <slot />
  </span>
</template>