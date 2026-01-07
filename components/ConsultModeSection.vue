<script setup>
import { useRouter } from 'vue-router'
import { Video, Building2 } from 'lucide-vue-next'
import ConsultOptionCard from './ConsultOptionCard.vue'

const router = useRouter()

const goToDoctors = (mode) => {
  router.push({
    path: '/doctors',
    state: { mode } // Vue Router 4 supports history.state
  })
}
</script>

<template>
  <div>
    <h3 class="font-bold text-slate-800 text-lg mb-3">
      Consultation Mode
    </h3>

    <div class="flex gap-3">
      <ConsultOptionCard
        title="Virtual"
        description="Video call with doctor"
        :icon="Video"
        colorClass="bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100"
        @click="goToDoctors('virtual')"
      />

      <ConsultOptionCard
        title="In-Person"
        description="Visit Hospital"
        :icon="Building2"
        colorClass="bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100"
        @click="goToDoctors('in-person')"
      />
    </div>
  </div>
</template>
