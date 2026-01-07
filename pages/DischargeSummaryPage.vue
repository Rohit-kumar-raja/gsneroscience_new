<script setup lang="ts">
import { ref } from 'vue';
import { 
    FileText, 
    Download, 
    Eye, 
    Calendar, 
    User, 
    Activity, 
    X,
    FileCheck
} from 'lucide-vue-next';

// Components
import MobileHeader from '../components/MobileHeader.vue';
import Button from '../components/Button.vue';

interface SummaryRecord {
    id: string;
    admissionDate: string;
    dischargeDate: string;
    doctor: string;
    department: string;
    diagnosis: string;
    reason: string;
    advice: string;
}

// State
const selectedSummary = ref<SummaryRecord | null>(null);

const summaries: SummaryRecord[] = [
    {
        id: 'DS-2023-001',
        admissionDate: 'Oct 10, 2023',
        dischargeDate: 'Oct 14, 2023',
        doctor: 'Dr. Sarah Jenning',
        department: 'Cardiology',
        diagnosis: 'Mild Hypertension with Cardiac Arrhythmia',
        reason: 'Patient complained of chest discomfort and irregular heartbeat.',
        advice: 'Continue medication as prescribed. Low sodium diet. Follow-up in 2 weeks.',
    },
    {
        id: 'DS-2023-002',
        admissionDate: 'Aug 05, 2023',
        dischargeDate: 'Aug 06, 2023',
        doctor: 'Dr. James Wilson',
        department: 'Neurology',
        diagnosis: 'Acute Migraine Cluster',
        reason: 'Severe headache unresponsive to primary medication.',
        advice: 'Avoid bright lights. Maintain sleep hygiene. MRI scan recommended if symptoms persist.',
    }
];

// Methods
const openSummary = (item: SummaryRecord) => {
    selectedSummary.value = item;
};

const closeSummary = () => {
    selectedSummary.value = null;
};
</script>

<template>
    <div class="min-h-full bg-slate-50 pb-20">
        <MobileHeader title="Discharge Summaries" show-back />
        
        <div class="p-5 space-y-4">
            <!-- Empty State -->
            <div v-if="summaries.length === 0" class="text-center py-20 opacity-40">
                <FileCheck class="h-16 w-16 mx-auto mb-4" />
                <p class="font-bold text-slate-500 uppercase tracking-widest text-xs">No Discharge Records</p>
            </div>

            <!-- List of Summaries -->
            <template v-else>
                <div 
                    v-for="item in summaries" 
                    :key="item.id" 
                    class="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md active:scale-[0.98]"
                >
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center">
                                <FileText class="h-6 w-6" />
                            </div>
                            <div>
                                <h3 class="font-bold text-slate-900 text-sm">Discharge Summary</h3>
                                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{{ item.id }}</p>
                            </div>
                        </div>
                        <div class="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase border border-emerald-100">
                            Finalized
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4 mb-5 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <div class="flex items-center gap-2">
                            <Calendar class="h-3.5 w-3.5 text-primary-500" />
                            <div>
                                <p class="text-[8px] text-slate-400 font-bold uppercase">Discharge Date</p>
                                <p class="text-[11px] font-bold text-slate-800">{{ item.dischargeDate }}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-2">
                            <User class="h-3.5 w-3.5 text-primary-500" />
                            <div>
                                <p class="text-[8px] text-slate-400 font-bold uppercase">Consultant</p>
                                <p class="text-[11px] font-bold text-slate-800">{{ item.doctor }}</p>
                            </div>
                        </div>
                    </div>

                    <div class="flex gap-2">
                        <Button 
                            @click="openSummary(item)"
                            class="flex-1 py-2.5 text-xs bg-primary-500 text-white shadow-none"
                        >
                            <Eye class="h-3.5 w-3.5" /> View Report
                        </Button>
                        <Button 
                            variant="outline"
                            class="flex-1 py-2.5 text-xs border-slate-200 text-slate-600 shadow-none"
                        >
                            <Download class="h-3.5 w-3.5" /> Download
                        </Button>
                    </div>
                </div>
            </template>
        </div>

        <!-- Document Viewer Modal -->
        <div 
            v-if="selectedSummary" 
            class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" 
            @click="closeSummary"
        >
            <div 
                class="bg-white rounded-t-[3rem] h-[90vh] flex flex-col animate-slide-up shadow-2xl overflow-hidden" 
                @click.stop
            >
                <div class="px-6 py-6 border-b border-slate-50 flex justify-between items-center bg-white sticky top-0 z-10">
                    <h3 class="font-bold text-lg text-slate-900">Medical Summary</h3>
                    <button @click="closeSummary" class="p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-colors">
                        <X class="h-5 w-5" />
                    </button>
                </div>
                
                <div class="flex-1 overflow-y-auto px-6 py-4 space-y-8 no-scrollbar pb-24">
                    <div class="brand-gradient rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
                        <div class="flex items-center gap-2 mb-4 opacity-70">
                            <Activity class="h-4 w-4" />
                            <span class="text-[10px] font-bold uppercase tracking-[0.2em]">Patient Records</span>
                        </div>
                        <h4 class="text-xl font-bold mb-1">{{ selectedSummary.diagnosis }}</h4>
                        <p class="text-sm opacity-80">{{ selectedSummary.department }} Department</p>
                    </div>

                    <div class="space-y-6">
                        <section>
                            <h5 class="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-3 border-b border-primary-100 pb-1">Hospital Stay Information</h5>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <p class="text-[10px] text-slate-400 font-bold uppercase">Admission</p>
                                    <p class="text-sm font-bold text-slate-800">{{ selectedSummary.admissionDate }}</p>
                                </div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-bold uppercase">Discharge</p>
                                    <p class="text-sm font-bold text-slate-800">{{ selectedSummary.dischargeDate }}</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h5 class="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-3 border-b border-primary-100 pb-1">Treatment History</h5>
                            <div class="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                                <p class="text-sm text-slate-700 leading-relaxed italic">"{{ selectedSummary.reason }}"</p>
                            </div>
                        </section>

                        <section>
                            <h5 class="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-3 border-b border-emerald-100 pb-1">Discharge Advice</h5>
                            <div class="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100">
                                <p class="text-sm text-emerald-800 font-medium leading-relaxed">{{ selectedSummary.advice }}</p>
                            </div>
                        </section>

                        <section class="p-4 bg-slate-900 rounded-3xl text-white">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                                    <User class="h-5 w-5 text-accent-300" />
                                </div>
                                <div>
                                    <p class="text-[10px] text-slate-400 font-bold uppercase tracking-tight">Consultant Signature</p>
                                    <p class="text-sm font-bold">{{ selectedSummary.doctor }}</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>

                <div class="p-6 bg-white border-t border-slate-50 absolute bottom-0 left-0 right-0">
                    <Button class="w-full py-4.5 bg-primary-600 shadow-xl shadow-primary-600/20 text-base font-bold rounded-2xl">
                        <Download class="h-5 w-5 mr-2" /> Download Digital Copy
                    </Button>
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

/* Maintain active state scale effect */
.active\:scale-\[0\.98\]:active {
    transform: scale(0.98);
}
</style>