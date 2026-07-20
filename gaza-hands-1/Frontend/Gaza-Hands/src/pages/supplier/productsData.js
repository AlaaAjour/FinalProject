export const SUPPLIER_PRODUCTS = [
  {
    id: "1",
    title: "حديد تسليح مبروم",
    description: "أقطار متنوعة 8-16 ملم",
    price: "3500 شيكل / للطن",
    image: "/images/6c1397a3854e12bee1554e5062e9eef00ec6229f.jpg",
  },
  {
    id: "2",
    title: "إسمنت بورتلاندي عادي (CEM I)",
    description: "متوفر بأكياس 50 كجم",
    price: "550 شيكل / للطن",
    image: "/images/986971ec51e74a0d95158627e0af97f6a6057bc2.jpg",
  },
  {
    id: "3",
    title: "خرسانة جاهزة B300",
    description: "خلطة خرسانية معتمدة عالية الجودة",
    price: "420 شيكل / كوب",
    image: "/images/d889b32599bcb1c76dd57500156a378569d16806.jpg",
  },
];

export const getProductById = (id) =>
  SUPPLIER_PRODUCTS.find((product) => product.id === id);
