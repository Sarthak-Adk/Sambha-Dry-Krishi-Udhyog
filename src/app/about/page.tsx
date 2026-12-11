import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, Target, Telescope } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Sambha | Agricultural Value Addition in Chitwan",
  description: "Learn about Sambha Dry Krishi Udhyog, our mission, vision and commitment to agricultural processing and value addition in Chitwan, Nepal.",
  openGraph: { title: "About Sambha Dry Krishi Udhyog", description: "Rooted in local agriculture and focused on thoughtful processing." },
};

const commitments = [
  { icon: Target, title: "Our mission", text: "To preserve seasonal agricultural produce through careful dehydration and processing, creating useful products and more value from local harvests." },
  { icon: Telescope, title: "Our vision", text: "To contribute to a more connected agricultural value chain, where good produce can be thoughtfully processed and appreciated beyond its season." },
  { icon: Handshake, title: "Our commitment", text: "To build respectful relationships with farmers, suppliers, customers and partners through transparent communication and careful work." },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero page-hero-about">
        <Image src="/images/about/cauli-field.jpg" alt="Cauliflower growing in a local agricultural field" fill priority sizes="100vw" />
        <div className="page-hero-overlay" />
        <div className="page-container page-hero-content"><span className="eyebrow eyebrow-light"><span /> Our story</span><h1>A local harvest.<br /><em>A lasting purpose.</em></h1><p>We believe thoughtful processing can help agriculture work harder for the people and places behind it.</p></div>
      </section>
      <section className="about-story section-pad page-container">
        <Reveal className="about-story-copy"><span className="eyebrow"><span /> Who we are</span><h2>Adding value, <em>close to the source.</em></h2><p className="lead">Sambha Dry Krishi Udhyog is an agricultural product processing and drying business in Bharatpur, Chitwan, Nepal.</p><p>Our focus is vegetable dehydration, including cauliflower, bitter gourd and seasonal produce. Through sorting, washing, preparation, drying and packing, we work to turn fresh agricultural ingredients into practical dried products.</p><p>We see processing as a bridge: connecting local production with buyers and partners looking for considered, convenient agricultural products.</p><Link className="text-link" href="/contact">Partner with Sambha <ArrowUpRight size={16} /></Link></Reveal>
        <Reveal className="about-photo" delay={0.1}><Image src="/images/about/farmer.jpg" alt="Farmer tending to vegetables in a field" fill sizes="(max-width: 800px) 90vw, 42vw" /><span className="photo-note">Agriculture is where every good story starts.</span></Reveal>
      </section>
      <section className="mission-section section-pad"><div className="page-container"><SectionHeading eyebrow="Our direction" title="A business built around agricultural value." description="Our objectives keep our work focused on the harvest, the process and the relationships that make it possible." centered /><div className="commitment-grid">{commitments.map(({ icon: Icon, title, text }, index) => <Reveal className="commitment-card" key={title} delay={index * 0.08}><span className="commitment-icon"><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
      <section className="farmers-section page-container"><div className="farmers-image"><Image src="/images/about/harvest-cauli.jpg" alt="Fresh cauliflower harvest being prepared for market" fill sizes="50vw" /></div><Reveal className="farmers-copy"><span className="eyebrow"><span /> Growing together</span><h2>Committed to farmers<br />and <em>the next harvest.</em></h2><p>Local agriculture is at the heart of what we do. We value respectful supplier relationships and seek to create opportunities for produce through processing and preservation.</p><p>Our approach is guided by practical care: understanding the produce, handling it thoughtfully, and communicating clearly with the people we work alongside.</p><Link className="button button-dark" href="/contact">Start a conversation <ArrowUpRight size={16} /></Link></Reveal></section>
      <section className="about-quote"><div className="quote-mark">“</div><p>From local agriculture<br />to quality processed products.</p><span>SAMBHA DRY KRISHI UDHYOG · BHARATPUR, NEPAL</span></section>
    </main>
  );
}