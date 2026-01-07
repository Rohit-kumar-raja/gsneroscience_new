<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import type { LucideIcon } from 'lucide-vue-next'

defineProps<{
  title: string
  description: string
  icon: LucideIcon
  colorClass: string
}>()

const emit = defineEmits<{
  (e: 'click'): void
}>()
</script>

<template>
  <button @click="emit('click')" class="flex-1 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm
           flex items-center gap-4 active:scale-95 transition-transform
           text-left group hover:border-primary-100">
    <div :class="[
      'w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-colors',
      colorClass
    ]">
      <component :is="icon" class="h-6 w-6" />
    </div>

    <div>
      <h3 class="font-bold text-slate-900 text-sm
               group-hover:text-primary-700 transition-colors">
        {{ title }}
      </h3>
      <p class="text-xs text-slate-500 font-medium">
        {{ description }}
      </p>
    </div>
  </button>
</template>
