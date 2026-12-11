import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Sprout } from "lucide-react";
import { services } from "@/data/services";
import { products } from "@/data/products";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import ProcessSteps from "@/components/ProcessSteps";

export const metadata: Metadata = {
  title: "Sambha Dry Krishi Udhyog | Agricultural Processing Nepal",
  description: "Sambha Dry Krishi Udhyog in Bharatpur, Chitwan, Nepal processes and dehydrates vegetables, adding value to local agriculture with care.",
  keywords: ["Sambha Dry Krishi Udhyog", "Agricultural Processing Nepal", "Vegetable Drying Industry Nepal", "Dried Cauliflower Nepal", "Dried Bitter Gourd Nepal"],
  openGraph: {
    title: "Sambha Dry Krishi Udhyog | From Local Agriculture to Quality Products",
    description: "Vegetable dehydration and agricultural value addition in Bharatpur, Chitwan, Nepal.",
  },
};

const values = ["Quality-focused processing", "Local agricultural sourcing", "Careful, hygienic handling", "Seasonal value addition"];

export default function Home() {
  return (
    <main>
      <section className="hero-section">
        <Image src="/images/hero/field.jpg" alt="Green agricultural fields in Nepal at the edge of harvest" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content page-container">
          <Reveal className="hero-copy">
            <span className="hero-badge"><span className="badge-dot" /> Quality agricultural processing in Nepal</span>
            <h1>Preserving nature.<br /><em>Processing quality.</em></h1>
            <p>Turning carefully selected vegetables into dependable dried products — with a local outlook and a respect for every harvest.</p>
            <div className="hero-actions"><Link className="button button-gold" href="/products">Explore our products <ArrowUpRight size={17} /></Link><Link className="button button-ghost" href="/contact">Contact us <ArrowRight size={17} /></Link></div>
          </Reveal>
          <div className="hero-side-note"><span>01 / 04</span><span className="hero-side-line" /><span>Rooted in Chitwan</span></div>
        </div>
        <a className="hero-scroll" href="#intro"><span>Discover Sambha</span><ArrowDown size={15} /></a>
        <div className="hero-bottom-label">BHARATPUR · CHITWAN · NEPAL</div>
      </section>

      <section id="intro" className="intro-section section-pad page-container">
        <Reveal className="intro-image-wrap"><Image src="/images/about/harvest.jpg" alt="Fresh agricultural harvest gathered in Chitwan" fill sizes="(max-width: 800px) 90vw, 46vw" /><div className="image-caption"><Sprout size={17} /><span>From local harvest to lasting value</span></div></Reveal>
        <Reveal className="intro-copy" delay={0.08}>
          <span className="eyebrow"><span /> From field to future</span>
          <h2>Good food deserves <em>a longer story.</em></h2>
          <p className="lead">Sambha Dry Krishi Udhyog is an agricultural processing and vegetable dehydration business based in Bharatpur, Chitwan.</p>
          <p>We focus on preserving seasonal produce through careful preparation and drying. By adding value close to where crops are grown, we aim to connect agriculture with useful, thoughtfully processed products.</p>
          <Link className="text-link" href="/about">Get to know Sambha <ArrowUpRight size={16} /></Link>
          <div className="intro-stamp"><span>GROWN<br />WITH CARE</span><LeafIllustration /></div>
        </Reveal>
      </section>

      <section className="services-section section-pad">
        <div className="page-container">
          <div className="split-heading"><SectionHeading eyebrow="What we do" title="Thoughtful processing at every step." /><p>We bring practical processing and preservation together to help agricultural produce find new purpose beyond the harvest.</p></div>
          <div className="services-grid">{services.map((service, index) => <ServiceCard key={service.number} service={service} index={index} />)}</div>
        </div>
      </section>

      <section className="products-section section-pad page-container">
        <div className="products-heading-row"><SectionHeading eyebrow="Our products" title="A harvest, carefully transformed." description="Explore our current product focus and seasonal processing range." /><Link className="button button-outline" href="/products">View all products <ArrowUpRight size={16} /></Link></div>
        <div className="products-grid">{products.map((product, index) => <ProductCard key={product.name} product={product} index={index} />)}</div>
      </section>

      <section className="values-section">
        <div className="values-image"><Image src="/images/processing/facility.jpg" alt="Agricultural processing facility with vegetable preparation area" fill sizes="50vw" /></div>
        <div className="values-copy"><Reveal>
          <span className="eyebrow eyebrow-light"><span /> The Sambha approach</span>
          <h2>Rooted in the land.<br /><em>Focused on what&apos;s next.</em></h2>
          <p>Our work begins with the produce and the people behind it. We bring care to the details, from selection through preparation, drying and packing.</p>
          <ul className="check-list">{values.map((value) => <li key={value}><span><Check size={14} /></span>{value}</li>)}</ul>
          <Link className="button button-gold" href="/about">Why Sambha <ArrowUpRight size={16} /></Link>
        </Reveal></div>
      </section>

      <section className="process-section section-pad page-container">
        <div className="products-heading-row"><SectionHeading eyebrow="Our process" title="Care is built into the process." description="A considered workflow gives every batch the attention it deserves." /><Link className="text-link process-all-link" href="/process">Explore our process <ArrowUpRight size={16} /></Link></div>
        <ProcessSteps />
      </section>

      <section className="cta-section page-container">
        <div className="cta-art"><Image src="/images/products/dried.jpg" alt="Selection of naturally dried vegetables" fill sizes="40vw" /></div>
        <div className="cta-content"><span className="eyebrow"><span /> Let&apos;s grow together</span><h2>Looking for quality<br /><em>dried agricultural products?</em></h2><p>Talk with us about product availability, sourcing, or a business partnership.</p><div className="cta-actions"><Link className="button button-dark" href="/contact">Contact our team <ArrowUpRight size={16} /></Link><Link className="text-link" href="/contact">Business inquiry <ArrowRight size={16} /></Link></div></div>
      </section>
    </main>
  );
}

function LeafIllustration() {
  return <svg viewBox="0 0 42 42" fill="none" aria-hidden="true"><path d="M34 7C20 7 9 13 9 24c0 6 4 10 10 10C30 34 35 21 34 7Z" stroke="currentColor" strokeWidth="1.5"/><path d="M8 36c5-10 11-16 21-23M19 25l-1-8m3 5 8-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
}
