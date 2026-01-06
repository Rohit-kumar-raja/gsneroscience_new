<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Stethoscope, Phone, Building2, FileText, Activity, 
  Brain, Bone, Sun, Eye, Smile, Baby, Plus, User 
} from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import AIHealthTip from '../components/AIHealthTip.vue';
import ConsultModeSection from '../components/ConsultModeSection.vue';
import HomeServiceBookingSheet from '../components/HomeServiceBookingSheet.vue';
import HomeHeader from '../components/home/HomeHeader.vue';
import { authService } from '../services/authService.ts';

const emit = defineEmits(['emergency']);
const router = useRouter();
const user = computed(() => authService.getCurrentUser());
const selectedHomeService = ref<string | null>(null);

const specialties = [
  { name: 'Cardiology', icon: Activity },
  { name: 'Neurology', icon: Brain },
  { name: 'Pediatrics', icon: Baby },
  { name: 'Orthopedics', icon: Bone },
  { name: 'General', icon: Plus },
  { name: 'Dermatology', icon: Sun },
  { name: 'Gynecology', icon: User },
  { name: 'Ophthalmology', icon: Eye },
  { name: 'Dental', icon: Smile },
];

const handleActionNavigate = (path: string, state?: any) => {
  router.push({ path, state });
};
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="G.S Neuroscience" @emergency="emit('emergency')" />
    
    <div class="p-4 space-y-6">
      <HomeHeader v-if="user" :user="user" />

      <AIHealthTip />

      <!-- Quick Actions Grid -->
      <div class="grid grid-cols-4 gap-3">
          <button v-for="(item, i) in [
              { label: 'Doctor', icon: Stethoscope, color: 'bg-primary-50 text-primary-600', action: () => handleActionNavigate('/doctors') },
              { label: 'Pharmacy', icon: Phone, color: 'bg-accent-50 text-accent-600', action: () => handleActionNavigate('/facilities') },
              { label: 'Facilities', icon: Building2, color: 'bg-primary-50 text-primary-600', action: () => handleActionNavigate('/facilities') },
              { label: 'Reports', icon: FileText, color: 'bg-accent-50 text-accent-600', action: () => handleActionNavigate('/reports') },
          ]" :key="i" @click="item.action()" class="flex flex-col items-center gap-2">
              <div :class="['w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm active:scale-95 transition-transform', item.color]">
                  <component :is="item.icon" class="h-6 w-6" />
              </div>
              <span class="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{{ item.label }}</span>
          </button>
      </div>

      <ConsultModeSection />

      <div>
          <div class="flex justify-between items-center mb-3">
              <h3 class="font-bold text-primary-900 text-lg">Our Specialties</h3>
              <span @click="handleActionNavigate('/doctors')" class="text-accent-600 text-xs font-bold cursor-pointer">SEE ALL</span>
          </div>
          <div class="grid grid-cols-3 gap-3">
              <div 
                  v-for="(dept, i) in specialties"
                  :key="i" 
                  @click="handleActionNavigate('/doctors', { filter: dept.name === 'General' ? 'General Medicine' : dept.name })"
                  class="bg-white rounded-2xl border border-slate-100 p-3 flex flex-col items-center justify-center gap-2 shadow-sm active:scale-95 transition-transform aspect-[1.1/1]"
              >
                  <div class="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center">
                      <component :is="dept.icon" class="h-5 w-5 text-primary-500" />
                  </div>
                  <span class="text-[9px] font-bold text-slate-600 uppercase tracking-tight">{{ dept.name }}</span>
              </div>
          </div>
      </div>

      <div class="brand-gradient rounded-3xl p-6 text-white flex justify-between items-center shadow-xl relative overflow-hidden">
           <div class="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <div class="relative z-10">
              <h4 class="font-bold text-lg mb-1 brand-text-gradient">Premium Checkup</h4>
              <p class="text-[10px] text-white/70 mb-4 font-medium uppercase tracking-widest">GS Research Centre Special</p>
              <button 
                  @click="handleActionNavigate('/doctors')"
                  class="bg-white text-primary-600 px-5 py-2 rounded-xl text-xs font-bold active:scale-95 transform transition-all shadow-md"
              >
                  Book Now
              </button>
          </div>
          <Activity class="h-20 w-20 text-white opacity-10 absolute right-4 top-1/2 -translate-y-1/2" />
      </div>
    </div>

    <HomeServiceBookingSheet 
      :service-name="selectedHomeService" 
      @close="selectedHomeService = null"
      @confirm="selectedHomeService = null"
    />
  </div>
</template>