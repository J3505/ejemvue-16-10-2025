<template>
    <div v-if="$props.cantidad > 0">
        <h1>{{nombre}}</h1>
        <button class="btn-primary" @click="$emit('decrementar')"> -</button>
        <h1>{{cantidad}}</h1>
        <button class="btn-outline" data-tooltip="Suma +1" @click="$emit('incrementar')">+</button>
        <h1>{{color}}</h1>
        <h1>{{marca}}</h1>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    nombre: string;
    cantidad: number;
    color: string;
    marca: string
}>()

// const emit = defineEmits<{
//     (event: 'incrementar'): void;
//     (event: 'decrementar'): void;
// }>()

const emit = defineEmits<{
    (event: 'incrementar'): void;
    (event: 'decrementar'): void;
}>()
</script>

<style lang="scss" scoped></style>