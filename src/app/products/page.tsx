import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Products | Dried Cauliflower & Bitter Gourd Nepal",
  description: "Explore dried cauliflower, dried bitter gourd and seasonal agricultural products processed by Sambha Dry Krishi Udhyog in Chitwan, Nepal.",
  openGraph: { title: "Dried Vegetable Products | Sambha Dry Krishi Udhyog", description: "Seasonal agricultural products, carefully processed in Chitwan." },
};

export default function ProductsPage() {
  return (
    <main>
      <section className="page-hero page-hero-products"><Image src="/images/products/dried-try.jpg" alt="Assortment of dried vegetables ready to be packed" fill priority sizes="100vw" /><div className="page-hero-overlay" /><div className="page-container page-hero-content"><span className="eyebrow eyebrow-light"><span /> Our products</span><h1>Good ingredients.<br /><em>Thoughtfully preserved.</em></h1><p>Explore our vegetable dehydration focus and seasonal agricultural processing range.</p></div></section>
      <section className="catalog-intro section-pad page-container"><SectionHeading eyebrow="A closer look" title="The season shapes what we make." description="Our product range reflects the vegetables we process and the season they come from. Get in touch to discuss current availability and product requirements." /><div className="catalog-note"><span className="catalog-note-icon"><Check size={19} /></span><p>Product details, availability and packaging can vary by season and order. We&apos;re happy to discuss your needs directly.</p></div></section>
      <section className="catalog-section page-container"><div className="products-grid catalog-grid">{products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}</div></section>
      <section className="product-detail-feature"><div className="product-feature-image"><Image src="/images/products/cauliflower-2.jpg" alt="Cauliflower selected for careful vegetable processing" fill sizes="50vw" /></div><div className="product-feature-copy"><span className="eyebrow eyebrow-light"><span /> Processing with care</span><h2>Simple ingredients.<br /><em>Careful preparation.</em></h2><p>Each vegetable has its own character. We prepare our products with attention to the crop, from selection and cleaning to cutting, dehydration, inspection and packaging.</p><ul className="check-list">{["Sorted and prepared before drying", "Handling suited to the product", "Packaging details discussed on inquiry"].map((item) => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul></div></section>
      <section className="product-inquiry page-container"><div><span className="eyebrow"><span /> Start a conversation</span><h2>Need a product specification<br />or <em>seasonal availability?</em></h2><p>Tell us what you&apos;re looking for and our team can discuss product details and possible packaging options.</p></div><Link className="button button-dark" href="/contact">Make an inquiry <ArrowUpRight size={16} /></Link></section>
    </main>
  );
}