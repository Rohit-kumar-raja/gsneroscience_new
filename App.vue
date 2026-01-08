<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import BottomNav from './components/BottomNav.vue';
import ChatFAB from './components/ChatFAB.vue';
import EmergencyOverlay from './components/EmergencyOverlay.vue';

const route = useRoute();
const emergencyOpen = ref(false);

const isAuthPage = computed(() => route.path === '/auth');

const onEmergency = () => {
  emergencyOpen.value = true;
};
</script>

<template>
  <div
    class="w-full h-full sm:max-w-[400px] sm:h-[800px] bg-slate-50 sm:rounded-[3rem] shadow-2xl sm:border-[8px] sm:border-slate-800 overflow-hidden relative flex flex-col font-sans">

    <!-- Status Bar Area (Visual only) -->
    <div
      class="hidden sm:flex justify-between px-6 py-3 bg-slate-800 text-white text-[10px] font-medium rounded-t-[2.5rem] z-50">
      <span>9:41</span>
      <div class="flex gap-1.5">
        <div class="w-3 h-3 bg-white rounded-full opacity-20"></div>
        <div class="w-3 h-3 bg-white rounded-full opacity-20"></div>
        <div class="w-3 h-3 bg-white rounded-full"></div>
      </div>
    </div>

    <EmergencyOverlay :is-open="emergencyOpen" @close="emergencyOpen = false" />

    <!-- Main Content Area -->
    <div class="flex-1 overflow-y-auto no-scrollbar relative bg-slate-50 scroll-smooth">
      <router-view @emergency="onEmergency"></router-view>
    </div>

    <BottomNav v-if="!isAuthPage" />
    <ChatFAB v-if="!isAuthPage" />
  </div>
</template>

<style>
/* Global styles */
#app {
  width: 100%;
  height: 100dvh;
  display: flex;
  justify-content: center;
  box-sizing: border-box;
  padding-top: env(safe-area-inset-top);
  overflow: hidden;
}
</style>