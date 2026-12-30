import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { buildMetadata, services } from "@/lib/site";
import { PageIntro, JourneyCTA } from "@/components/site/common";

export const metadata = buildMetadata(
  "Our Services",
  "Personalised property consultation, buying and selling assistance, investment and land guidance.",
);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="EXPERTISE WITH PURPOSE"
        title="The Right Guidance. Every Step of the Way."
        description="From finding a home to envisioning your next investment, our services are centred on what matters to you."
      />
      <section className="container service-list">
        {services.map((s, i) => (
          <article key={s.title} className="service-row">
            <img
              src={s.image}
              alt={`Illustrative architecture for ${s.title}`}
              loading={i === 0 ? "eager" : "lazy"}
            />
            <div>
              <p className="eyebrow">
                0{i + 1} / {s.short}
              </p>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <ul>
                {s.benefits.map((b) => (
                  <li key={b}>
                    <Check size={16} />
                    {b}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?interest=${encodeURIComponent(s.title)}`}
                className="text-link"
              >
                Let’s discuss your goals <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <JourneyCTA />
    </>
  );
}
