import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import ProcessSteps from "@/components/ProcessSteps";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Process | Vegetable Dehydration in Nepal",
  description: "See how Sambha Dry Krishi Udhyog sources, prepares, dehydrates, checks and packs seasonal vegetables in Bharatpur, Chitwan.",
  openGraph: { title: "Our Vegetable Processing Workflow | Sambha", description: "A careful process, from produce selection to packed product." },
};

export default function ProcessPage() {
  return (
    <main>
      <section className="page-hero page-hero-process"><Image src="/images/processing/line.jpg" alt="Vegetable processing line inside an agricultural facility" fill priority sizes="100vw" /><div className="page-hero-overlay" /><div className="page-container page-hero-content"><span className="eyebrow eyebrow-light"><span /> Our process</span><h1>Care in every<br /><em>step of the journey.</em></h1><p>From selected produce to packed product, we give each stage the attention it deserves.</p></div></section>
      <section className="workflow-intro section-pad page-container"><SectionHeading eyebrow="From harvest to handling" title="A considered workflow." description="The details of preparation may vary by vegetable, but care remains at the center of our approach." /><div className="workflow-image"><Image src="/images/processing/workers.jpg" alt="Workers carefully handling vegetables during food processing" fill sizes="(max-width: 800px) 90vw, 50vw" /></div></section>
      <section className="workflow-detail page-container"><ProcessSteps detailed /></section>
      <section className="quality-section"><div className="quality-image"><Image src="/images/processing/packaging.jpg" alt="Careful packaging of prepared agricultural products" fill sizes="50vw" /></div><div className="quality-copy"><span className="eyebrow eyebrow-light"><span /> Attention at every stage</span><h2>Quality is a way<br />of <em>working.</em></h2><p>From the produce selected to the product packed, the workflow is designed around careful handling and a clear sequence of preparation.</p><ul className="check-list">{["Product-specific preparation", "Careful handling through drying", "Inspection before packaging", "Thoughtful storage and distribution"].map((item) => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul></div></section>
      <section className="process-cta page-container"><div><span className="eyebrow"><span /> Work with Sambha</span><h2>Let&apos;s discuss your <em>requirements.</em></h2><p>We welcome conversations with agricultural suppliers, buyers and business partners.</p></div><Link className="button button-dark" href="/contact">Talk to our team <ArrowUpRight size={16} /></Link></section>
    </main>
  );
}