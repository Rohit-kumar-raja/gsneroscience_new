<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import { MessageSquare, ChevronLeft, Send } from 'lucide-vue-next';
import { chatWithAssistant } from '../services/geminiService.ts';
import { ChatMessage } from '../types.ts';

const isOpen = ref(false);
const messages = ref<ChatMessage[]>([
  { id: '1', role: 'assistant', content: 'Hi! How can I help you today?', timestamp: Date.now() }
]);
const input = ref('');
const isTyping = ref(false);
const messagesEndRef = ref<HTMLDivElement | null>(null);

const scrollToBottom = async () => {
  await nextTick();
  messagesEndRef.value?.scrollIntoView({ behavior: "smooth" });
};

watch(messages, scrollToBottom, { deep: true });
watch(isOpen, (newVal) => { if (newVal) scrollToBottom(); });

const handleSend = async () => {
  if (!input.value.trim()) return;

  const userMsg: ChatMessage = { 
    id: Date.now().toString(), 
    role: 'user', 
    content: input.value, 
    timestamp: Date.now() 
  };
  messages.value.push(userMsg);
  const currentInput = input.value;
  input.value = '';
  isTyping.value = true;

  const history = messages.value.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
  }));

  try {
    const responseText = await chatWithAssistant(history as any, currentInput);
    isTyping.value = false;
    messages.value.push({
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseText || "I apologize, I'm having trouble thinking right now.",
      timestamp: Date.now()
    });
  } catch (err) {
    isTyping.value = false;
    messages.value.push({
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: "I'm having connectivity issues. Please try again.",
      timestamp: Date.now()
    });
  }
};
</script>

<template>
  <div>
    <button
      v-if="!isOpen"
      @click="isOpen = true"
      class="fixed bottom-20 right-4 z-30 bg-slate-900 text-white p-4 rounded-full shadow-xl transition-all active:scale-90 hover:scale-105 flex"
    >
      <MessageSquare class="h-6 w-6" />
    </button>

    <div v-if="isOpen" class="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in">
      <div class="bg-white border-b border-slate-100 p-4 flex items-center justify-between shadow-sm sticky top-0">
        <div class="flex items-center gap-3">
          <button @click="isOpen = false" class="p-1 rounded-full hover:bg-slate-100">
            <ChevronLeft class="h-6 w-6 text-slate-600" />
          </button>
          <div>
            <h3 class="font-bold text-slate-800">G.S Assistant</h3>
            <p class="text-xs text-green-600 flex items-center gap-1">
              <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
            </p>
          </div>
        </div>
      </div>
      
      <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        <div v-for="msg in messages" :key="msg.id" :class="['flex', msg.role === 'user' ? 'justify-end' : 'justify-start']">
          <div :class="['max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed',
            msg.role === 'user' 
              ? 'bg-primary-600 text-white rounded-br-none shadow-md' 
              : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-bl-none'
          ]">
            {{ msg.content }}
          </div>
        </div>
        <div v-if="isTyping" class="flex justify-start">
          <div class="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-slate-100 flex items-center gap-1">
            <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
            <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
            <div class="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
          </div>
        </div>
        <div ref="messagesEndRef"></div>
      </div>

      <form @submit.prevent="handleSend" class="p-3 bg-white border-t border-slate-100 flex gap-2 pb-safe">
        <input
          type="text"
          v-model="input"
          placeholder="Ask anything..."
          class="flex-1 px-5 py-3 bg-slate-50 border-none rounded-full focus:ring-2 focus:ring-primary-100 text-sm font-medium text-slate-800"
        />
        <button 
          type="submit"
          :disabled="!input.trim() || isTyping"
          class="p-3 bg-primary-600 text-white rounded-full hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
        >
          <Send class="h-5 w-5" />
        </button>
      </form>
    </div>
  </div>
</template>