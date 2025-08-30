<template>
    <UModal v-model:open="openLocal" :prevent-close="true">
        <div class="p-4 space-y-4">
            <h3 class="text-lg font-semibold">Confirmar aprovação em massa</h3>
            <p>
                Deseja realmente aprovar
                <strong>{{ total }}</strong> item(s) selecionado(s)?
            </p>

            <div class="flex justify-end gap-2 pt-2">
                <UButton variant="ghost" @click="onCancel">Cancelar</UButton>
                <UButton color="primary" @click="onConfirm">
                    Aprovar selecionados
                </UButton>
            </div>
        </div>
    </UModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
const props = defineProps<{
    open: boolean
    total: number
}>()

const emit = defineEmits<{
    (e: 'confirm'): void
    (e: 'cancel'): void
}>()

const openLocal = ref(props.open)

watch(
    () => props.open,
    (value) => (openLocal.value = value)
)

watch(openLocal, (value) => {
    if (!value) emit('cancel')
})

function onConfirm() {
    emit('confirm')
    openLocal.value = false
}

function onCancel() {
    emit('cancel')
    openLocal.value = false
}
</script>
