<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
  Phone as PhoneIcon, ChevronRight, ShieldCheck, Mail, Calendar, 
  MapPin, User, ArrowLeft, AlertCircle, Info 
} from 'lucide-vue-next';
import Button from '../components/Button.vue';
import Logo from '../components/Logo.vue';
import { authService } from '../services/authService.ts';

type AuthStep = 'PHONE' | 'OTP' | 'PROFILE';

const router = useRouter();
const step = ref<AuthStep>('PHONE');
const loading = ref(false);
const error = ref<string | null>(null);

const phone = ref('');
const otp = ref('');
const profile = ref({
  name: '',
  email: '',
  dob: '',
  address: ''
});

onMounted(() => {
  if (authService.getCurrentUser()) {
    router.push('/');
  }
});

const handleSendOtp = async () => {
  if (phone.value.length < 10) return;
  error.value = null;
  loading.value = true;
  
  try {
      await authService.sendOtp(phone.value, null);
      step.value = 'OTP';
  } catch (err: any) {
      error.value = err.message || "Failed to send OTP.";
  } finally {
      loading.value = false;
  }
};

const handleVerifyOtp = async () => {
  if (otp.value.length < 6) return;
  error.value = null;
  loading.value = true;
  
  try {
      const result = await authService.verifyOtp(otp.value);
      if (result.isNewUser) {
          step.value = 'PROFILE';
      } else {
          window.location.reload();
      }
  } catch (err: any) {
      error.value = err.message || "Invalid code. Please use 123456.";
  } finally {
      loading.value = false;
  }
};

const handleRegister = async () => {
  error.value = null;
  loading.value = true;
  try {
      await authService.register({
          ...profile.value,
          phone: `+91${phone.value}`
      });
      window.location.reload();
  } catch (err: any) {
      error.value = "Registration failed. Please try again.";
  } finally {
      loading.value = false;
  }
};
</script>

<template>
  <div class="h-full bg-white flex flex-col p-6 animate-fade-in relative">
    <div class="flex-1 flex flex-col justify-center">
      <div class="mb-12 text-center flex flex-col items-center">
          <div class="mb-8 p-6 bg-slate-50 rounded-[2.5rem] shadow-sm border border-slate-100 inline-block">
              <Logo class="h-12 scale-150" />
          </div>
          <h1 class="text-3xl font-bold text-slate-900 tracking-tight">
              {{ step === 'PROFILE' ? 'Your Profile' : 'Welcome Back' }}
          </h1>
          <p class="text-slate-500 mt-2 font-medium">
              {{ step === 'PROFILE' ? 'Let us get to know you' : 'Log in to your account' }}
          </p>
      </div>

      <div v-if="error" class="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 animate-fade-in">
          <AlertCircle class="h-5 w-5 text-red-500 shrink-0" />
          <p class="text-xs font-bold text-red-600 leading-tight">{{ error }}</p>
      </div>

      <form v-if="step === 'PHONE'" @submit.prevent="handleSendOtp" class="space-y-6 animate-slide-up">
        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Mobile Number</label>
          <div class="relative">
            <div class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-slate-200 pr-3">
              <span class="text-sm font-bold text-slate-900">+91</span>
            </div>
            <input 
              type="tel"
              required
              placeholder="Enter 10 digit number"
              @input="phone = ($event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 10)"
              :value="phone"
              class="w-full pl-20 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 text-lg font-bold tracking-widest"
            />
          </div>
        </div>
        <Button 
            type="submit" 
            :disabled="phone.length < 10 || loading"
            class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20"
        >
          {{ loading ? 'Processing...' : 'Send OTP' }} <ChevronRight class="h-5 w-5" />
        </Button>
      </form>

      <form v-if="step === 'OTP'" @submit.prevent="handleVerifyOtp" class="space-y-6 animate-slide-up">
        <button type="button" @click="step = 'PHONE'" class="flex items-center gap-2 text-slate-500 text-sm font-bold mb-4">
            <ArrowLeft class="h-4 w-4" /> Change Number
        </button>
        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Verification Code</label>
          <input 
            type="text"
            required
            placeholder="6-digit Code"
            @input="otp = ($event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 6)"
            :value="otp"
            class="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 text-center text-3xl font-bold tracking-[0.5rem]"
          />
          <div class="mt-6 p-4 bg-blue-50 rounded-2xl flex items-center gap-3">
              <Info class="h-5 w-5 text-blue-500 shrink-0" />
              <p class="text-[10px] font-bold text-blue-700 uppercase leading-tight">Simulation Mode: Use code <span class="bg-white px-2 py-0.5 rounded border border-blue-200">123456</span></p>
          </div>
        </div>
        <Button 
            type="submit" 
            :disabled="otp.length < 6 || loading"
            class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20"
        >
          {{ loading ? 'Checking...' : 'Verify OTP' }}
        </Button>
      </form>

      <form v-if="step === 'PROFILE'" @submit.prevent="handleRegister" class="space-y-5 animate-slide-up overflow-y-auto max-h-[60vh] px-1 no-scrollbar">
        <h3 class="text-xl font-bold text-slate-900">New Patient Registration</h3>
        <div class="space-y-4">
            <div class="relative">
                <User class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                    required
                    type="text"
                    placeholder="Full Legal Name"
                    v-model="profile.name"
                    class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold"
                />
            </div>
            <div class="relative">
                <Mail class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                    required
                    type="email"
                    placeholder="Email Address"
                    v-model="profile.email"
                    class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold"
                />
            </div>
        </div>
        <Button 
            type="submit" 
            :disabled="loading || !profile.name || !profile.email"
            class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20 mt-4"
        >
          {{ loading ? 'Creating Profile...' : 'Complete Profile' }}
        </Button>
      </form>
    </div>
  </div>
</template>