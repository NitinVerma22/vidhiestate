import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata, photos } from "@/lib/site";
import { trustPoints } from "@/lib/trust-points";
import { PageIntro, SectionHeading, JourneyCTA } from "@/components/site/common";

export const metadata = buildMetadata(
  "Our Story",
  "A thoughtful, relationship-led approach to real estate in Lucknow.",
  photos.interior,
);

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="THE VIDHI STORY"
        title="More Than Real Estate. A Relationship Built on Trust."
        description="Great property decisions begin with understanding. We put your goals, your questions and your next chapter first."
      />
      <section className="section container about-story">
        <img
          src={photos.interior}
          alt="An inviting living space with elegant natural finishes"
          fetchPriority="high"
        />
        <div>
          <SectionHeading
            eyebrow="PROPERTY IS PERSONAL"
            title={"The right space.\nThe right relationship."}
          />
          <p>
            Vidhi Real Estate is a property consultancy focused on helping people explore
            residential, commercial and land opportunities with confidence.
          </p>
          <p>
            Our approach starts with listening. Whether you’re looking for a home, a business
            address or a property investment, we work to understand what matters to you before
            exploring what comes next.
          </p>
          <p>
            We believe that clarity, transparent communication and personal attention belong at the
            heart of every property journey.
          </p>
          <Link className="text-link" href="/contact">
            Get to know us <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="vision-section">
        <div className="container vision-grid">
          <div>
            <p className="eyebrow">OUR VISION</p>
            <h2>
              A future built on
              <br />
              better decisions.
            </h2>
            <p>
              To make property decisions feel more considered, more confident and more connected to
              the lives people want to lead.
            </p>
          </div>
          <div>
            <p className="eyebrow">OUR MISSION</p>
            <h2>
              Clarity at every step.
              <br />
              Care in every detail.
            </h2>
            <p>
              To provide thoughtful property guidance, support transparent conversations and help
              people navigate their options with their goals in focus.
            </p>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading eyebrow="OUR CORE VALUES" title="What We Stand For." />
        <div className="values-grid">
          {[
            "Trust through transparency",
            "People before property",
            "Thoughtful guidance",
            "Responsible decisions",
          ].map((v, i) => (
            <div key={v}>
              <span>0{i + 1}</span>
              <h3>{v}</h3>
              <p>
                {
                  [
                    "Clear information and honest communication.",
                    "A genuine understanding of your priorities.",
                    "Considered options, not unnecessary pressure.",
                    "Attention to the details that matter.",
                  ][i]
                }
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="guidance">
        <div className="container">
          <SectionHeading
            eyebrow="WHY CHOOSE VIDHI REAL ESTATE"
            title="Guidance that stays with you."
          />
          <div className="trust-grid about-trust">
            {trustPoints.map((t) => (
              <div key={t.title}>
                <t.icon size={30} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section container approach">
        <SectionHeading
          eyebrow="OUR APPROACH"
          title={"From your first question\nto your next chapter."}
        />
        <div>
          {[
            "Understand your goals",
            "Explore the right options",
            "Consider the details",
            "Move forward together",
          ].map((s, i) => (
            <div className="approach-step" key={s}>
              <span>0{i + 1}</span>
              <h3>{s}</h3>
            </div>
          ))}
        </div>
      </section>
      <JourneyCTA />
    </>
  );
}
