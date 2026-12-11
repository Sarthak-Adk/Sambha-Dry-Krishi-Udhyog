export type Product = {
  name: string;
  description: string;
  image: string;
  alt: string;
  processing: string;
  packaging: string;
  tag: string;
};

export const products: Product[] = [
  {
    name: "Dried Cauliflower",
    description:
      "Carefully prepared cauliflower, gently dried to preserve its character and make it convenient to store and use.",
    image: "/images/products/cauliflower.jpg",
    alt: "Fresh cauliflower prepared for dehydration",
    processing: "Sorted, cleaned, cut and dehydrated.",
    packaging: "Packaging formats discussed to suit your requirements.",
    tag: "Vegetable range",
  },
  {
    name: "Dried Bitter Gourd",
    description:
      "Bitter gourd prepared in considered batches for a versatile, shelf-friendly ingredient.",
    image: "/images/products/bitter-gourd.jpg",
    alt: "Bitter gourd slices ready for processing",
    processing: "Selected, washed, sliced and dehydrated.",
    packaging: "Packaging formats discussed to suit your requirements.",
    tag: "Seasonal selection",
  },
  {
    name: "Mixed Dried Vegetables",
    description:
      "A practical assortment of seasonal vegetables, processed with care for everyday food preparation.",
    image: "/images/products/mixed.jpg",
    alt: "A colorful assortment of dried vegetables",
    processing: "Prepared and dried according to the vegetable type.",
    packaging: "Packaging formats discussed to suit your requirements.",
    tag: "Made to discuss",
  },
  {
    name: "Seasonal Produce",
    description:
      "Agricultural produce processed in season, adding value to local harvests through thoughtful preservation.",
    image: "/images/products/seasonal.jpg",
    alt: "Seasonal agricultural produce arranged for processing",
    processing: "Handling and preparation depend on the produce selected.",
    packaging: "Packaging formats discussed to suit your requirements.",
    tag: "Seasonal range",
  },
];