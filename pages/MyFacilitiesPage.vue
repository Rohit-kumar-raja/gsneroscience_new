<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { Building2, Heart, Clock, MapPin } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import { FACILITIES } from '../constants.ts';

const savedFacilities = ref<string[]>([]);
const router = useRouter();

onMounted(() => {
    const saved = JSON.parse(localStorage.getItem('myFacilities') || '[]');
    savedFacilities.value = saved;
});

const removeFacility = (id: string) => {
    savedFacilities.value = savedFacilities.value.filter(fid => fid !== id);
    localStorage.setItem('myFacilities', JSON.stringify(savedFacilities.value));
};

const facilitiesToShow = computed(() => FACILITIES.filter(f => savedFacilities.value.includes(f.id)));
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="My Facilities" show-back />
    
    <div class="p-4 space-y-4">
        <div v-if="facilitiesToShow.length === 0" class="text-center py-20 opacity-50">
            <Building2 class="h-16 w-16 mx-auto text-slate-300 mb-4" />
            <h3 class="text-lg font-medium text-slate-900">No facilities saved</h3>
            <p class="text-sm text-slate-500">Add facilities for quick access.</p>
            <button @click="router.push('/facilities')" class="mt-4 text-primary-600 font-bold text-sm">Browse Facilities</button>
        </div>
        <div v-else v-for="facility in facilitiesToShow" :key="facility.id" class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group">
            <div class="h-40 relative overflow-hidden">
                <img :src="facility.image" :alt="facility.name" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                    <h3 class="text-white font-bold text-xl">{{ facility.name }}</h3>
                </div>
                <button @click="removeFacility(facility.id)" class="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-sm text-red-500">
                    <Heart class="h-5 w-5 fill-current" />
                </button>
            </div>
            <div class="p-4">
                <div class="flex items-center gap-2 mb-2 text-xs font-bold text-primary-600 uppercase tracking-wide">
                    <Clock class="h-3.5 w-3.5" /> {{ facility.openHours }}
                </div>
                <p class="text-slate-600 text-sm line-clamp-2 mb-3">{{ facility.description }}</p>
                <div class="flex items-center text-xs text-slate-500 pt-2 border-t border-slate-50">
                    <MapPin class="h-3.5 w-3.5 mr-1" /> {{ facility.location }}
                </div>
            </div>
        </div>
    </div>
  </div>
</template>