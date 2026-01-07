<script setup lang="ts">
import { computed } from 'vue'
import {
  CreditCard,
  Banknote,
  ShieldCheck,
  Zap,
  ChevronRight,
  Clock
} from 'lucide-vue-next'

interface Props {
  amount: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'payNow'): void
  (e: 'payLater'): void
}>()

const formattedAmount = computed(() =>
  props.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })
)
</script>

<template>
  <div class="animate-fade-in space-y-6">
    <!-- Amount -->
    <div class="text-center mb-8">
      <p class="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">
        Total Consultation Fee
      </p>
      <h3 class="text-4xl font-bold text-slate-900">
        ₹{{ formattedAmount }}
      </h3>
    </div>

    <div class="space-y-4">
      <!-- Pay Now -->
      <button
        @click="emit('payNow')"
        class="w-full p-5 bg-primary-500 rounded-3xl text-left flex items-center justify-between group hover:bg-primary-600 transition-all shadow-xl shadow-primary-500/20 active:scale-[0.98]"
      >
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white">
            <CreditCard class="h-6 w-6" />
          </div>
          <div>
            <h4 class="text-white font-bold text-base flex items-center gap-2">
              Pay Now
              <span class="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase">
                Instant
              </span>
            </h4>
            <p class="text-primary-100 text-xs">
              UPI, Cards, Netbanking via Razorpay
            </p>
          </div>
        </div>
        <ChevronRight
          class="h-5 w-5 text-primary-200 group-hover:translate-x-1 transition-transform"
        />
      </button>

      <!-- Pay Later -->
      <button
        @click="emit('payLater')"
        class="w-full p-5 bg-white border-2 border-slate-100 rounded-3xl text-left flex items-center justify-between group hover:border-primary-200 transition-all active:scale-[0.98]"
      >
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-primary-500 transition-colors"
          >
            <Banknote class="h-6 w-6" />
          </div>
          <div>
            <h4 class="text-slate-900 font-bold text-base">
              Pay at Hospital
            </h4>
            <p class="text-slate-500 text-xs font-medium">
              Settle payment at the reception desk
            </p>
          </div>
        </div>
        <ChevronRight
          class="h-5 w-5 text-slate-200 group-hover:translate-x-1 transition-transform"
        />
      </button>
    </div>

    <!-- Security Info -->
    <div class="bg-slate-50 rounded-2xl p-4 flex items-start gap-3 border border-slate-100 mt-6">
      <ShieldCheck class="h-5 w-5 text-emerald-500 mt-0.5" />
      <div>
        <h5 class="text-[11px] font-bold text-slate-800 uppercase tracking-tight">
          Safe & Secure
        </h5>
        <p class="text-[10px] text-slate-500 leading-relaxed">
          Payments are processed through SSL-secured servers. We do not store your
          card details.
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-center gap-6 pt-4">
      <div class="flex items-center gap-1.5 opacity-50">
        <Zap class="h-3 w-3 text-slate-400" />
        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
          Fast Checkout
        </span>
      </div>
      <div class="flex items-center gap-1.5 opacity-50">
        <Clock class="h-3 w-3 text-slate-400" />
        <span class="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
          Pay in 30s
        </span>
      </div>
    </div>
  </div>
</template>
