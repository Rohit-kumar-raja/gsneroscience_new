<script setup lang="ts">
import { computed } from 'vue'
import {
  CheckCircle,
  Video,
  Building2,
  Globe,
  MapPin,
  CreditCard,
  Banknote
} from 'lucide-vue-next'
import Button from '../Button.vue'
import type { Doctor } from '../../types'

interface Props {
  doctor: Doctor
  date: string
  time: string
  patientName: string
  consultationType: 'virtual' | 'in-person'
  paymentStatus?: 'paid' | 'pending' | 'pay_at_desk'
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'confirm'): void
}>()

const isVirtual = computed(() => props.consultationType === 'virtual')

const formattedDate = computed(() =>
  new Date(props.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
)

const txnId = computed(() =>
  Math.random().toString(36).substring(2, 11).toUpperCase()
)

const paymentLabel = computed(() =>
  props.paymentStatus === 'paid' ? 'Paid Online' : 'Pay at Counter'
)

const paymentClass = computed(() =>
  props.paymentStatus === 'paid'
    ? 'bg-emerald-100 text-emerald-600'
    : 'bg-orange-100 text-orange-600'
)
</script>

<template>
  <div class="flex flex-col animate-fade-in">
    <!-- Header -->
    <div class="text-center mb-8">
      <div
        :class="[
          'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ring-8 transition-all',
          isVirtual
            ? 'bg-indigo-50 text-indigo-500 ring-indigo-50/50'
            : 'bg-emerald-50 text-emerald-500 ring-emerald-50/50'
        ]"
      >
        <CheckCircle class="h-12 w-12" />
      </div>

      <h3 class="text-2xl font-bold text-slate-900">
        Appointment Set!
      </h3>
      <p class="text-slate-500 text-sm mt-1 font-medium">
        Confirmation has been sent to your email.
      </p>
    </div>

    <!-- Summary Card -->
    <div
      class="bg-slate-50 rounded-3xl p-6 space-y-5 border border-slate-100 mb-8 shadow-inner"
    >
      <!-- Doctor -->
      <div class="flex justify-between items-center border-b border-slate-200/50 pb-4">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Specialist
        </span>
        <span class="text-sm font-bold text-slate-900">
          {{ doctor.name }}
        </span>
      </div>

      <!-- Schedule -->
      <div class="flex justify-between items-center border-b border-slate-200/50 pb-4">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Schedule
        </span>
        <div class="text-right">
          <span class="text-sm font-bold text-slate-900 block">
            {{ formattedDate }}
          </span>
          <span class="text-xs font-bold text-primary-500">
            {{ time }}
          </span>
        </div>
      </div>

      <!-- Payment -->
      <div class="flex justify-between items-center border-b border-slate-200/50 pb-4">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Payment
        </span>
        <div class="text-right flex flex-col items-end">
          <div
            :class="[
              'flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tight px-2.5 py-1 rounded-full',
              paymentClass
            ]"
          >
            <component
              :is="paymentStatus === 'paid' ? CreditCard : Banknote"
              class="h-3 w-3"
            />
            {{ paymentLabel }}
          </div>

          <span
            v-if="paymentStatus === 'paid'"
            class="text-[8px] text-slate-400 mt-1 font-bold"
          >
            TXN ID: #{{ txnId }}
          </span>
        </div>
      </div>

      <!-- Consultation Type -->
      <div class="flex justify-between items-center border-b border-slate-200/50 pb-4">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">
          Type
        </span>
        <div
          :class="[
            'flex items-center gap-2 px-3 py-1.5 rounded-xl font-bold text-[11px] uppercase tracking-tighter text-white',
            isVirtual ? 'bg-indigo-600' : 'bg-emerald-600'
          ]"
        >
          <component :is="isVirtual ? Video : Building2" class="h-3 w-3" />
          {{ isVirtual ? 'Virtual Call' : 'In-Person Visit' }}
        </div>
      </div>
    </div>

    <!-- Instructions -->
    <div
      :class="[
        'mb-8 p-5 rounded-[2rem] border shadow-sm',
        isVirtual
          ? 'bg-indigo-50/50 border-indigo-100'
          : 'bg-emerald-50/50 border-emerald-100'
      ]"
    >
      <h4
        :class="[
          'text-xs font-bold uppercase tracking-widest mb-3 flex items-center gap-2',
          isVirtual ? 'text-indigo-600' : 'text-emerald-600'
        ]"
      >
        <component :is="isVirtual ? Globe : MapPin" class="h-4 w-4" />
        Next Steps
      </h4>

      <div class="text-sm text-slate-600 leading-relaxed font-medium">
        <template v-if="isVirtual">
          Ensure you have a stable internet connection. A secure link will be
          enabled in <b>My Appointments</b> 15 minutes before the start time.
        </template>
        <template v-else>
          Please arrive at the G.S Neuroscience Main Wing reception 15 minutes
          early. Carry your digital ID available in your profile.
        </template>

        <p
          v-if="paymentStatus !== 'paid'"
          class="mt-2 text-orange-600 font-bold"
        >
          Please settle the balance of ₹1,500 at the billing desk upon arrival.
        </p>
      </div>
    </div>

    <!-- CTA -->
    <Button
      class="w-full py-4 text-base font-bold shadow-2xl shadow-primary-500/30 rounded-2xl"
      @click="emit('confirm')"
    >
      Return to Dashboard
    </Button>
  </div>
</template>
