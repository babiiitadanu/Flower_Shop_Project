/* Saari images ke links yahin hain. Koi image na dikhe to
   Fiama site se "Copy image address" karke yahan paste kar do */
const t = "https://tunatheme.com/tf/html/fiama-preview/fiama/img";
const p = `${t}/product`;

/* Hero ki 2 photos (public/images folder ke andar) */
const heroImage1 = "/images/tulip-hero.webp";
const heroImage2 = "/images/pink-hero.webp";

export const slides = [
  {
    id: 1,
    title: "Fresh Flower",
    subtitle: "Natural & Beautiful Flower Here",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    image: heroImage1,
  },
  {
    id: 2,
    title: "Beautiful Bouquets",
    subtitle: "Fresh Flowers For Every Occasion",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    image: heroImage2,
  },
];

export const offerBanners = [
  { id: 1, image: `${t}/banner/1.jpg` },
  { id: 2, image: `${t}/banner/2.jpg` },
  { id: 3, image: `${t}/banner/3.jpg` },
];

/* Last ke 2 banners (Tulip aur Bellflower), public/images ke andar */
export const promoBanners = [
  { id: 1, image: "/images/tulipImg.jpg" },
  { id: 2, image: "/images/bellflowerImg.jpg" },
];

/* badge: "HOT" pink dikhta hai, baaki (jaise 10%) hare rang mein */
export const newArrivals = [
  { id: 11, name: "Pink Flower Tree", price: 18, oldPrice: 21, badge: "10%", image: `${p}/1.png` },
  { id: 12, name: "Premium Joyful", price: 18, badge: "HOT", image: `${p}/2.png` },
  { id: 13, name: "The White Rose", price: 16, oldPrice: 19, badge: "12%", image: `${p}/3.png` },
  { id: 14, name: "Red Rose Bouquet", price: 20, badge: "HOT", image: `${p}/4.png` },
  { id: 15, name: "Heart's Desire", price: 15, badge: "HOT", image: `${p}/5.png` },
  { id: 16, name: "Assorted Roses", price: 17, badge: "15%", countdown: true, image: `${p}/6.png` },
  { id: 17, name: "Roses Surprise", price: 12, badge: "HOT", image: `${p}/7.png` },
  { id: 18, name: "Tropical Peace Lily", price: 14, oldPrice: 25, badge: "12%", image: `${p}/8.png` },
];

/* ---------- Top products (new arrivals wale hi products) ---------- */
export const topProducts = newArrivals;

/* ---------- Deal of the day banner ----------
   Photo: public/images/deal-banner.jpg
   (flowers right side mein, left side saaf/khaali ho to text achha dikhega) */
export const dealBanner = { image: "/images/deal-banner.jpg" };

/* ---------- Latest news ----------
   Photos: public/images/news-1.jpg, news-2.jpg, news-3.jpg
   Extension (.jpg ya .png ya .webp) apni asli file ke hisaab se badlo */
const newsTitle = "Lorem ipsum dolor sit amet con adipisicing elit sed";

export const newsList = [
  { id: 1, image: "/images/news1.jpg", date: "Nov 18, 2027", comments: 2, title: newsTitle },
  { id: 2, image: "/images/news2.jpg", date: "Nov 18, 2027", comments: 2, title: newsTitle },
  { id: 3, image: "/images/news3.jpg", date: "Nov 18, 2027", comments: 2, title: newsTitle },
  { id: 4, image: "/images/news5.jpg", date: "Nov 18, 2027", comments: 2, title: newsTitle },
  { id: 5, image: "/images/news6.jpg", date: "Nov 18, 2027", comments: 2, title: newsTitle }
];