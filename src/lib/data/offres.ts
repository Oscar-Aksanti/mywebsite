// Copy (name, included list, idealIf) lives in fr.json / en.json under
// offres.items.<id> — this file only holds price and checkout link.

export type Offre = {
  id: string;
  price: number;
  currency: string;
  checkoutUrl: string;
  featured: boolean;
};

export const offres: Offre[] = [
  {
    id: "certification",
    price: 27,
    currency: "$",
    checkoutUrl: "https://vjiegixw.mychariow.shop/prd_5i0ka1/checkout",
    featured: false,
  },
  {
    id: "accompagnement",
    price: 97,
    currency: "$",
    checkoutUrl: "https://vjiegixw.mychariow.shop/prd_mdjoug/checkout",
    featured: true,
  },
  {
    id: "parcours",
    price: 297,
    currency: "$",
    checkoutUrl: "https://vjiegixw.mychariow.shop/prd_3hyo4x/checkout",
    featured: false,
  },
];
