import Image from "next/image";
import { processSteps } from "@/lib/utils";
import Reveal from "@/components/Reveal";

export default function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={detailed ? "process-grid detailed-process-grid" : "process-grid"}>
      {processSteps.map((step, index) => (
        <Reveal key={step.number} className="process-card" delay={(index % 3) * 0.06}>
          <div className="process-card-image">
            <Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) 90vw, (max-width: 1050px) 45vw, 30vw" />
            <span className="process-number">{step.number}</span>
          </div>
          <div className="process-card-content">
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            {detailed && <span className="process-note">A careful step in every batch</span>}
          </div>
        </Reveal>
      ))}
    </div>
  );
}