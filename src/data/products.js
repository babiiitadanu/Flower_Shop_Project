import { newArrivals } from "./homeData";
import { shopProducts } from "./shopData";

const base = "https://tunatheme.com/tf/html/fiama-preview/fiama/img/product";
const img = (n) => `${base}/${n}.png`;

const description =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dignissimos repellendus repudiandae incidunt quidem pariatur expedita, quo quis modi tempore non.";

/* Har product ka alag page: /product/1, /product/2 ... */
export const products = {
  1: {
    id: 1,
    name: "Pink Flower Tree Red",
    price: 49,
    oldPrice: 65,
    reviews: 95,
    description,
    images: [img(1), img(2), img(3), img(4)],
  },
  2: {
    id: 2,
    name: "Shock Mount Insulator",
    price: 89,
    oldPrice: 99,
    reviews: 42,
    description,
    images: [img(2), img(1), img(3), img(4)],
  },
  3: {
    id: 3,
    name: "Tail Light Lens",
    price: 149,
    oldPrice: 165,
    reviews: 18,
    description,
    images: [img(4), img(1), img(2), img(3)],
  },
  4: {
    id: 4,
    name: "Pink Flower Tree",
    price: 68,
    oldPrice: 80,
    reviews: 27,
    description,
    images: [img(4), img(3), img(2), img(1)],
  },
};

/* Home ke aur Shop page ke products ke liye bhi details page */
[...newArrivals, ...shopProducts].forEach((item) => {
  products[item.id] = {
    id: item.id,
    name: item.name,
    price: item.price,
    oldPrice: item.oldPrice || item.price + 10,
    reviews: 20,
    description,
    images: [item.image, img(1), img(2), img(3)],
  };
});

export const colors = ["#e8446a", "#9fc762", "#6c5fc0", "#ffffff", "#ff0000", "#ffff33"];
export const sizes = ["S", "M", "L", "XL", "XXL"];