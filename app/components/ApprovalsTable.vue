<template>
    <div class="space-y-6">
        <div class="flex items-center gap-4">
            <h2 class="text-2xl font-semibold text-gray-800">Central de Aprovações</h2>
            <div class="flex-1" />

            <div class="flex gap-3 items-center">
                <span class="px-3 py-1 text-sm font-medium rounded-full"
                    :class="store.pendingCount ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'">
                    Pendentes: {{ store.pendingCount }}
                </span>


            </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="relative">
                <input v-model="store.search" placeholder="Buscar por nome, tipo ou ID..."
                    class="w-full rounded-xl border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pl-10" />
                <svg xmlns="http://www.w3.org/2000/svg"
                    class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none"
                    viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-4.35-4.35M11 6a5 5 0 100 10 5 5 0 000-10z" />
                </svg>
            </div>

            <select v-model="store.statusFilter"
                class="rounded-xl border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
                    {{ opt.label }}
                </option>
            </select>

            <label class="flex items-center gap-2 text-sm">
                <input type="checkbox" :checked="store.allSelectedOnFilter" @change="store.toggleSelectAllOnFilter"
                    class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                Selecionar tudo do filtro
            </label>
        </div>

        <div class="overflow-x-auto border rounded-2xl shadow-sm bg-white">
            <table class="min-w-full text-sm">
                <thead class="bg-gray-50 text-gray-600 text-left">
                    <tr>
                        <th class="p-3 w-12">
                            <input type="checkbox" :checked="store.allSelectedOnFilter"
                                @change="store.toggleSelectAllOnFilter"
                                class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        </th>
                        <th class="p-3">ID</th>
                        <th class="p-3">Nome</th>
                        <th class="p-3">Tipo</th>
                        <th class="p-3">Status</th>
                        <th class="p-3 text-right">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in store.filteredItems" :key="item.id" class="border-t hover:bg-gray-50 transition">
                        <td class="p-3">
                            <input type="checkbox" :checked="store.isSelected(item.id)"
                                @change="() => store.toggleSelect(item.id)"
                                class="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                        </td>
                        <td class="p-3">{{ item.id }}</td>
                        <td class="p-3">{{ item.name }}</td>
                        <td class="p-3">{{ item.type }}</td>
                        <td class="p-3">
                            <span class="px-2 py-1 rounded-full text-xs font-medium" :class="item.status === 'APPROVED'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-600'">
                                {{ item.status }}
                            </span>
                        </td>
                        <td class="p-3 text-right">
                            <button class="px-3 py-1 rounded-lg text-sm font-medium shadow-sm transition
                       disabled:opacity-50 disabled:cursor-not-allowed
                       " :class="item.status === 'APPROVED'
                        ? 'bg-gray-100 text-gray-500'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'" :disabled="item.status === 'APPROVED'"
                                @click="store.approveById(item.id)">
                                Aprovar
                            </button>
                        </td>
                    </tr>

                    <tr v-if="!store.filteredItems.length">
                        <td colspan="6" class="p-6 text-center text-gray-500">
                            Nenhum item encontrado com os filtros atuais.
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <BulkApproveModal :open="openBulk" :total="store.selectedIds.length" @cancel="openBulk = false"
            @confirm="onConfirmBulk" />
    </div>
</template>

<script setup lang="ts">
import { useApprovalsStore } from '../../stores/approvals'
import { ref } from 'vue'

const store = useApprovalsStore()
store.init()

const openBulk = ref(false)

const statusOptions = [
    { label: 'Todos', value: 'ALL' },
    { label: 'Pendentes', value: 'PENDING' },
    { label: 'Aprovados', value: 'APPROVED' },
]

function onConfirmBulk() {
    store.approveSelected()
    openBulk.value = false
}
</script>
