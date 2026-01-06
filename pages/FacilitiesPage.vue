<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { Clock, ChevronRight, Heart, Siren, Droplet, TestTube, HeartPulse } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import FacilityDetailsSheet from '../components/FacilityDetailsSheet.vue';
import FacilityBookingSheet from '../components/FacilityBookingSheet.vue';
import SafeImage from '../components/SafeImage.vue';
import { FACILITIES } from '../constants.ts';
import { Facility } from '../types.ts';

const iconMap: Record<string, any> = {
    'siren': Siren,
    'droplet': Droplet,
    'test-tube': TestTube,
    'heart-pulse': HeartPulse
};

const selectedFacility = ref<Facility | null>(null);
const bookingFacility = ref<Facility | null>(null);
const savedFacilities = ref<string[]>([]);

onMounted(() => {
    const saved = JSON.parse(localStorage.getItem('myFacilities') || '[]');
    savedFacilities.value = saved;
});

const toggleSave = (id: string, e: Event) => {
    e.stopPropagation();
    if (savedFacilities.value.includes(id)) {
        savedFacilities.value = savedFacilities.value.filter(fid => fid !== id);
    } else {
        savedFacilities.value.push(id);
    }
    localStorage.setItem('myFacilities', JSON.stringify(savedFacilities.value));
};

const handleBook = () => {
    bookingFacility.value = selectedFacility.value;
    selectedFacility.value = null;
};
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Facilities" show-back />
    <div class="p-4 space-y-6">
        <div v-for="facility in FACILITIES" :key="facility.id" class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group transition-all hover:shadow-md relative">
            <button 
                @click="toggleSave(facility.id, $event)"
                :class="['absolute top-4 right-4 z-10 p-2 rounded-full shadow-md transition-colors', savedFacilities.includes(facility.id) ? 'bg-white text-red-500' : 'bg-black/30 text-white hover:bg-black/50']"
            >
                <Heart :class="['h-5 w-5', savedFacilities.includes(facility.id) ? 'fill-current' : '']" />
            </button>
            
            <div class="h-48 relative overflow-hidden">
                <SafeImage 
                    :src="facility.image" 
                    :alt="facility.name" 
                    :fallback-icon="iconMap[facility.icon]"
                    class="w-full h-full transition-transform duration-700 group-hover:scale-105" 
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                    <h3 class="text-white font-bold text-xl">{{ facility.name }}</h3>
                </div>
            </div>
            <div class="p-5">
                <div class="flex items-center gap-2 mb-3 text-xs font-bold text-primary-600 uppercase tracking-wide">
                    <Clock class="h-3.5 w-3.5" /> {{ facility.openHours }}
                </div>
                <p class="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">{{ facility.description }}</p>
                <div class="pt-4 border-t border-slate-50 flex justify-between items-center">
                    <span class="text-xs text-slate-400 font-medium">Main Block</span>
                    <button 
                        @click="selectedFacility = facility"
                        class="text-sm font-bold text-primary-600 flex items-center gap-1 hover:gap-2 transition-all bg-primary-50 px-3 py-1.5 rounded-lg"
                    >
                        Details <ChevronRight class="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    </div>
    
    <FacilityDetailsSheet :facility="selectedFacility" @close="selectedFacility = null" @book="handleBook" />
    <FacilityBookingSheet :facility="bookingFacility" @close="bookingFacility = null" @confirm="bookingFacility = null" />
  </div>
</template>