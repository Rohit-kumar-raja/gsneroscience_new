<script setup lang="ts">
import { ref } from 'vue';
import { User, UserRound } from 'lucide-vue-next';

interface Props {
  src: string;
  gender: 'male' | 'female';
  className?: string;
  name: string;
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
  <div v-if="!props.src || error" :class="['flex items-center justify-center', props.gender === 'female' ? 'bg-pink-100 text-pink-500' : 'bg-blue-100 text-blue-500', props.className]">
    <component :is="props.gender === 'female' ? UserRound : User" class="h-2/3 w-2/3" />
  </div>
  <img 
    v-else
    :src="props.src" 
    :alt="props.name" 
    @error="handleError"
    :class="['object-cover', props.className]" 
  />
</template>