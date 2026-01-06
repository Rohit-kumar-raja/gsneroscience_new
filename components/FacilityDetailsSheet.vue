<script setup lang="ts">
import { X, Clock, MapPin, Phone, CalendarCheck } from 'lucide-vue-next';
import Button from './Button.vue';
import Badge from './Badge.vue';
import { Facility } from '../types';

interface Props {
  facility: Facility | null;
}
const props = defineProps<Props>();
const emit = defineEmits(['close', 'book']);
</script>

<template>
  <div v-if="props.facility" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="emit('close')">
    <div class="bg-white rounded-t-3xl p-0 w-full max-h-[90vh] overflow-y-auto animate-slide-up shadow-2xl" @click.stop>
         <div class="relative h-56">
            <img :src="props.facility.image" class="w-full h-full object-cover" :alt="props.facility.name" />
            <button @click="emit('close')" class="absolute top-4 right-4 bg-black/30 text-white p-2 rounded-full backdrop-blur-md hover:bg-black/50 transition-colors">
                <X class="h-5 w-5" />
            </button>
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <h2 class="text-2xl font-bold text-white">{{ props.facility.name }}</h2>
            </div>
         </div>
         
         <div class="p-6 space-y-6">
            <div class="flex gap-4 border-b border-slate-100 pb-6">
                 <div class="flex items-center gap-2 text-slate-700">
                     <Clock class="h-5 w-5 text-primary-600" />
                     <span class="text-sm font-medium">{{ props.facility.openHours }}</span>
                 </div>
                 <div class="flex items-center gap-2 text-slate-700">
                     <MapPin class="h-5 w-5 text-primary-600" />
                     <span class="text-sm font-medium">{{ props.facility.location }}</span>
                 </div>
            </div>

            <div>
                <h3 class="font-bold text-slate-900 mb-2">About</h3>
                <p class="text-slate-600 leading-relaxed text-sm">{{ props.facility.description }}</p>
            </div>

            <div>
                <h3 class="font-bold text-slate-900 mb-3">Key Features</h3>
                <div class="flex flex-wrap gap-2">
                    <Badge v-for="(feature, i) in props.facility.features" :key="i" color="bg-slate-100 text-slate-700">
                      {{ feature }}
                    </Badge>
                </div>
            </div>

            <div class="pt-2 flex gap-3">
                <Button variant="outline" class="flex-1 gap-2 border-slate-200 text-slate-700 hover:bg-slate-50">
                    <Phone class="h-4 w-4" /> Call
                </Button>
                <Button v-if="props.facility.isBookable" @click="emit('book')" class="flex-[2] gap-2 shadow-lg shadow-primary-600/20">
                    <CalendarCheck class="h-4 w-4" /> Book Service
                </Button>
            </div>
         </div>
    </div>
  </div>
</template>