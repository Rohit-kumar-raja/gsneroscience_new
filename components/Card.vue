<script setup lang="ts">
interface Props {
  className?: string;
}
const props = withDefaults(defineProps<Props>(), {
  className: ''
});
const emit = defineEmits(['click']);
</script>

<template>
  <div 
    @click="emit('click')" 
    :class="['bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden', props.className]"
  >
    <slot />
  </div>
</template>