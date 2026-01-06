<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { 
    Calendar, 
    Clock, 
    History, 
    Video, 
    AlertCircle, 
    CheckCircle, 
    Receipt, 
    X, 
    Building2,
    ShieldCheck,
    Banknote,
    CreditCard
} from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import Card from '../components/Card.vue';
import Button from '../components/Button.vue';
import { Appointment, Transaction } from '../types.ts';
import { appointmentService } from '../services/appointmentService.ts';
import { transactionService } from '../services/transactionService.ts';

const router = useRouter();
const appointments = ref<Appointment[]>([]);
const transactions = ref<Transaction[]>([]);
const loading = ref(true);

const cancellingId = ref<string | null>(null);
const cancelReason = ref('');
const selectedAppointment = ref<Appointment | null>(null);

const loadData = () => {
    loading.value = true;
    appointments.value = appointmentService.getAll();
    transactions.value = transactionService.getAll();
    loading.value = false;
};

onMounted(loadData);

const initiateCancel = (id: string, e: Event) => {
    e.stopPropagation();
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
        selectedAppointment.value = null;
    }
    loading.value = false;
};

const isPastDate = (dateStr: string, timeStr: string) => {
    const now = new Date();
    const apptDate = new Date(`${dateStr}T${timeStr}`);
    return apptDate < now;
};

const upcomingList = computed(() => 
    appointments.value.filter(a => 
        !isPastDate(a.date, a.time) && a.status === 'confirmed'
    ).sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())
);

const pastList = computed(() => 
    appointments.value.filter(a => 
        isPastDate(a.date, a.time) || a.status === 'completed' || a.status === 'cancelled'
    ).sort((a, b) => new Date(`${b.date}T${b.time}`).getTime() - new Date(`${a.date}T${a.time}`).getTime())
);

const getStatusColor = (status: string, isPastItem: boolean) => {
    if (status === 'cancelled') return 'bg-red-50 text-red-600 border-red-100';
    if (status === 'completed' || (status === 'confirmed' && isPastItem)) return 'bg-blue-50 text-blue-600 border-blue-100';
    return 'bg-emerald-50 text-emerald-600 border-emerald-100'; 
};
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="My Appointments" show-back />
    
    <div class="p-4 space-y-8 animate-fade-in">
        <div v-if="loading" class="flex flex-col items-center justify-center py-20 gap-4">
            <div class="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            <p class="text-sm font-bold text-slate-400 animate-pulse uppercase tracking-widest">Loading Records...</p>
        </div>

        <template v-else>
            <section>
                <div class="flex justify-between items-center mb-4 px-1">
                    <h2 class="text-xs font-bold text-primary-500 uppercase tracking-widest flex items-center gap-2">
                        <div class="w-1 h-4 bg-primary-500 rounded-full"></div>
                        Upcoming
                    </h2>
                    <span class="text-[10px] font-bold bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full border border-primary-100">
                        {{ upcomingList.length }}
                    </span>
                </div>
                
                <div v-if="upcomingList.length === 0" class="bg-white/50 border border-dashed border-slate-200 rounded-3xl p-8 text-center">
                    <Calendar class="h-10 w-10 text-slate-200 mx-auto mb-3" />
                    <p class="text-sm font-bold text-slate-400">No upcoming visits</p>
                    <button @click="router.push('/doctors')" class="text-primary-500 text-xs font-bold mt-2 hover:underline">Find a Specialist</button>
                </div>
                <Card v-for="appt in upcomingList" :key="appt.id" class="p-4 mb-4 relative" @click="selectedAppointment = appt">
                    <div class="flex justify-between items-start mb-3">
                        <div class="flex gap-3">
                            <div class="w-10 h-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center font-bold">
                                {{ appt.doctorName.charAt(0) }}
                            </div>
                            <div>
                                <h3 class="font-bold text-slate-900 text-sm flex items-center gap-1">
                                    {{ appt.doctorName }}
                                    <Video v-if="appt.consultationType === 'virtual'" class="h-3 w-3 text-accent-500" />
                                </h3>
                                <p class="text-[10px] text-slate-500 font-bold uppercase">{{ appt.doctorSpecialty }}</p>
                            </div>
                        </div>
                        <div :class="['px-2 py-0.5 rounded text-[9px] font-bold uppercase border', getStatusColor(appt.status, false)]">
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
                        <Button v-if="appt.consultationType === 'virtual'" @click.stop="router.push('/video-call')" class="flex-[2] py-2 text-xs bg-primary-500">Join Video Call</Button>
                        <Button variant="outline" class="flex-1 py-2 text-xs border-slate-200 text-slate-600">Details</Button>
                    </div>
                </Card>
            </section>

            <section>
                <div class="flex justify-between items-center mb-4 px-1">
                    <h2 class="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <div class="w-1 h-4 bg-slate-300 rounded-full"></div>
                        History
                    </h2>
                </div>
                <Card v-for="appt in pastList" :key="appt.id" class="p-4 mb-4 relative opacity-80" @click="selectedAppointment = appt">
                     <div class="flex justify-between items-start mb-3">
                        <div class="flex gap-3">
                            <div class="w-10 h-10 rounded-lg bg-slate-100 text-slate-400 flex items-center justify-center font-bold">
                                {{ appt.doctorName.charAt(0) }}
                            </div>
                            <div>
                                <h3 class="font-bold text-slate-900 text-sm">{{ appt.doctorName }}</h3>
                                <p class="text-[10px] text-slate-500 font-bold uppercase">{{ appt.doctorSpecialty }}</p>
                            </div>
                        </div>
                        <div :class="['px-2 py-0.5 rounded text-[9px] font-bold uppercase border', getStatusColor(appt.status, true)]">
                            {{ isPastDate(appt.date, appt.time) && appt.status === 'confirmed' ? 'completed' : appt.status }}
                        </div>
                    </div>
                    <Button variant="outline" @click.stop="router.push('/doctors')" class="w-full py-2 text-xs border-primary-500 text-primary-500">Book Again</Button>
                </Card>
            </section>
        </template>
    </div>

    <!-- Details Sheet -->
    <div v-if="selectedAppointment" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="selectedAppointment = null">
        <div class="bg-white rounded-t-[3rem] max-h-[92vh] flex flex-col animate-slide-up shadow-2xl overflow-hidden" @click.stop>
            <div class="px-6 py-6 border-b border-slate-50 flex justify-between items-center">
                <h3 class="font-bold text-lg text-slate-900 uppercase tracking-tight">Details</h3>
                <button @click="selectedAppointment = null" class="p-2 bg-slate-100 rounded-full"><X class="h-5 w-5" /></button>
            </div>
            <div class="flex-1 overflow-y-auto px-6 py-6 space-y-8 no-scrollbar pb-32">
                <div class="brand-gradient rounded-3xl p-6 text-white shadow-lg">
                    <h4 class="text-2xl font-bold mb-1">{{ selectedAppointment.doctorName }}</h4>
                    <p class="text-sm opacity-80">{{ selectedAppointment.doctorSpecialty }}</p>
                </div>
                <section>
                    <h5 class="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-3">Booking Information</h5>
                    <div class="bg-white rounded-3xl p-5 border border-slate-100 space-y-4">
                        <div class="flex justify-between items-center"><span class="text-xs text-slate-400">Patient</span><span class="text-sm font-bold">{{ selectedAppointment.patientName }}</span></div>
                        <div class="flex justify-between items-center"><span class="text-xs text-slate-400">Schedule</span><span class="text-sm font-bold">{{ selectedAppointment.date }} @ {{ selectedAppointment.time }}</span></div>
                    </div>
                </section>
            </div>
            <div v-if="selectedAppointment.status === 'confirmed' && !isPastDate(selectedAppointment.date, selectedAppointment.time)" class="p-6 bg-white border-t flex gap-4">
                <Button variant="danger" class="flex-1" @click="initiateCancel(selectedAppointment.id, $event)">Cancel Visit</Button>
            </div>
        </div>
    </div>

    <!-- Cancellation Confirm Modal -->
    <div v-if="cancellingId" class="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
        <div class="bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl animate-slide-up">
            <AlertCircle class="h-10 w-10 text-red-500 mx-auto mb-4" />
            <h3 class="text-xl font-bold mb-2 text-center text-slate-900">Cancel Appointment?</h3>
            <p class="text-slate-500 text-sm text-center mb-6">This action cannot be undone.</p>
            <textarea v-model="cancelReason" class="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl mb-6 text-sm resize-none focus:ring-0 font-bold" placeholder="Reason (optional)..." rows="3"></textarea>
            <div class="flex gap-3">
                <Button variant="ghost" class="flex-1 font-bold text-slate-400" @click="cancellingId = null">Go Back</Button>
                <Button variant="danger" class="flex-1 bg-red-600 text-white" @click="confirmCancel">Confirm</Button>
            </div>
        </div>
    </div>
  </div>
</template>