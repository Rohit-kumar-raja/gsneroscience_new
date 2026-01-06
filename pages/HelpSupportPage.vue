<script setup lang="ts">
import { ref } from 'vue';
import { HelpCircle, Phone, Mail, MessageSquare, ChevronDown, ExternalLink } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';

const faqs = ref([
  { q: 'How to reschedule an appointment?', a: 'You can reschedule any confirmed appointment by going to the "Appts" tab and clicking on the specific appointment details.', open: false },
  { q: 'When will I get my lab reports?', a: 'Most lab reports are available within 24-48 hours. You will receive a notification as soon as they are uploaded.', open: false },
  { q: 'Is video consultation covered by insurance?', a: 'Coverage depends on your specific policy. Please check the Insurance tab or contact your provider.', open: false }
]);
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Help & Support" show-back />
    
    <div class="p-5 space-y-6">
      <div class="text-center py-4">
        <div class="w-16 h-16 bg-primary-100 rounded-3xl flex items-center justify-center mx-auto mb-4 text-primary-600">
          <HelpCircle class="h-10 w-10" />
        </div>
        <h2 class="text-xl font-bold text-slate-900">How can we help?</h2>
        <p class="text-sm text-slate-500">We're here to assist you 24/7</p>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <button class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
            <Phone class="h-6 w-6" />
          </div>
          <span class="text-xs font-bold text-slate-700">Call Us</span>
        </button>
        <button class="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center gap-3 active:scale-95 transition-transform">
          <div class="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center">
            <Mail class="h-6 w-6" />
          </div>
          <span class="text-xs font-bold text-slate-700">Email Help</span>
        </button>
      </div>

      <div class="space-y-3">
        <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Frequent Questions</h3>
        <div v-for="(faq, i) in faqs" :key="i" class="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <button @click="faq.open = !faq.open" class="w-full flex items-center justify-between p-5 text-left active:bg-slate-50">
            <span class="text-sm font-bold text-slate-800">{{ faq.q }}</span>
            <ChevronDown :class="['h-4 w-4 text-slate-400 transition-transform', faq.open ? 'rotate-180' : '']" />
          </button>
          <div v-if="faq.open" class="px-5 pb-5 animate-fade-in">
            <p class="text-xs text-slate-500 leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>

      <div class="bg-primary-50 rounded-3xl p-6 border border-primary-100">
        <div class="flex items-start gap-4 mb-4">
          <MessageSquare class="h-6 w-6 text-primary-600 mt-1" />
          <div>
            <h4 class="text-sm font-bold text-primary-900">Live Assistant</h4>
            <p class="text-xs text-primary-700/70">Chat with our AI for quick navigation help.</p>
          </div>
        </div>
        <button class="w-full bg-primary-600 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
          Start Chatting <ExternalLink class="h-4 w-4" />
        </button>
      </div>
    </div>
  </div>
</template>