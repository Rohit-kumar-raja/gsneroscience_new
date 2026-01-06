<script setup lang="ts">
import { User, FileText, Calendar, Clock } from 'lucide-vue-next';
import { Doctor } from '../../types.ts';
import Button from '../Button.vue';

interface Props {
  doctor: Doctor;
  consultationType: 'virtual' | 'in-person';
  date: string;
  time: string;
  name: string;
  notes: string;
}
const props = defineProps<Props>();
const emit = defineEmits(['update:date', 'update:time', 'update:name', 'update:notes', 'submit']);
</script>

<template>
  <div class="space-y-6">
    <div class="bg-primary-50 p-4 rounded-2xl flex items-center gap-3 border border-primary-100">
        <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
            <User class="h-5 w-5 text-primary-500" />
        </div>
        <div>
            <h4 class="text-sm font-black text-primary-900 leading-none mb-1">{{ doctor.name }}</h4>
            <p class="text-[10px] font-bold text-primary-600 uppercase tracking-widest">{{ doctor.specialty }}</p>
        </div>
    </div>

    <div class="space-y-4">
        <div>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 px-1">Patient Name</label>
            <div class="relative">
                <input 
                    type="text" 
                    :value="name"
                    @input="emit('update:name', ($event.target as HTMLInputElement).value)"
                    placeholder="Enter full name"
                    class="w-full px-5 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-primary-500 font-bold transition-all" 
                />
                <User class="absolute right-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
            </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
            <div>
                <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 px-1">Date</label>
                <div class="relative">
                    <input 
                        type="date" 
                        :value="date"
                        @input="emit('update:date', ($event.target as HTMLInputElement).value)"
                        class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-primary-500 font-bold text-xs" 
                    />
                </div>
            </div>
            <div>
                <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 px-1">Preferred Time</label>
                <div class="relative">
                    <input 
                        type="text" 
                        :value="time"
                        @input="emit('update:time', ($event.target as HTMLInputElement).value)"
                        placeholder="HH:MM"
                        class="w-full px-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-primary-500 font-bold text-xs" 
                    />
                </div>
            </div>
        </div>

        <div>
            <label class="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 px-1">Chief Complaint / Notes</label>
            <div class="relative">
                <textarea 
                    :value="notes"
                    @input="emit('update:notes', ($event.target as HTMLTextAreaElement).value)"
                    placeholder="Describe your symptoms briefly..."
                    rows="3"
                    class="w-full px-5 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-primary-500 font-bold transition-all resize-none"
                ></textarea>
                <FileText class="absolute right-5 top-5 h-5 w-5 text-slate-300" />
            </div>
        </div>
    </div>

    <Button @click="emit('submit')" :disabled="!name || !date || !time" class="w-full py-5 text-base shadow-xl shadow-primary-600/20">
        Proceed to Payment
    </Button>
  </div>
</template>