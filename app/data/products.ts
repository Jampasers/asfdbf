// data/products.ts
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Discord Auto Mod Bot",
    description:
      "Bot moderasi otomatis untuk server Discord Anda. Blokir spam, kata kasar, dan link mencurigakan!",
    price: 75000,
  },
  {
    id: 2,
    name: "Script Auto Post",
    description: "Auto post teks discord bot.",
    price: 75000,
  },
  {
    id: 3,
    name: "Custom Discord Bot",
    description:
      "Bot Discord kustom sesuai kebutuhan server Anda. Fitur unlimited!",
    price: 15000,
  },
  {
    id: 4,
    name: "Redfinger Redeem Code 7D",
    description: "Redeem Code Redfinger",
    price: 19500,
  },
  {
    id: 5,
    name: "Redfinger Redeem Code 30D",
    description: "Redeem Code Redfinger",
    price: 59500,
  },
  {
    id: 6,
    name: "Auto Reply Discord Bot",
    description:
      "Auto reply ketika ada yang dm, ada yang tag, dan ada yang reply pesan mu.",
    price: 15000,
  },
  {
    id: 7,
    name: "Vouch & Testimoni Discord Bot",
    description: "Bot discord untuk Vouch & Testimoni",
    price: 20000,
  },
];
