import { newArrivals } from "./homeData";

export const categories = [
  "Clothing",
  "Bags",
  "Shoes",
  "Jewelry",
  "Accessories",
  "Food / Drink Store",
  "Gift Store",
  "Watch",
  "Uncategorized",
  "Other",
];

export const shopColors = ["#e8446a", "#9fc762", "#6c5fc0", "#ffffff", "#ff0000", "#ffff33"];
export const shopSizes = ["S", "M", "L", "XL", "XXL"];
export const shopTags = [
  "Popular",
  "desgin",
  "ux",
  "usability",
  "develop",
  "icon",
  "Car",
  "Service",
  "Repairs",
  "Auto Parts",
  "Oil",
  "Dealer",
  "Oil Change",
  "Body Color",
];

/* 20 products: home ke 8 products ko dohra kar ke banaye hain.
   Alag naam, price ya image chahiye to yahin badal sakti ho */
export const shopProducts = Array.from({ length: 20 }, (_, i) => {
  const base = newArrivals[i % newArrivals.length];
  const extra = Math.floor(i / newArrivals.length) * 2;
  return {
    id: 21 + i,
    name: base.name,
    price: base.price + extra,
    oldPrice: base.oldPrice ? base.oldPrice + extra : undefined,
    badge: base.badge,
    image: base.image,
    category: categories[i % categories.length],
  };
});