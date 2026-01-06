<script setup lang="ts">
import { ref } from 'vue';
import { FileText, Download, Eye, Calendar, User, Activity, X } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import Button from '../components/Button.vue';

const selectedSummary = ref<any>(null);

const summaries = [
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
        advice: 'Avoid bright lights. Maintain sleep hygiene. MRI scan recommended.',
    }
];
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Discharge Summaries" show-back />
    
    <div class="p-5 space-y-4">
        <div v-for="item in summaries" :key="item.id" class="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md active:scale-[0.98]">
            <div class="flex justify-between items-start mb-4">
                <div class="flex items-center gap-3">
                    <div class="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center">
                        <FileText class="h-6 w-6" />
                    </div>
                    <div>
                        <h3 class="font-bold text-slate-900 text-sm">Summary Record</h3>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{{ item.id }}</p>
                    </div>
                </div>
            </div>

            <div class="flex gap-2">
                <Button @click="selectedSummary = item" class="flex-1 py-2.5 text-xs bg-primary-500 text-white">
                    <Eye class="h-3.5 w-3.5" /> View
                </Button>
                <Button variant="outline" class="flex-1 py-2.5 text-xs border-slate-200 text-slate-600">
                    <Download class="h-3.5 w-3.5" /> Download
                </Button>
            </div>
        </div>
    </div>

    <!-- Details Overlay -->
    <div v-if="selectedSummary" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="selectedSummary = null">
        <div class="bg-white rounded-t-[3rem] h-[90vh] flex flex-col animate-slide-up shadow-2xl overflow-hidden" @click.stop>
            <div class="px-6 py-6 border-b border-slate-50 flex justify-between items-center sticky top-0 bg-white z-10">
                <h3 class="font-bold text-lg text-slate-900">Medical Summary</h3>
                <button @click="selectedSummary = null" class="p-2 bg-slate-100 rounded-full"><X class="h-5 w-5" /></button>
            </div>
            
            <div class="flex-1 overflow-y-auto px-6 py-4 space-y-8 no-scrollbar pb-24">
                <div class="brand-gradient rounded-3xl p-6 text-white">
                    <h4 class="text-xl font-bold mb-1">{{ selectedSummary.diagnosis }}</h4>
                    <p class="text-sm opacity-80">{{ selectedSummary.department }} Department</p>
                </div>

                <div class="space-y-6">
                    <section>
                        <h5 class="text-[10px] font-black text-primary-600 uppercase tracking-widest mb-3 border-b border-primary-100 pb-1">Hospital Stay</h5>
                        <div class="grid grid-cols-2 gap-4">
                            <div><p class="text-[10px] text-slate-400 font-bold">Admission</p><p class="text-sm font-bold">{{ selectedSummary.admissionDate }}</p></div>
                            <div><p class="text-[10px] text-slate-400 font-bold">Discharge</p><p class="text-sm font-bold">{{ selectedSummary.dischargeDate }}</p></div>
                        </div>
                    </section>
                    <section>
                        <h5 class="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-3 border-b border-emerald-100 pb-1">Discharge Advice</h5>
                        <p class="text-sm text-slate-700 leading-relaxed">{{ selectedSummary.advice }}</p>
                    </section>
                </div>
            </div>

            <div class="p-6 bg-white border-t absolute bottom-0 left-0 right-0">
                <Button class="w-full py-4.5 bg-primary-600 font-bold rounded-2xl"><Download class="h-5 w-5" /> Download PDF</Button>
            </div>
        </div>
    </div>
  </div>
</template>