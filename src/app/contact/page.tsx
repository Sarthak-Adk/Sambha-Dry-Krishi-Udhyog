import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact Sambha | Agricultural Processing Chitwan",
  description: "Contact Sambha Dry Krishi Udhyog in Bharatpur, Chitwan, Nepal about dried vegetables, agricultural sourcing and business inquiries.",
  openGraph: { title: "Contact Sambha Dry Krishi Udhyog", description: "Start a conversation with our team in Bharatpur, Chitwan." },
};

export default function ContactPage() {
  return (
    <main>
      <section className="contact-hero"><div className="page-container contact-hero-inner"><span className="eyebrow eyebrow-light"><span /> Contact Sambha</span><h1>Let&apos;s start<br /><em>a conversation.</em></h1><p>Have a question about our products, sourcing or a possible partnership? We&apos;d like to hear from you.</p></div></section>
      <section className="contact-main page-container">
        <div className="contact-info"><SectionHeading eyebrow="Get in touch" title="We&apos;re here to connect." description="Share a little about what you need, and we can continue the conversation." /><div className="contact-methods"><div className="contact-method"><span><MapPin size={19} /></span><div><h3>Visit us</h3><p>Bharatpur, Chitwan<br />Nepal</p></div></div><div className="contact-method"><span><Phone size={19} /></span><div><h3>Phone</h3><p>Contact number available on request</p></div></div><div className="contact-method"><span><Mail size={19} /></span><div><h3>Email</h3><p>Email address available on request</p></div></div><div className="contact-method"><span><Clock3 size={19} /></span><div><h3>Business inquiries</h3><p>Product, sourcing and partnership discussions welcome</p></div></div></div></div>
        <div className="contact-form-panel"><h2>Send an inquiry</h2><p>Fields marked with <span aria-hidden="true">*</span> are required.</p><ContactForm /></div>
      </section>
      <section className="map-section page-container"><div className="map-copy"><span className="eyebrow"><span /> Find us in Nepal</span><h2>Rooted in <em>Bharatpur.</em></h2><p>Based in Chitwan, a region known for its agricultural landscape and local produce.</p><a className="text-link" href="https://maps.google.com/?q=Bharatpur%2C+Chitwan%2C+Nepal" target="_blank" rel="noreferrer">Open in Google Maps <MapPin size={16} /></a></div><div className="map-frame"><iframe title="Map showing Bharatpur, Chitwan, Nepal" src="https://maps.google.com/maps?q=Bharatpur%2C%20Chitwan%2C%20Nepal&z=12&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><span className="map-label"><MapPin size={15} /> Bharatpur, Chitwan</span></div></section>
    </main>
  );
}