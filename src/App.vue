<script setup lang="ts">
import Card from './components/Card.vue';
import { useCart } from './composables/useCart';

    
const { product,  incrementarlist,   decrementarlist, listProduct  } = useCart()


</script>

<template>
  <p>{{ product.nombre }}</p>


  <div class="bg-red-100">
    Hola Mundo
  </div>

  <Card v-for="product in listProduct" :nombre="product.nombre" :cantidad="product.cantidad" :color="product.color"
    :marca="product.marca" @incrementar="incrementarlist(product.id)" @decrementar="decrementarlist(product.id)" />

  <!-- <Card :nombre="product.nombre" :cantidad="product.cantidad" :color="product.color" :marca="product.marca"
    @incrementar="incrementar" @decrementar="decrementar" /> -->
  <!-- v-on:incrementar="incrementar" -->




</template>
