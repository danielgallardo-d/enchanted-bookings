export interface Service {
  id: string;
  name: string;
  priceLabel: string;
  image: string;
  description: string;
}

// Imágenes seleccionadas con estética beauty studio premium, tonos rosados,
// iluminación suave y close-ups profesionales.
export const SERVICES: Service[] = [
  {
    id: "faciales",
    name: "Faciales",
    priceLabel: "3,500 CUP",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    description:
      "Limpieza profunda, exfoliación e hidratación para una piel radiante y renovada.",
  },
  {
    id: "pestanas",
    name: "Pestañas",
    priceLabel: "2,200 CUP",
    image:
      "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=900&q=80",
    description:
      "Extensiones y lifting de pestañas para una mirada intensa y natural.",
  },
  {
    id: "microblading",
    name: "Microblading",
    priceLabel: "5,500 CUP",
    image:
      "https://images.unsplash.com/photo-1620331317520-46c46cb8a0d2?auto=format&fit=crop&w=900&q=80",
    description:
      "Cejas pelo a pelo con técnica semipermanente de máxima precisión.",
  },
  {
    id: "powder-brows",
    name: "Powder Brows",
    priceLabel: "6,500 CUP",
    image:
      "https://images.unsplash.com/photo-1599751449128-eb7249c3d6b1?auto=format&fit=crop&w=900&q=80",
    description:
      "Efecto sombreado suave y elegante, ideal para un acabado tipo maquillaje.",
  },
  {
    id: "delineado-permanente",
    name: "Delineado Permanente",
    priceLabel: "5,000 CUP",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    description:
      "Mirada definida y duradera con un trazo fino, simétrico y natural.",
  },
  {
    id: "micropigmentacion-labios",
    name: "Micropigmentación de Labios",
    priceLabel: "7,800 CUP",
    image:
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=900&q=80",
    description:
      "Color natural, hidratación visual y volumen sutil para unos labios perfectos.",
  },
  {
    id: "podologia",
    name: "Podología",
    priceLabel: "2,800 CUP",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80",
    description:
      "Cuidado integral de los pies en un ambiente tipo spa, limpio y relajante.",
  },
  {
    id: "tatuajes-pequenos",
    name: "Tatuajes Pequeños",
    priceLabel: "3,200 CUP",
    image:
      "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=900&q=80",
    description:
      "Tatuajes minimalistas y delicados con diseños personalizados.",
  },
];
