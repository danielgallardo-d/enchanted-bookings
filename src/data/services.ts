import { Service } from "@/context/CartContext";

export const SERVICES: Service[] = [
  {
    id: "manicura",
    name: "Manicura Profesional",
    price: 1200,
    priceLabel: "1,200 CUP",
    oldPrice: "1,500 CUP",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
    description: "Cuidado completo de uñas, esmaltado y acabado profesional.",
  },
  {
    id: "cejas-arreglo",
    name: "Arreglo de Cejas (Hilo / Cera / Tinte)",
    price: 500,
    priceLabel: "500 CUP",
    image:
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=800&q=80",
    description: "Diseño y depilación con hilo, cera o tinte profesional.",
  },
  {
    id: "microblading",
    name: "Microblading + Perfilado de Cejas",
    price: 2800,
    priceLabel: "2,800 CUP",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    description: "Cejas perfectas pelo a pelo con técnica semipermanente.",
  },
  {
    id: "lip-blush",
    name: "Tatuaje de Labios (Lip Blush)",
    price: 7800,
    priceLabel: "7,800 CUP",
    image:
      "https://images.unsplash.com/photo-1588006173527-6d78bc0bbb1c?auto=format&fit=crop&w=800&q=80",
    description: "Color natural y duradero para unos labios radiantes.",
  },
  {
    id: "facial",
    name: "Exfoliación + Limpieza Facial",
    price: 3500,
    priceLabel: "3,500 CUP",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
    description: "Limpieza profunda, exfoliación e hidratación premium.",
  },
  {
    id: "mini-tattoo",
    name: "Mini Tatuajes Personalizados",
    price: 4500,
    priceLabel: "Desde 4,500 CUP",
    image:
      "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=800&q=80",
    description: "Diseños únicos de 3 a 5 cm hechos a tu medida.",
  },
];
