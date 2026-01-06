<script setup lang="ts">
import { ref, watch } from 'vue';
import { Star, Video, Building2 } from 'lucide-vue-next';
import Button from './Button.vue';
import { Doctor } from '../types';
import DoctorHero from './doctor/DoctorHero.vue';
import DoctorStats from './doctor/DoctorStats.vue';
import DoctorCalendar from './doctor/DoctorCalendar.vue';
import DoctorTimeSlots from './doctor/DoctorTimeSlots.vue';

interface Props {
  doctor: Doctor | null;
  mode?: 'virtual' | 'in-person';
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'in-person'
});

const emit = defineEmits(['close', 'book']);

const selectedDateIndex = ref(0);
const selectedTime = ref<string | null>(null);
const isLoadingSlots = ref(false);

watch(() => props.doctor, (newDoc) => {
  if (newDoc) {
    selectedDateIndex.value = 0;
    selectedTime.value = null;
  }
});

const handleDateSelect = (index: number) => {
  if (index === selectedDateIndex.value) return;
  
  selectedDateIndex.value = index;
  selectedTime.value = null;
  isLoadingSlots.value = true;
  
  setTimeout(() => {
    isLoadingSlots.value = false;
  }, 600);
};

const dates = Array.from({ length: 14 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return d;
});

const onConfirmBook = (mode: 'virtual' | 'in-person') => {
  const selectedDate = dates[selectedDateIndex.value];
  const formattedDate = selectedDate.toISOString().split('T')[0];
  emit('book', formattedDate, selectedTime.value, mode);
};

const isWeekend = (idx: number) => {
  const d = dates[idx];
  return d.getDay() === 0 || d.getDay() === 6;
};
</script>

<template>
  <div v-if="props.doctor" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="emit('close')">
    <div class="bg-white rounded-t-3xl h-[85vh] flex flex-col animate-slide-up shadow-2xl overflow-hidden" @click.stop>
        
        <DoctorHero :doctor="props.doctor" :mode="props.mode" @close="emit('close')" />

        <div class="flex-1 overflow-y-auto px-6 -mt-12 relative z-10 no-scrollbar">
            <DoctorStats :doctor="props.doctor" />

            <div class="space-y-8 pb-32">
                <div>
                    <h3 class="font-bold text-slate-900 mb-2">About Doctor</h3>
                    <p class="text-slate-600 leading-relaxed text-sm">
                        {{ props.doctor.bio || `${props.doctor.name} is a dedicated specialist in ${props.doctor.specialty} with over ${props.doctor.experience} years of experience in treating complex cases.` }}
                    </p>
                </div>

                <div>
                    <div class="flex justify-between items-end mb-4 px-1">
                        <h3 class="font-bold text-slate-900">Appointment Date</h3>
                        <span class="text-[10px] font-black text-primary-600 bg-primary-50 px-3 py-1.5 rounded-xl border border-primary-100 uppercase tracking-widest">
                            {{ dates[selectedDateIndex].toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) }}
                        </span>
                    </div>
                    
                    <DoctorCalendar 
                        :dates="dates" 
                        :selected-date-index="selectedDateIndex" 
                        @select-date="handleDateSelect" 
                    />

                    <div class="mt-4 min-h-[160px] transition-all">
                        <DoctorTimeSlots 
                            :availability="props.doctor.availability" 
                            :selected-time="selectedTime" 
                            @select-time="selectedTime = $event" 
                            :is-weekend="isWeekend(selectedDateIndex)"
                            :is-loading="isLoadingSlots"
                        />
                    </div>
                </div>

                <div>
                    <h3 class="font-bold text-slate-900 mb-4 px-1">Patient Reviews</h3>
                    <div class="space-y-4">
                        <div class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                            <div class="flex justify-between items-start mb-3">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">AP</div>
                                    <div>
                                        <span class="font-bold text-sm text-slate-800 block">Alice P.</span>
                                        <span class="text-[10px] text-slate-400 font-bold uppercase">Patient Since 2023</span>
                                    </div>
                                </div>
                                <div class="flex text-yellow-400 bg-yellow-50 px-2 py-1 rounded-lg">
                                    <Star v-for="i in 5" :key="i" class="h-3 w-3 fill-current" />
                                </div>
                            </div>
                            <p class="text-xs text-slate-600 leading-relaxed italic">"Dr. {{ props.doctor.name.split(' ')[1] }} was incredibly attentive and explained everything clearly."</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-50 pb-10 z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
             <Button 
                v-if="!selectedTime || isWeekend(selectedDateIndex) || isLoadingSlots"
                disabled
                class="w-full text-base py-4 opacity-50 cursor-not-allowed shadow-none bg-slate-100 text-slate-400 border border-slate-200"
             >
                {{ isWeekend(selectedDateIndex) ? 'Doctor Unavailable Today' : isLoadingSlots ? 'Updating Availability...' : 'Choose a Time Slot' }}
             </Button>
             <div v-else class="flex gap-4 animate-slide-up">
                <Button 
                    @click="onConfirmBook('in-person')"
                    class="flex-1 text-sm font-bold shadow-xl py-4.5 bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20 flex items-center justify-center gap-2 rounded-2xl"
                >
                    <Building2 class="h-5 w-5" /> Confirm Visit
                </Button>
                <Button 
                    @click="onConfirmBook('virtual')"
                    class="flex-1 text-sm font-bold shadow-xl py-4.5 bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20 flex items-center justify-center gap-2 rounded-2xl"
                >
                    <Video class="h-5 w-5" /> Video Call
                </Button>
             </div>
        </div>
    </div>
  </div>
</template>