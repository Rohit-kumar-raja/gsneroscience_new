<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { 
    Calendar, Clock, History, Video, AlertCircle, ChevronRight, 
    CheckCircle, XCircle, User, CreditCard, Banknote, Receipt, 
    X, Building2, ShieldCheck, Stethoscope 
} from 'lucide-vue-next';

// Services & Types
import { appointmentService } from '../services/appointmentService';
import { transactionService } from '../services/transactionService';
import type { Appointment, Transaction } from '../types';

// Components
import MobileHeader from '../components/MobileHeader.vue';
import Card from '../components/Card.vue';
import Button from '../components/Button.vue';

const router = useRouter();

// State
const appointments = ref<Appointment[]>([]);
const transactions = ref<Transaction[]>([]);
const loading = ref(true);

// Cancellation & Detail State
const cancellingId = ref<string | null>(null);
const cancelReason = ref('');
const selectedAppointment = ref<Appointment | null>(null);

const loadData = () => {
    loading.value = true;
    const appts = appointmentService.getAll();
    const txns = transactionService.getAll();
    appointments.value = appts;
    transactions.value = txns;
    loading.value = false;
};

onMounted(() => {
    loadData();
});

const navigate = (path: string) => router.push(path);

const initiateCancel = (id: string) => {
    cancellingId.value = id;
    cancelReason.value = '';
};

const confirmCancel = async () => {
    if (!cancellingId.value) return;
    loading.value = true;
    const success = await appointmentService.updateStatus(cancellingId.value, 'cancelled', cancelReason.value);
    if (success) {
        loadData();
        cancellingId.value = null;
        cancelReason.value = '';
        selectedAppointment.value = null;
    }
    loading.value = false;
};

const isPast = (dateStr: string, timeStr: string) => {
    const now = new Date();
    const apptDate = new Date(`${dateStr}T${timeStr}`);
    return apptDate < now;
};

const getStatusColor = (status: string, isPastItem: boolean) => {
    if (status === 'cancelled') return 'bg-red-50 text-red-600 border-red-100';
    if (status === 'completed' || (status === 'confirmed' && isPastItem)) return 'bg-blue-50 text-blue-600 border-blue-100';
    return 'bg-emerald-50 text-emerald-600 border-emerald-100'; 
};

// Computed Lists (Logic preserved from React)
const upcomingList = computed(() => {
    return appointments.value
        .filter(a => !isPast(a.date, a.time) && a.status === 'confirmed')
        .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime());
});

const pastList = computed(() => {
    return appointments.value
        .filter(a => isPast(a.date, a.time) || a.status === 'completed' || a.status === 'cancelled')
        .sort((a, b) => new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime());
});

// Helper for transaction details in Modal
const getRelatedTx = (apptId: string) => {
    return transactions.value.find(t => t.referenceId === apptId);
};
</script>

<template>
    <div class="min-h-full bg-slate-50 pb-20">
        <MobileHeader title="My Appointments" show-back />
        
        <div class="p-4 space-y-8 animate-fade-in">
            <!-- Loading State -->
            <div v-if="loading" class="flex flex-col items-center justify-center py-20 gap-4">
                <div class="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                <p class="text-sm font-bold text-slate-400 animate-pulse uppercase tracking-widest">Loading Records...</p>
            </div>

            <template v-else>
                <!-- CATEGORY: UPCOMING -->
                <section>
                    <div class="flex justify-between items-center mb-4 px-1">
                        <h2 class="text-xs font-bold text-primary-500 uppercase tracking-widest flex items-center gap-2">
                            <div class="w-1 h-4 bg-primary-500 rounded-full"></div>
                            Upcoming Appointments
                        </h2>
                        <span class="text-[10px] font-bold bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full border border-primary-100">
                            {{ upcomingList.length }}
                        </span>
                    </div>
                    
                    <div v-if="upcomingList.length === 0" class="bg-white/50 border border-dashed border-slate-200 rounded-3xl p-8 text-center">
                        <Calendar class="h-10 w-10 text-slate-200 mx-auto mb-3" />
                        <p class="text-sm font-bold text-slate-400">No upcoming visits</p>
                        <button @click="navigate('/doctors')" class="text-primary-500 text-xs font-bold mt-2 hover:underline">Find a Specialist</button>
                    </div>

                    <Card v-for="appt in upcomingList" :key="appt.id" 
                        class="p-4 relative hover:shadow-md transition-all active:scale-[0.98] mb-4 cursor-pointer" 
                        @click="selectedAppointment = appt">
                        <div class="flex justify-between items-start mb-3">
                            <div class="flex gap-3">
                                <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
                                    {{ appt.doctorName.charAt(0) }}
                                </div>
                                <div>
                                    <h3 class="font-bold text-slate-900 text-sm leading-tight flex items-center gap-1">
                                        {{ appt.doctorName }}
                                        <Video v-if="appt.consultationType === 'virtual'" class="h-3 w-3 text-accent-500" />
                                    </h3>
                                    <p class="text-[10px] text-slate-500 font-bold uppercase">{{ appt.doctorSpecialty }}</p>
                                </div>
                            </div>
                            <div :class="`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(appt.status, isPast(appt.date, appt.time))}`">
                                {{ appt.status }}
                            </div>
                        </div>
                        
                        <div class="bg-slate-50 rounded-xl p-3 flex items-center justify-between mb-4 border border-slate-100">
                            <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                                <Calendar class="h-3.5 w-3.5 text-slate-400" />
                                {{ new Date(appt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }}
                            </div>
                            <div class="flex items-center gap-2 text-xs font-bold text-slate-600">
                                <Clock class="h-3.5 w-3.5 text-slate-400" />
                                {{ appt.time }}
                            </div>
                        </div>
                        
                        <div class="flex gap-2">
                            <Button v-if="appt.consultationType === 'virtual'" @click.stop="navigate('/video-call')" class="flex-[2] py-2 text-xs bg-primary-500">Join Video Call</Button>
                            <Button variant="outline" class="flex-1 py-2 text-xs border-slate-200 text-slate-600">View Details</Button>
                        </div>
                    </Card>
                </section>

                <!-- CATEGORY: PAST -->
                <section class="pt-2">
                    <div class="flex justify-between items-center mb-4 px-1">
                        <h2 class="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                            <div class="w-1 h-4 bg-slate-300 rounded-full"></div>
                            Past Appointments
                        </h2>
                        <span class="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full border border-slate-200">
                            {{ pastList.length }}
                        </span>
                    </div>
                    
                    <div v-if="pastList.length === 0" class="bg-white/50 border border-dashed border-slate-200 rounded-3xl p-8 text-center opacity-60">
                        <History class="h-10 w-10 text-slate-200 mx-auto mb-3" />
                        <p class="text-sm font-bold text-slate-400">No past history</p>
                    </div>

                    <Card v-for="appt in pastList" :key="appt.id" 
                        class="p-4 relative hover:shadow-md transition-all active:scale-[0.98] mb-4 cursor-pointer" 
                        @click="selectedAppointment = appt">
                        <div class="flex justify-between items-start mb-3">
                            <div class="flex gap-3">
                                <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
                                    {{ appt.doctorName.charAt(0) }}
                                </div>
                                <div>
                                    <h3 class="font-bold text-slate-900 text-sm leading-tight flex items-center gap-1">
                                        {{ appt.doctorName }}
                                    </h3>
                                    <p class="text-[10px] text-slate-500 font-bold uppercase">{{ appt.doctorSpecialty }}</p>
                                </div>
                            </div>
                            <div :class="`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${getStatusColor(appt.status, isPast(appt.date, appt.time))}`">
                                {{ (appt.status === 'confirmed' && isPast(appt.date, appt.time)) ? 'completed' : appt.status }}
                            </div>
                        </div>
                        <Button variant="outline" @click.stop="navigate('/doctors')" class="w-full py-2 text-xs border-primary-500 text-primary-500">Book Again</Button>
                    </Card>
                </section>
            </template>
        </div>

        <!-- Appointment Details Sheet (Modal) -->
        <div v-if="selectedAppointment" 
            class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" 
            @click="selectedAppointment = null">
            
            <div class="bg-white rounded-t-[3rem] max-h-[92vh] flex flex-col animate-slide-up shadow-2xl overflow-hidden" @click.stop>
                <!-- Header -->
                <div class="px-6 py-6 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-10">
                    <div class="flex items-center gap-2">
                         <div :class="`p-1.5 rounded-lg ${getStatusColor(selectedAppointment.status, isPast(selectedAppointment.date, selectedAppointment.time))}`">
                             <CheckCircle class="h-4 w-4" />
                         </div>
                         <h3 class="font-bold text-lg text-slate-900 uppercase tracking-tight">Appointment Details</h3>
                    </div>
                    <button @click="selectedAppointment = null" class="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors">
                        <X class="h-5 w-5" />
                    </button>
                </div>

                <div class="flex-1 overflow-y-auto px-6 py-6 space-y-8 no-scrollbar pb-32">
                    <!-- Status Header Gradient -->
                    <div class="brand-gradient rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                         <div class="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                         <div class="relative z-10">
                            <div class="flex items-center gap-2 mb-4 opacity-70">
                                <Receipt class="h-4 w-4" />
                                <span class="text-[10px] font-bold uppercase tracking-[0.2em]">Booking Reference #{{ selectedAppointment.id.slice(-6).toUpperCase() }}</span>
                            </div>
                            <h4 class="text-2xl font-bold mb-1">Dr. {{ selectedAppointment.doctorName.replace('Dr. ', '') }}</h4>
                            <p class="text-sm opacity-80 font-medium">{{ selectedAppointment.doctorSpecialty }} Specialist</p>
                            
                            <div class="mt-6 flex items-center gap-4">
                                <div class="bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
                                    <p class="text-[9px] text-white/60 font-bold uppercase tracking-widest">Status</p>
                                    <p class="text-xs font-bold uppercase">{{ (selectedAppointment.status === 'confirmed' && isPast(selectedAppointment.date, selectedAppointment.time)) ? 'completed' : selectedAppointment.status }}</p>
                                </div>
                                <div class="bg-white/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
                                    <p class="text-[9px] text-white/60 font-bold uppercase tracking-widest">Type</p>
                                    <p class="text-xs font-bold uppercase flex items-center gap-1.5">
                                        <component :is="selectedAppointment.consultationType === 'virtual' ? Video : Building2" class="h-3 w-3" />
                                        {{ selectedAppointment.consultationType }}
                                    </p>
                                </div>
                            </div>
                         </div>
                    </div>

                    <!-- Details Section -->
                    <div class="grid grid-cols-1 gap-4">
                        <section>
                            <h5 class="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2 px-1">
                                <Calendar class="h-3.5 w-3.5 text-primary-500" /> Booking Information
                            </h5>
                            <div class="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                                <div class="flex justify-between items-center">
                                    <span class="text-xs font-bold text-slate-400 uppercase">Patient</span>
                                    <span class="text-sm font-bold text-slate-800">{{ selectedAppointment.patientName }}</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-xs font-bold text-slate-400 uppercase">Date</span>
                                    <span class="text-sm font-bold text-slate-800">{{ new Date(selectedAppointment.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) }}</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-xs font-bold text-slate-400 uppercase">Time Slot</span>
                                    <span class="text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-lg">{{ selectedAppointment.time }}</span>
                                </div>
                                <div v-if="selectedAppointment.notes" class="pt-3 border-t border-slate-50">
                                    <span class="text-xs font-bold text-slate-400 uppercase block mb-1">Reason for visit</span>
                                    <p class="text-sm text-slate-600 font-medium italic">"{{ selectedAppointment.notes }}"</p>
                                </div>
                            </div>
                        </section>

                        <!-- Payment Section -->
                        <section>
                            <h5 class="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2 px-1">
                                <CreditCard class="h-3.5 w-3.5 text-emerald-500" /> Payment & Transaction
                            </h5>
                            <div class="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm space-y-4">
                                <div class="flex justify-between items-center">
                                    <span class="text-xs font-bold text-slate-400 uppercase">Fee Amount</span>
                                    <span class="text-sm font-bold text-slate-900">₹{{ selectedAppointment.amount?.toLocaleString('en-IN', { minimumFractionDigits: 2 }) || '1,500.00' }}</span>
                                </div>
                                <div class="flex justify-between items-center">
                                    <span class="text-xs font-bold text-slate-400 uppercase">Payment Method</span>
                                    <div class="flex items-center gap-2">
                                        <div v-if="selectedAppointment.paymentStatus === 'paid'" class="flex items-center gap-1 text-emerald-600 font-bold text-xs uppercase bg-emerald-50 px-2 py-1 rounded-md">
                                            <ShieldCheck class="h-3 w-3" /> Online Paid
                                        </div>
                                        <div v-else class="flex items-center gap-1 text-orange-600 font-bold text-xs uppercase bg-orange-50 px-2 py-1 rounded-md">
                                            <Banknote class="h-3 w-3" /> Pay at Desk
                                        </div>
                                    </div>
                                </div>
                                
                                <div v-if="getRelatedTx(selectedAppointment.id)" class="pt-4 mt-2 border-t border-dashed border-slate-200">
                                    <div class="flex justify-between items-start mb-3">
                                        <div>
                                            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Transaction ID</p>
                                            <p class="text-[11px] font-mono text-slate-600 font-bold">{{ getRelatedTx(selectedAppointment.id)?.id }}</p>
                                        </div>
                                        <div class="text-right">
                                            <p class="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">TX Status</p>
                                            <p :class="`text-[10px] font-bold uppercase ${getRelatedTx(selectedAppointment.id)?.status === 'Completed' ? 'text-emerald-500' : 'text-orange-500'}`">
                                                {{ getRelatedTx(selectedAppointment.id)?.status }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <!-- Footer Actions -->
                <div class="p-6 bg-white border-t border-slate-50 absolute bottom-0 left-0 right-0 z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.03)] flex gap-4">
                    <Button v-if="selectedAppointment.status === 'confirmed' && !isPast(selectedAppointment.date, selectedAppointment.time)" 
                        variant="danger" class="flex-1 py-4 font-bold rounded-2xl" @click="initiateCancel(selectedAppointment.id)">
                        Cancel Visit
                    </Button>
                    <Button v-if="selectedAppointment.consultationType === 'virtual' && selectedAppointment.status === 'confirmed' && !isPast(selectedAppointment.date, selectedAppointment.time)" 
                        class="flex-[1.5] py-4 font-bold bg-primary-600 rounded-2xl shadow-xl shadow-primary-600/20" @click="navigate('/video-call')">
                        Start Call
                    </Button>
                    <Button v-if="selectedAppointment.status === 'completed' || (selectedAppointment.status === 'confirmed' && isPast(selectedAppointment.date, selectedAppointment.time))" 
                        class="w-full py-4 font-bold bg-primary-600 rounded-2xl shadow-xl shadow-primary-600/20" @click="navigate('/doctors')">
                        Re-book Consultation
                    </Button>
                </div>
            </div>
        </div>

        <!-- Cancel Confirmation Modal -->
        <div v-if="cancellingId" class="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div class="bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl animate-slide-up">
                <div class="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <AlertCircle class="h-6 w-6" />
                </div>
                <h3 class="text-xl font-bold mb-2 text-center text-slate-900">Cancel Appointment?</h3>
                <p class="text-slate-500 text-sm text-center mb-6">This action cannot be undone. Please let us know the reason.</p>
                <textarea
                    v-model="cancelReason"
                    class="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-6 text-sm resize-none focus:ring-2 focus:ring-primary-100 focus:outline-none transition-all font-bold"
                    placeholder="Reason for cancellation (optional)..."
                    rows="3"
                ></textarea>
                <div class="flex gap-3">
                    <Button variant="ghost" class="flex-1 font-bold text-slate-400" @click="cancellingId = null">Go Back</Button>
                    <Button variant="danger" class="flex-1 bg-red-600 text-white shadow-lg shadow-red-600/20" @click="confirmCancel">Confirm</Button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.animate-fade-in {
    animation: fadeIn 0.3s ease-out forwards;
}

.animate-slide-up {
    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
}

.brand-gradient {
    background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
}

.no-scrollbar::-webkit-scrollbar {
    display: none;
}
</style>