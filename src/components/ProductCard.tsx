import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import Reveal from "@/components/Reveal";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
	return (
		<Reveal className="product-card" delay={index * 0.08}>
			<Link className="product-image-wrap" href="/contact" aria-label={`Ask us about ${product.name}`}>
				<Image src={product.image} alt={product.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 25vw" className="product-image" />
				<span className="product-tag">{product.tag}</span>
				<span className="image-arrow"><ArrowUpRight size={18} /></span>
			</Link>
			<div className="product-card-body">
				<h3>{product.name}</h3>
				<p>{product.description}</p>
				<dl className="product-facts">
					<div><dt>Processing</dt><dd>{product.processing}</dd></div>
					<div><dt>Packaging</dt><dd>{product.packaging}</dd></div>
				</dl>
				<Link className="text-link" href="/contact">Product inquiry <ArrowUpRight size={16} /></Link>
			</div>
		</Reveal>
	);
}
