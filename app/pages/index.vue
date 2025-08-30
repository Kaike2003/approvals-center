<template>
    <UContainer class="py-8">
        <ApprovalsTable />
    </UContainer>
</template>

<script setup lang="ts">
import { useHead } from '@vueuse/head'

useHead({
    title: 'Central de Aprovações',
    meta: [
        { name: 'description', content: 'Gestão e análise de solicitações para aprovação.' }
    ]
})
</script>
