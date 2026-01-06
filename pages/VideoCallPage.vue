<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { Mic, MicOff, Video, VideoOff, PhoneOff, ShieldCheck } from 'lucide-vue-next';

const router = useRouter();
const videoRef = ref<HTMLVideoElement | null>(null);
const isMuted = ref(false);
const isVideoOff = ref(false);
const status = ref('Connecting...');
const callDuration = ref(0);
let durationTimer: any;

onMounted(async () => {
    // Simulate connection
    setTimeout(() => { status.value = 'Connected'; }, 2000);

    // Call duration timer
    durationTimer = setInterval(() => {
        if (status.value === 'Connected') {
            callDuration.value++;
        }
    }, 1000);

    // Get user media
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (videoRef.value) {
            videoRef.value.srcObject = stream;
        }
    } catch (err) {
        console.error("Error accessing media devices:", err);
        status.value = 'Camera Error';
    }
});

onUnmounted(() => {
    clearInterval(durationTimer);
    if (videoRef.value?.srcObject) {
        (videoRef.value.srcObject as MediaStream).getTracks().forEach(track => track.stop());
    }
});

const toggleMute = () => {
    isMuted.value = !isMuted.value;
    if (videoRef.value?.srcObject) {
        (videoRef.value.srcObject as MediaStream).getAudioTracks().forEach(t => t.enabled = !isMuted.value);
    }
};

const toggleVideo = () => {
    isVideoOff.value = !isVideoOff.value;
    if (videoRef.value?.srcObject) {
        (videoRef.value.srcObject as MediaStream).getVideoTracks().forEach(t => t.enabled = !isVideoOff.value);
    }
};

const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
</script>

<template>
  <div class="h-full bg-slate-900 text-white flex flex-col relative overflow-hidden">
    <!-- Header -->
    <div class="absolute top-0 left-0 right-0 p-4 z-20 bg-gradient-to-b from-black/50 flex justify-between">
        <div class="bg-black/30 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2">
            <ShieldCheck class="h-4 w-4 text-green-400" />
            <span class="text-xs font-medium">Encrypted</span>
        </div>
        <div class="text-right">
            <h3 class="font-bold">Dr. Sarah Jenning</h3>
            <p class="text-xs opacity-80">{{ status === 'Connected' ? formatTime(callDuration) : status }}</p>
        </div>
    </div>

    <!-- Main Video -->
    <div class="flex-1 bg-slate-800 flex items-center justify-center">
         <div class="w-32 h-32 rounded-full bg-slate-700 mb-6 overflow-hidden border-4 border-slate-600 shadow-2xl relative">
              <img src="https://picsum.photos/id/64/300/300" class="w-full h-full object-cover" />
         </div>
    </div>

    <!-- Self View -->
    <div class="absolute top-20 right-4 w-28 h-40 bg-black rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl z-20">
         <video 
            ref="videoRef" 
            autoPlay 
            muted 
            playsInline 
            :class="['w-full h-full object-cover transform scale-x-[-1]', isVideoOff ? 'opacity-0' : 'opacity-100']" 
         />
    </div>

    <!-- Controls -->
    <div class="bg-slate-900/80 backdrop-blur-xl p-8 pb-10 flex items-center justify-around rounded-t-[2.5rem] z-30 border-t border-white/10">
        <button @click="toggleMute" :class="['p-4 rounded-full', isMuted ? 'bg-white text-slate-900' : 'bg-slate-800 text-white']">
            <component :is="isMuted ? MicOff : Mic" class="h-6 w-6" />
        </button>
        <button @click="router.back()" class="p-5 rounded-full bg-red-500 text-white"><PhoneOff class="h-8 w-8" /></button>
        <button @click="toggleVideo" :class="['p-4 rounded-full', isVideoOff ? 'bg-white text-slate-900' : 'bg-slate-800 text-white']">
            <component :is="isVideoOff ? VideoOff : Video" class="h-6 w-6" />
        </button>
    </div>
  </div>
</template>