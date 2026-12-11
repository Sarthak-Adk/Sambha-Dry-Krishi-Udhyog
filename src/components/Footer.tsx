import Link from "next/link";
import { ArrowUpRight, Leaf, MapPin } from "lucide-react";
import { navigation } from "@/lib/utils";

export default function Footer() {
	return (
		<footer className="site-footer">
			<div className="footer-main page-container">
				<div className="footer-brand-block">
					<Link className="brand brand-footer" href="/">
						<span className="brand-mark"><Leaf size={22} /></span>
						<span className="brand-copy"><strong>SAMBHA</strong><small>DRY KRISHI UDHYOG</small></span>
					</Link>
					<p>From local agriculture to quality processed products. Rooted in Chitwan, Nepal.</p>
					<span className="footer-location"><MapPin size={16} /> Bharatpur, Chitwan, Nepal</span>
				</div>
				<div className="footer-column">
					<h3>Explore</h3>
					{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
				</div>
				<div className="footer-column">
					<h3>Our focus</h3>
					<Link href="/products">Dried cauliflower</Link>
					<Link href="/products">Dried bitter gourd</Link>
					<Link href="/products">Seasonal vegetables</Link>
					<Link href="/process">Processing approach</Link>
				</div>
				<div className="footer-contact">
					<span className="eyebrow"><span /> Let&apos;s work together</span>
					<h3>Have a product or partnership in mind?</h3>
					<Link className="footer-contact-link" href="/contact">Start a conversation <ArrowUpRight size={17} /></Link>
					<div className="social-links" aria-label="Social media">
						<a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><span className="social-letter">ig</span></a>
						<a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><span className="social-letter">f</span></a>
					</div>
				</div>
			</div>
			<div className="footer-bottom page-container">
				  <span>© 2026 Sambha Dry Krishi Udhyog. All rights reserved.</span>
				<span>Growing value, with care.</span>
			</div>
		</footer>
	);
}
