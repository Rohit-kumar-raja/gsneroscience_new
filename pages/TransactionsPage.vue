<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { ArrowUpRight, ArrowDownLeft, Filter, Receipt, Search } from 'lucide-vue-next';
import MobileHeader from '../components/MobileHeader.vue';
import { transactionService } from '../services/transactionService.ts';
import { Transaction } from '../types.ts';

const transactions = ref<Transaction[]>([]);
const totalSpent = ref(0);
const searchTerm = ref('');

onMounted(() => {
    transactions.value = transactionService.getAll();
    totalSpent.value = transactionService.getMonthlyTotal('debit');
});

const filteredTransactions = computed(() => transactions.value.filter(tx => 
    tx.title.toLowerCase().includes(searchTerm.value.toLowerCase())
));
</script>

<template>
  <div class="min-h-full bg-slate-50 pb-20">
    <MobileHeader title="Transactions" show-back />
    
    <div class="p-4">
        <div class="bg-slate-900 rounded-2xl p-6 text-white shadow-xl mb-6 relative overflow-hidden animate-fade-in">
            <div class="relative z-10">
                <p class="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">Total Spent</p>
                <h2 class="text-3xl font-bold mb-4">₹{{ totalSpent.toLocaleString('en-IN', { minimumFractionDigits: 2 }) }}</h2>
                <div class="flex gap-4">
                    <div class="bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                        <p class="text-[10px] text-slate-300">Volume</p>
                        <p class="font-bold text-sm">{{ transactions.length }} Txns</p>
                    </div>
                </div>
            </div>
            <Receipt class="absolute bottom-4 right-4 text-slate-800 h-24 w-24 opacity-20" />
        </div>

        <div class="flex gap-2 mb-6">
            <div class="relative flex-1">
                <input 
                    type="text" 
                    placeholder="Search transactions..."
                    v-model="searchTerm"
                    class="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-primary-500 shadow-sm text-sm"
                />
                <Search class="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            </div>
        </div>

        <div class="space-y-3">
            <div v-for="tx in filteredTransactions" :key="tx.id" class="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm animate-fade-in">
                <div class="flex items-center gap-3">
                    <div :class="['p-3 rounded-full', tx.type === 'credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600']">
                        <component :is="tx.type === 'credit' ? ArrowDownLeft : ArrowUpRight" class="h-5 w-5" />
                    </div>
                    <div>
                        <h4 class="font-bold text-slate-900 text-sm">{{ tx.title }}</h4>
                        <p class="text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                            {{ new Date(tx.date).toLocaleDateString() }} • {{ tx.status }}
                        </p>
                    </div>
                </div>
                <div class="text-right">
                    <span :class="['font-bold text-sm', tx.type === 'credit' ? 'text-green-600' : 'text-slate-900']">
                        {{ tx.type === 'credit' ? '+' : '-' }}₹{{ Math.abs(tx.amount).toLocaleString('en-IN') }}
                    </span>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>