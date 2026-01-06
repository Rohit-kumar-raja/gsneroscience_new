<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Save, Phone, Mail, MapPin, CheckCircle, User } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import Button from '../components/Button.vue';
import { authService } from '../services/authService.ts';
import { UserProfile } from '../types.ts';

const router = useRouter();
const user = ref<UserProfile | null>(null);
const showSuccess = ref(false);

onMounted(() => {
    user.value = authService.getCurrentUser();
});

const handleSave = () => {
    if (!user.value) return;
    authService.updateProfile(user.value);
    showSuccess.value = true;
    setTimeout(() => {
        showSuccess.value = false;
        router.push('/profile');
    }, 1500);
};
</script>

<template>
  <div v-if="user" class="min-h-full bg-slate-50 pb-24">
    <MobileHeader title="Personal Information" show-back />
    
    <div class="p-5 space-y-6">
        <div class="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <User class="h-4 w-4 text-primary-500" /> Identity Details
            </h3>
            
            <div class="space-y-6">
                <div>
                    <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Full Name</label>
                    <input type="text" v-model="user.name" class="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-primary-500 font-bold text-slate-800" />
                </div>
                <div>
                    <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Mobile</label>
                    <div class="relative">
                        <input type="tel" v-model="user.phone" class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-primary-500 font-bold text-slate-800" />
                        <Phone class="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    </div>
                </div>
                <div>
                    <label class="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email</label>
                    <div class="relative">
                        <input type="email" v-model="user.email" class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:border-primary-500 font-bold text-slate-800" />
                        <Mail class="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    </div>
                </div>
            </div>
        </div>

        <Button @click="handleSave" class="w-full py-4.5 bg-primary-600 shadow-primary-600/20 text-base font-bold rounded-2xl">
            <Save class="h-5 w-5" /> Save Changes
        </Button>
    </div>

    <div v-if="showSuccess" class="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <div class="bg-primary-600 text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl">
            <CheckCircle class="h-5 w-5" />
            <span class="text-sm font-bold">Profile Updated</span>
        </div>
    </div>
  </div>
</template>