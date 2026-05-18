export interface Service {
  id: string;
  name: string;
  priceLabel: string;
  image: string;
  description: string;
}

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
      "https://images.unsplash.com/photo-1583241800698-e8ab01830a07?auto=format&fit=crop&w=900&q=80",
    description:
      "Extensiones y lifting de pestañas para una mirada intensa y natural.",
  },
  {
    id: "microblading",
    name: "Microblading",
    priceLabel: "5,500 CUP",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    description:
      "Cejas pelo a pelo con técnica semipermanente de máxima precisión.",
  },
  {
    id: "powder-brows",
    name: "Powder Brows",
    priceLabel: "6,500 CUP",
    image:
      "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&w=900&q=80",
    description:
      "Efecto sombreado suave y elegante, ideal para un acabado tipo maquillaje.",
  },
  {
    id: "delineado-permanente",
    name: "Delineado Permanente",
    priceLabel: "5,000 CUP",
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&q=80",
    description:
      "Mirada definida y duradera con un trazo fino, simétrico y natural.",
  },
  {
    id: "micropigmentacion-labios",
    name: "Micropigmentación de Labios",
    priceLabel: "7,800 CUP",
    image:
      "https://images.unsplash.com/photo-1588006173527-6d78bc0bbb1c?auto=format&fit=crop&w=900&q=80",
    description:
      "Color natural, hidratación visual y volumen sutil para unos labios perfectos.",
  },
  {
    id: "podologia",
    name: "Podología",
    priceLabel: "2,800 CUP",
    image:
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=900&q=80",
    description:
      "Cuidado integral de los pies con técnicas profesionales e higiene premium.",
  },
];
