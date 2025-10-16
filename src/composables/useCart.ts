import { ref } from "vue";

export const useCart = () => {
  const listProduct = ref([
    {
      id: 1,
      nombre: "Comnputadora",
      cantidad: 25,
      color: "Azul",
      marca: "DEll",
    },
    {
      id: 2,
      nombre: "Comnputadora",
      cantidad: 25,
      color: "Azul",
      marca: "DEll",
    },

    {
      id: 3,
      nombre: "Comnputadora",
      cantidad: 5,
      color: "Azul",
      marca: "DEll",
    },

    {
      id: 4,
      nombre: "Comnputadora",
      cantidad: 25,
      color: "Azul",
      marca: "DEll",
    },
  ]);

  const product = ref({
    nombre: "Comnputadora",
    cantidad: 25,
    color: "Azul",
    marca: "DEll",
  });

  function incrementarlist(id: number) {
    // product.value.cantidad++
    const listPro = listProduct.value.find((p) => p.id === id);
    if (!listPro) return;
    listPro.cantidad++;
  }

  function decrementarlist(id: number) {
    // product.value.cantidad++
    const listPro = listProduct.value.find((p) => p.id === id);
    if (!listPro) return;
    listPro.cantidad--;
  }

  // function incrementar() {
  //   product.value.cantidad++
  // }

  // function decrementar() {
  //   product.value.cantidad--
  // }

  return {
    product,
    incrementarlist,
    decrementarlist,
    listProduct

  };
};
