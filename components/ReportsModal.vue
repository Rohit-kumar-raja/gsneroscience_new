<script setup lang="ts">
import { ref } from 'vue';
import { X, FileText, ChevronRight, Pill } from 'lucide-vue-next';
import Button from './Button.vue';

interface Props {
  isOpen: boolean;
}
const props = defineProps<Props>();
const emit = defineEmits(['close']);

const activeTab = ref<'reports' | 'prescriptions'>('reports');
</script>

<template>
  <div v-if="props.isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
    <div class="bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl relative animate-slide-up h-[600px] flex flex-col" @click.stop>
        <button @click="emit('close')" class="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
            <X class="h-6 w-6" />
        </button>
        <div class="text-center mb-6">
            <h3 class="text-xl font-bold text-slate-900">Medical Records</h3>
        </div>
        
        <div class="flex p-1 bg-slate-100 rounded-xl mb-6">
            <button 
                @click="activeTab = 'reports'"
                :class="['flex-1 py-2 text-sm font-bold rounded-lg transition-all', activeTab === 'reports' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700']"
            >
                Lab Reports
            </button>
            <button 
                @click="activeTab = 'prescriptions'"
                :class="['flex-1 py-2 text-sm font-bold rounded-lg transition-all', activeTab === 'prescriptions' ? 'bg-white text-primary-600 shadow-sm' : 'text-slate-500 hover:text-slate-700']"
            >
                Prescriptions
            </button>
        </div>
        
        <div class="flex-1 overflow-y-auto space-y-3">
            <template v-if="activeTab === 'reports'">
                <div v-for="report in ['Blood Test - Oct 12', 'X-Ray Report - Sep 05', 'General Checkup - Aug 20', 'MRI Scan - Jul 10']" :key="report" class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary-200 transition-colors cursor-pointer">
                    <div class="flex items-center gap-4">
                        <div class="bg-white p-2.5 rounded-xl border border-slate-200 text-orange-500">
                            <FileText class="h-5 w-5" />
                        </div>
                        <div>
                            <span class="block text-sm font-bold text-slate-800">{{ report }}</span>
                            <span class="text-xs text-slate-500">PDF • 2.4 MB</span>
                        </div>
                    </div>
                    <ChevronRight class="h-4 w-4 text-slate-400 group-hover:text-primary-500" />
                </div>
            </template>
            <template v-else>
                <div v-for="med in ['Amoxicillin - 500mg', 'Paracetamol - 650mg', 'Vitamin D3']" :key="med" class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-primary-200 transition-colors cursor-pointer">
                    <div class="flex items-center gap-4">
                        <div class="bg-white p-2.5 rounded-xl border border-slate-200 text-green-500">
                            <Pill class="h-5 w-5" />
                        </div>
                        <div>
                            <span class="block text-sm font-bold text-slate-800">{{ med }}</span>
                            <span class="text-xs text-slate-500">Prescribed by Dr. Jenning</span>
                        </div>
                    </div>
                    <ChevronRight class="h-4 w-4 text-slate-400 group-hover:text-primary-500" />
                </div>
            </template>
        </div>
        <div class="pt-4">
            <Button variant="outline" class="w-full" @click="emit('close')">Close</Button>
        </div>
    </div>
  </div>
</template>