import { ArrowUpRight } from "lucide-react";
import type { Service } from "../data/business";

type Props = {
  service: Service;
  index: number;
};

export function ServiceCard({ service, index }: Props) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon size={23} strokeWidth={1.7} /></span>
        <span className="service-index">0{index}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <a className="service-link" href="contact.html" aria-label={`Enquire about ${service.title}`}>
        Make an enquiry <ArrowUpRight size={16} />
      </a>
    </article>
  );
}
