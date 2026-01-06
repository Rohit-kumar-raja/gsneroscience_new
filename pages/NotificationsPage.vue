<script setup lang="ts">
import { Bell, Calendar, AlertCircle, CheckCircle } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import { NOTIFICATIONS } from '../constants.ts';
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Notifications" show-back />
    
    <div class="p-4 space-y-3">
        <div v-if="NOTIFICATIONS.length === 0" class="text-center py-12 text-slate-400">
            <Bell class="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p>No notifications yet</p>
        </div>
        <div v-else v-for="notif in NOTIFICATIONS" :key="notif.id" :class="['p-4 rounded-2xl border shadow-sm relative overflow-hidden', notif.read ? 'bg-white border-slate-100' : 'bg-primary-50 border-primary-100']">
             <div v-if="!notif.read" class="absolute top-4 right-4 w-2 h-2 bg-primary-500 rounded-full"></div>
             <div class="flex gap-3">
                 <div :class="['p-2.5 rounded-full h-fit', notif.type === 'appointment' ? 'bg-blue-100 text-blue-600' : notif.type === 'alert' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600']">
                     <component :is="notif.type === 'appointment' ? Calendar : notif.type === 'alert' ? AlertCircle : CheckCircle" class="h-5 w-5" />
                 </div>
                 <div>
                     <h4 :class="['text-sm font-bold', notif.read ? 'text-slate-800' : 'text-slate-900']">{{ notif.title }}</h4>
                     <p class="text-xs text-slate-500 mt-1 leading-relaxed">{{ notif.message }}</p>
                     <p class="text-[10px] text-slate-400 mt-2 font-medium">{{ notif.time }}</p>
                 </div>
             </div>
        </div>
    </div>
  </div>
</template>