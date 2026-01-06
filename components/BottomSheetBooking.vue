<script setup lang="ts">
import { ref, watch } from 'vue';
import { X, ChevronLeft } from 'lucide-vue-next';
import { Doctor, Appointment, Transaction } from '../types.ts';
import BookingFormStep from './booking/BookingFormStep.vue';
import BookingSuccessSummary from './booking/BookingSuccessSummary.vue';
import PaymentStep from './booking/PaymentStep.vue';
import { authService } from '../services/authService.ts';
import { paymentService } from '../services/paymentService.ts';
import { transactionService } from '../services/transactionService.ts';

interface Props {
  doctor: Doctor | null;
  initialDate?: string;
  initialTime?: string;
  consultationType?: 'virtual' | 'in-person';
}

const props = withDefaults(defineProps<Props>(), {
  initialDate: '',
  initialTime: '',
  consultationType: 'in-person'
});

const emit = defineEmits(['close', 'confirm']);

const currentUser = authService.getCurrentUser();
const date = ref(props.initialDate);
const time = ref(props.initialTime);
const name = ref(currentUser?.name || '');
const notes = ref('');
const step = ref(1); // 1: Form, 2: Payment, 3: Success
const appointment = ref<Appointment | null>(null);
const loading = ref(false);

const CONSULTATION_FEE = 1500;

watch(() => props.initialDate, (val) => date.value = val);
watch(() => props.initialTime, (val) => time.value = val);

const handleFormSubmit = () => {
  step.value = 2;
};

const handlePayNow = async () => {
  if (!currentUser || !props.doctor) return;
  loading.value = true;
  try {
      const response = await paymentService.processRazorpayPayment(
          CONSULTATION_FEE,
          currentUser,
          `Consultation with ${props.doctor.name}`
      );

      if (response) {
          completeBooking('paid', response.razorpay_payment_id);
      }
  } catch (error) {
      console.error("Payment error", error);
  } finally {
      loading.value = false;
  }
};

const handlePayLater = () => {
  completeBooking('pay_at_desk');
};

const completeBooking = (paymentStatus: 'paid' | 'pay_at_desk', paymentId?: string) => {
  if (!props.doctor) return;

  const newAppointment: Appointment = {
    id: Date.now().toString(),
    doctorId: props.doctor.id,
    doctorName: props.doctor.name,
    doctorSpecialty: props.doctor.specialty,
    date: date.value,
    time: time.value,
    patientName: name.value,
    notes: notes.value,
    status: 'confirmed',
    consultationType: props.consultationType,
    paymentStatus,
    paymentId,
    amount: CONSULTATION_FEE
  };

  const tx: Transaction = {
      id: `tx_${Date.now()}`,
      title: `Consultation - ${props.doctor.name}`,
      date: new Date().toISOString(),
      amount: -CONSULTATION_FEE,
      type: 'debit',
      status: paymentStatus === 'paid' ? 'Completed' : 'Pending',
      category: 'Appointment',
      referenceId: newAppointment.id
  };
  transactionService.create(tx);

  appointment.value = newAppointment;
  step.value = 3;
};

const handleFinalConfirm = () => {
  if (appointment.value) {
    emit('confirm', appointment.value);
  }
};
</script>

<template>
  <div v-if="props.doctor" class="fixed inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-sm animate-fade-in" @click="emit('close')">
    <div class="bg-white rounded-t-3xl p-6 w-full max-h-[95vh] overflow-y-auto animate-slide-up shadow-2xl relative" @click.stop>
      <div v-if="loading" class="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center gap-4">
          <div class="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin"></div>
          <p class="text-sm font-bold text-slate-800 uppercase tracking-widest">Processing Payment...</p>
      </div>

      <div class="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6"></div>
      
      <div class="flex justify-between items-center mb-6">
          <div class="flex items-center gap-2">
              <button v-if="step === 2" @click="step = 1" class="p-2 -ml-2 text-slate-400 hover:text-slate-600">
                  <ChevronLeft class="h-5 w-5" />
              </button>
              <h2 class="text-xl font-bold text-slate-900">
                  {{ step === 1 ? (props.consultationType === 'virtual' ? 'Book Video Call' : 'Book Appointment') : 
                   step === 2 ? 'Payment Method' : 'Confirmation' }}
              </h2>
          </div>
          <button @click="emit('close')" class="p-2 bg-slate-50 rounded-full">
              <X class="h-5 w-5 text-slate-500" />
          </button>
      </div>

      <BookingFormStep 
        v-if="step === 1"
        :doctor="props.doctor"
        :consultation-type="props.consultationType"
        :date="date"
        @update:date="date = $event"
        :time="time"
        @update:time="time = $event"
        :name="name"
        @update:name="name = $event"
        :notes="notes"
        @update:notes="notes = $event"
        @submit="handleFormSubmit"
      />

      <PaymentStep 
          v-if="step === 2"
          :amount="CONSULTATION_FEE" 
          @pay-now="handlePayNow" 
          @pay-later="handlePayLater" 
      />

      <BookingSuccessSummary 
        v-if="step === 3"
        :doctor="props.doctor"
        :date="date"
        :time="time"
        :patient-name="name"
        :consultation-type="props.consultationType"
        :payment-status="appointment?.paymentStatus"
        @confirm="handleFinalConfirm"
      />
    </div>
  </div>
</template>