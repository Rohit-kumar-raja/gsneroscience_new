<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
    ChevronRight, 
    Calendar, 
    Banknote, 
    FileText, 
    Building2, 
    CreditCard, 
    Bell, 
    HelpCircle, 
    Shield, 
    LogOut, 
    User,
    ChevronLeft,
    ClipboardList
} from 'lucide-vue-next';
import { authService } from '../services/authService.ts';
import { UserProfile } from '../types.ts';

const router = useRouter();
const user = ref<UserProfile | null>(null);

onMounted(() => {
    user.value = authService.getCurrentUser();
});

const handleLogout = () => {
    authService.logout();
    window.location.reload();
};

const menuItems = [
    { name: 'Personal Information', path: '/personal-info', icon: User, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'My Appointments', path: '/appointments', icon: Calendar, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Lab Reports', path: '/reports', icon: FileText, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Discharge Summary', path: '/discharge-summary', icon: ClipboardList, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Transactions', path: '/transactions', icon: Banknote, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'My Facilities', path: '/my-facilities', icon: Building2, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Payment Methods', path: '/payment-methods', icon: CreditCard, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Insurance Details', path: '/insurance', icon: Shield, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Notifications', path: '/notifications', icon: Bell, color: 'text-primary-600', bg: 'bg-primary-50' },
    { name: 'Help & Support', path: '/help', icon: HelpCircle, color: 'text-primary-600', bg: 'bg-primary-50' },
];
</script>

<template>
  <div v-if="user" class="min-h-full bg-slate-50 pb-24 relative overflow-x-hidden">
    <div class="bg-white/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between sticky top-0 z-30 shadow-sm border-b border-slate-100">
        <div class="flex items-center gap-3">
            <button @click="router.back()" class="p-1 -ml-1 text-slate-600 hover:bg-slate-50 rounded-full">
                <ChevronLeft class="h-6 w-6" />
            </button>
            <h1 class="text-lg font-bold text-slate-800 tracking-tight">Profile Settings</h1>
        </div>
    </div>
    
    <div class="bg-white px-6 pt-10 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-slate-100 mb-6 text-center">
        <div class="relative mb-4 inline-block">
            <div class="w-20 h-20 brand-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-lg">
                {{ user.initials }}
            </div>
        </div>
        <h2 class="text-xl font-bold text-slate-900">{{ user.name }}</h2>
        <p class="text-primary-500 text-[10px] font-bold tracking-widest uppercase opacity-60 mt-1">Patient ID: #{{ user.id.slice(-6).toUpperCase() }}</p>
    </div>

    <div class="px-5 space-y-6">
        <div class="space-y-3">
            <h3 class="text-base font-bold text-slate-900 px-1">General</h3>
            <div class="bg-white rounded-[1.5rem] overflow-hidden shadow-sm border border-slate-100 divide-y divide-slate-50">
                <button 
                    v-for="item in menuItems" 
                    :key="item.path" 
                    @click="router.push(item.path)"
                    class="w-full flex items-center justify-between p-3.5 px-5 hover:bg-slate-50 transition-all group active:bg-slate-100 text-left"
                >
                    <div class="flex items-center gap-4">
                        <div :class="['p-2.5 rounded-xl transition-transform group-hover:scale-105', item.bg, item.color]">
                            <component :is="item.icon" class="h-5 w-5" :stroke-width="1.5" />
                        </div>
                        <span class="font-bold text-slate-700 text-[14px]">{{ item.name }}</span>
                    </div>
                    <ChevronRight class="h-4 w-4 text-slate-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
                </button>
            </div>
        </div>

        <div class="space-y-3">
            <h3 class="text-base font-bold text-slate-900 px-1">Account</h3>
            <div class="bg-white rounded-[1.5rem] overflow-hidden shadow-sm border border-slate-100">
                <button @click="handleLogout" class="w-full flex items-center justify-between p-3.5 px-5 hover:bg-red-50 transition-all group active:bg-red-100">
                    <div class="flex items-center gap-4">
                        <div class="p-2.5 rounded-xl bg-red-50 text-red-500 group-hover:scale-105 transition-transform">
                            <LogOut class="h-5 w-5" :stroke-width="1.5" />
                        </div>
                        <span class="font-bold text-red-600 text-[14px]">Sign Out</span>
                    </div>
                    <ChevronRight class="h-4 w-4 text-red-200 group-hover:translate-x-1 transition-all" />
                </button>
            </div>
        </div>
        
        <div class="text-center py-6 opacity-40">
            <p class="text-[9px] text-slate-400 font-bold uppercase tracking-[0.5em]">G.S Neuroscience v2.5.0</p>
        </div>
    </div>
  </div>
</template>