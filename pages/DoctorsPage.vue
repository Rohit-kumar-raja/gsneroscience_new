<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Search, Activity, Star } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import DoctorDetailsSheet from '../components/DoctorDetailsSheet.vue';
import BottomSheetBooking from '../components/BottomSheetBooking.vue';
import DoctorAvatar from '../components/DoctorAvatar.vue';
import { DOCTORS } from '../constants.ts';
import { Department, Doctor, Appointment } from '../types.ts';
import { appointmentService } from '../services/appointmentService.ts';
import { analyzeSymptoms } from '../services/geminiService.ts';

interface Props {
  onEmergency?: () => void;
}
defineProps<Props>();

const router = useRouter();
const state = window.history.state as { filter?: Department | 'All'; mode?: 'virtual' | 'in-person' } | null;

const searchTerm = ref('');
const activeFilter = ref<Department | 'All'>(state?.filter || 'All');
const consultationMode = ref<'virtual' | 'in-person'>(state?.mode || 'in-person');

const viewingDoctor = ref<Doctor | null>(null);
const bookingDoctor = ref<Doctor | null>(null);
const bookingParams = ref({ date: '', time: '' });

const showSymptomSearch = ref(false);
const isAnalyzing = ref(false);

const filteredDoctors = computed(() => {
  return DOCTORS.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.value.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.value.toLowerCase());
    const matchesFilter = activeFilter.value === 'All' || doc.specialty === activeFilter.value;
    return matchesSearch && matchesFilter;
  });
});

const handleSymptomAnalysis = async (symptoms: string) => {
  isAnalyzing.value = true;
  try {
    const result = await analyzeSymptoms(symptoms);
    if (result) {
        activeFilter.value = result.department as Department;
        showSymptomSearch.value = false;
    }
  } finally {
    isAnalyzing.value = false;
  }
};

const handleBookingConfirm = async (appt: Appointment) => {
  await appointmentService.create(appt);
  bookingDoctor.value = null;
  bookingParams.value = { date: '', time: '' };
  router.push('/appointments');
};

const handleBookFromProfile = (date?: string, time?: string, mode?: 'virtual' | 'in-person') => {
    bookingParams.value = { date: date || '', time: time || '' };
    if (mode) consultationMode.value = mode;
    bookingDoctor.value = viewingDoctor.value;
    viewingDoctor.value = null;
};
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Doctors" show-back @emergency="$emit('emergency')" />

    <div class="sticky top-[57px] z-20 bg-slate-50/95 backdrop-blur-sm pb-2 pt-2 px-4 space-y-3 shadow-sm border-b border-slate-100">
      <div class="flex gap-2">
          <div class="relative flex-1">
              <input 
                  type="text" 
                  placeholder="Search specialists..."
                  v-model="searchTerm"
                  class="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-primary-500 text-sm"
              />
              <Search class="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
          </div>
          <button 
              @click="showSymptomSearch = !showSymptomSearch"
              :class="['p-3 rounded-xl border transition-colors', showSymptomSearch ? 'bg-primary-500 text-white' : 'bg-white text-slate-600 border-slate-200']"
          >
              <Activity class="h-5 w-5" />
          </button>
      </div>

      <div class="flex overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 pb-1">
          <button 
              @click="activeFilter = 'All'"
              :class="['whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold border', activeFilter === 'All' ? 'bg-primary-500 text-white' : 'bg-white text-slate-500']"
          >
              All
          </button>
          <button 
              v-for="dept in Object.values(Department)"
              :key="dept"
              @click="activeFilter = dept"
              :class="['whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold border', activeFilter === dept ? 'bg-primary-500 text-white' : 'bg-white text-slate-500']"
          >
              {{ dept }}
          </button>
      </div>
    </div>

    <div class="px-4 space-y-3 mt-4">
        <div 
          v-for="doctor in filteredDoctors" 
          :key="doctor.id" 
          class="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex p-3 gap-3 active:scale-[0.98] transition-transform cursor-pointer" 
          @click="viewingDoctor = doctor"
        >
            <DoctorAvatar 
              :src="doctor.image" 
              :gender="doctor.gender" 
              :name="doctor.name" 
              class="w-16 h-16 rounded-xl shrink-0" 
            />
            <div class="flex-1">
                <h3 class="font-bold text-slate-900 text-sm">{{ doctor.name }}</h3>
                <p class="text-[10px] font-bold text-accent-600 uppercase mb-1">{{ doctor.specialty }}</p>
                <div class="flex items-center gap-1">
                  <Star class="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span class="text-xs font-bold">{{ doctor.rating }}</span>
                  <span class="text-[10px] text-slate-400 font-medium ml-2">{{ doctor.experience }} yrs exp.</span>
                </div>
            </div>
        </div>
    </div>

    <DoctorDetailsSheet 
      :doctor="viewingDoctor" 
      :mode="consultationMode"
      @close="viewingDoctor = null" 
      @book="handleBookFromProfile"
    />

    <BottomSheetBooking 
      :doctor="bookingDoctor" 
      :initial-date="bookingParams.date"
      :initial-time="bookingParams.time"
      :consultation-type="consultationMode"
      @close="bookingDoctor = null" 
      @confirm="handleBookingConfirm"
    />
  </div>
</template>