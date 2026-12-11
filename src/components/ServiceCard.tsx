import Reveal from "@/components/Reveal";
import type { services } from "@/data/services";

type Service = (typeof services)[number];

export default function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;
  return (
    <Reveal className="service-card" delay={index * 0.07}>
      <span className="service-number">{service.number}</span>
      <span className="service-icon"><Icon size={23} strokeWidth={1.7} /></span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </Reveal>
  );
}