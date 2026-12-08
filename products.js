/* ===== CONFIGURAÇÃO DA LOJA — edite aqui ===== */
const SITE = {
  name: "Doce Carolla",
  whatsapp: "5561985159349",        // DDI + DDD + número, só dígitos
  instagram: "nunes417",
  location: "Loja on-line"
};

/* ===== PRODUTOS =====
   price: número (ex.: 85) ou null para "Consulte o valor".
   category: precisa existir em CATEGORIES. image: arquivo em assets/images/ */
const CATEGORIES = [
  { id: "tortas", label: "Tortas" },
  { id: "paves", label: "Pavês" }
];

const PRODUCTS = [
  { id: "torta-ferrero", category: "tortas", name: "Torta Ferrero",
    description: "Creme de chocolate ao leite, granulado e bombons dourados no topo.",
    price: null, image: "./assets/torta-ferrero.webp", alt: "Torta Ferrero em travessa oval, coberta com creme de chocolate, granulado e bombons" },
  { id: "bombom-aberto-uva", category: "tortas", name: "Bombom aberto de Uva",
    description: "Creme branco, fios de chocolate, uvas verdes e brigadeiros de granulado.",
    price: null, image: "./assets/bombom-aberto-uva.webp", alt: "Bombom aberto de uva com uvas verdes, fios de chocolate e brigadeiros" },
  { id: "delicia-abacaxi", category: "paves", name: "Delícia de Abacaxi",
    description: "Creme de baunilha com pedaços de abacaxi, coco ralado e bombons brancos.",
    price: null, image: "./assets/delicia-abacaxi.webp", alt: "Delícia de abacaxi com creme, coco ralado e bombons brancos" },
  { id: "pave-frutas-vermelhas", category: "paves", name: "Pavê de frutas vermelhas",
    description: "Camadas de creme e calda de frutas vermelhas, com morangos e cerejas.",
    price: null, image: "./assets/pave-frutas-vermelhas.webp", alt: "Pavê em camadas com morangos, cerejas e chocolate branco" }
    
];
