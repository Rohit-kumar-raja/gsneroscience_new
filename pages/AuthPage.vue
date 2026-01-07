<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import {
  Phone, ChevronRight, ShieldCheck, Mail, Calendar,
  MapPin, User, ArrowLeft, AlertCircle
} from 'lucide-vue-next';

// Components
import Button from '../components/Button.vue';
import Logo from '../components/Logo.vue';

// Services & Types
import { authService } from '../services/authService';
// import type { RecaptchaVerifier } from 'firebase/auth';

type AuthStep = 'PHONE' | 'OTP' | 'PROFILE';

const router = useRouter();

// State
const step = ref<AuthStep>('PHONE');
const loading = ref(false);
const error = ref<string | null>(null);

// Form State
const phone = ref('');
const otp = ref('');
const profile = reactive({
  name: '',
  email: '',
  dob: '',
  address: ''
});

// const recaptchaVerifier = ref<RecaptchaVerifier | null>(null);

// Check for native platform (Capacitor)
const isNative = typeof window !== 'undefined' && (window as any).Capacitor?.isNativePlatform();

onMounted(() => {
  // If user is already logged in, redirect to home
  if (authService.getCurrentUser()) {
    router.push('/');
    return;
  }

  // Initialize recaptcha when the component mounts
  // try {
  //   const verifier = authService.setupRecaptcha('recaptcha-container');
  //   recaptchaVerifier.value = verifier;
  // } catch (err) {
  //   console.error("Recaptcha Init Error", err);
  // }
});

onUnmounted(() => {
  // // Cleanup recaptcha on unmount
  // if (recaptchaVerifier.value) {
  //   try {
  //     recaptchaVerifier.value.clear();
  //   } catch (e) { }
  // }
});

const handleSendOtp = async () => {
  if (phone.value.length < 10) return;
  // if (!isNative && !recaptchaVerifier.value) return;

  error.value = null;
  loading.value = true;

  try {
    await authService.sendOtp(phone.value, true);
    step.value = 'OTP';
  } catch (err: any) {
    error.value = err.message || "Failed to send OTP. Please try again.";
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
      router.push('/');
    }
  } catch (err: any) {
    error.value = "Invalid code. Please check and try again.";
  } finally {
    loading.value = false;
  }
};

const handleRegister = async () => {
  error.value = null;
  loading.value = true;
  try {
    await authService.register({
      ...profile,
      phone: phone.value.startsWith('+') ? phone.value : `+91${phone.value}`
    });
    router.push('/');
  } catch (err: any) {
    error.value = "Registration failed. Please try again.";
  } finally {
    loading.value = false;
  }
};

// Input transformation logic exactly like React
const onPhoneInput = (e: Event) => {
  const val = (e.target as HTMLInputElement).value;
  phone.value = val.replace(/\D/g, '').slice(0, 10);
};

const onOtpInput = (e: Event) => {
  const val = (e.target as HTMLInputElement).value;
  otp.value = val.replace(/\D/g, '').slice(0, 6);
};
</script>

<template>
  <div class="h-full bg-white flex flex-col p-6 animate-fade-in relative">
    <!-- Recaptcha Hidden Anchor (Exactly as in React) -->
    <div id="recaptcha-container"></div>

    <div class="flex-1 flex flex-col justify-center">
      <!-- Header Section with Official Logo -->
      <div class="mb-12 text-center flex flex-col items-center">
        <div class="mb-8 p-1 rounded-[2.5rem] shadow-sm inline-block">
          <img src="https://bitbytefly.com/gsnero/logo.png" class="h-12 scale-150 w-full" alt="Logo" />
        </div>
        <h1 class="text-3xl font-bold text-slate-900 tracking-tight">
          {{ step === 'PROFILE' ? 'Your Profile' : 'Welcome Back' }}
        </h1>
        <p class="text-slate-500 mt-2 font-medium">
          {{ step === 'PROFILE' ? 'Let us get to know you' : 'Log in to your G.S Neuroscience account' }}
        </p>
      </div>

      <!-- Error Display -->
      <div v-if="error"
        class="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 animate-fade-in">
        <AlertCircle class="h-5 w-5 text-red-500 shrink-0" />
        <p class="text-xs font-bold text-red-600 leading-tight">{{ error }}</p>
      </div>

      <!-- Step: Phone Input -->
      <form v-if="step === 'PHONE'" @submit.prevent="handleSendOtp" class="space-y-6 animate-slide-up">
        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Mobile Number</label>
          <div class="relative">
            <div
              class="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 border-r border-slate-200 pr-3">
              <span class="text-sm font-bold text-slate-900">+91</span>
            </div>
            <input type="tel" required placeholder="Enter 10 digit number" maxlength="10" :value="phone" @input="onPhoneInput"
              class="w-full pl-20 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 text-lg font-bold tracking-widest" />
          </div>
        </div>
        <!-- Activation logic: phone.length check + recaptcha status -->
        <Button type="submit" :disabled="phone.length < 10 || loading "
          class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20">
          <template v-if="loading">Requesting SMS...</template>
          <template v-else>
            Send OTP
            <ChevronRight class="h-5 w-5 inline-block ml-1" />
          </template>
        </Button>
        <div class="flex items-center justify-center gap-2 text-slate-400">
          <ShieldCheck class="h-4 w-4" />
          <span class="text-[10px] font-bold uppercase tracking-tight">Verified Secure Login</span>
        </div>
      </form>

      <!-- Step: OTP Input -->
      <form v-else-if="step === 'OTP'" @submit.prevent="handleVerifyOtp" class="space-y-6 animate-slide-up">
        <button type="button" @click="step = 'PHONE'"
          class="flex items-center gap-2 text-slate-500 text-sm font-bold mb-4">
          <ArrowLeft class="h-4 w-4" /> Change Number
        </button>
        <div>
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Verification Code</label>
          <input type="text" required autoFocus placeholder="6-digit Code" :value="otp" @input="onOtpInput"
            class="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500 text-center text-3xl font-bold tracking-[0.5rem]" />
          <p class="mt-4 text-center text-sm text-slate-500">
            SMS sent to <span class="font-bold text-slate-900">+91 {{ phone }}</span>
          </p>
        </div>
        <Button type="submit" :disabled="otp.length < 6 || loading"
          class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20">
          {{ loading ? 'Checking...' : 'Verify OTP' }}
        </Button>
        <button type="button" @click="handleSendOtp"
          class="w-full text-xs font-bold text-primary-600 hover:text-primary-700 uppercase tracking-widest">
          Didn't get SMS? Resend
        </button>
      </form>

      <!-- Step: Registration Profile -->
      <form v-else-if="step === 'PROFILE'" @submit.prevent="handleRegister"
        class="space-y-5 animate-slide-up overflow-y-auto max-h-[60vh] px-1 no-scrollbar">
        <h3 class="text-xl font-bold text-slate-900">New Patient Registration</h3>
        <p class="text-sm text-slate-500 mb-4">Complete your medical profile to enable one-tap bookings.</p>

        <div class="space-y-4">
          <div class="relative">
            <User class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input required type="text" placeholder="Full Legal Name" v-model="profile.name"
              class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold" />
          </div>
          <div class="relative">
            <Mail class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input required type="email" placeholder="Email Address" v-model="profile.email"
              class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold" />
          </div>
          <div class="relative">
            <Calendar class="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input required type="date" placeholder="Date of Birth" v-model="profile.dob"
              class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold" />
          </div>
          <div class="relative">
            <MapPin class="absolute left-4 top-4 h-5 w-5 text-slate-400" />
            <textarea required placeholder="Residential Address" v-model="profile.address"
              class="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-primary-500 font-bold resize-none"
              rows="3"></textarea>
          </div>
        </div>

        <Button type="submit" :disabled="loading || !profile.name || !profile.email"
          class="w-full py-4 rounded-2xl text-lg font-bold shadow-xl shadow-primary-600/20 mt-4">
          {{ loading ? 'Creating Profile...' : 'Complete Profile' }}
        </Button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.4s ease-out forwards;
}

.animate-slide-up {
  animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }

  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}
</style>