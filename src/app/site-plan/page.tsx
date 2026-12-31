import Link from "next/link";
import { ArrowUpRight, Download, MapPin, Maximize2 } from "lucide-react";
import { photos, documents, buildMetadata } from "@/lib/site";
import { project, areaStatement, nearby, plotSchedule, sqft } from "@/lib/project";
import { PageIntro, SectionHeading, JourneyCTA } from "@/components/site/common";
import { FactStrip } from "@/components/site/project";

export const metadata = buildMetadata(
  "Vidhi World Site Plan",
  "See the Vidhi World layout plan: plot sizes in Block A and Block B, commercial plots, roads, green areas and location near Sultanpur Road, Lucknow.",
);

export default function SitePlanPage() {
  return (
    <>
      <PageIntro
        eyebrow="THE SITE PLAN"
        title="Vidhi World, Laid Out Clearly."
        description="Every plot, road and green space in one view. Find the size that suits you, then ask us about availability."
      />
      <section className="container plan-section">
        <FactStrip />
        <div className="plan-layout">
          <figure className="plan-figure">
            <a href={photos.layoutPlan} target="_blank" rel="noreferrer">
              <img
                src={photos.layoutPlan}
                alt="Vidhi World layout plan showing Block A, Block B, commercial plots, roads and green areas"
                width={2200}
                height={3010}
                fetchPriority="high"
              />
              <span>
                <Maximize2 size={14} />
                Open full size
              </span>
            </a>
            <figcaption>
              Layout plan, as per the submitted drawing. Not to scale on screen.
            </figcaption>
          </figure>
          <div className="plan-side">
            <SectionHeading
              eyebrow="AT A GLANCE"
              title="A planned, gated layout."
              description="Block A and Block B hold the residential plots, with two commercial plots near the entrance from the Sultanpur Road side."
            />
            <dl className="plan-list">
              {areaStatement.map((a) => (
                <div key={a.label}>
                  <dt>{a.label}</dt>
                  <dd>{a.value}</dd>
                </div>
              ))}
            </dl>
            <div className="plan-actions">
              <a className="button" href={documents.layoutPlanPdf} target="_blank" rel="noreferrer">
                <Download size={16} />
                Download Site Plan (PDF)
              </a>
              <Link className="text-link" href="/properties">
                See plots and rates <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="sample-note">
              Plan details are taken from the project’s layout drawing and may change with the
              approving authority’s final sanction.
            </p>
          </div>
        </div>
      </section>
      <section className="container plan-section">
        <SectionHeading
          eyebrow="PLOT SIZES"
          title="Find the size that fits."
          description="Sizes are in metres. Areas are shown in square metres with the approximate square feet."
        />
        <div className="plan-tables">
          {plotSchedule.map((b) => (
            <div className="plan-table" key={b.block}>
              <h3>{b.block}</h3>
              <div className="plan-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Plot no.</th>
                      <th>Size (m)</th>
                      <th>Area (sq m)</th>
                      <th>Approx. sq. ft.</th>
                      <th>Plots</th>
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r) => (
                      <tr key={r.plots}>
                        <td>{r.plots}</td>
                        <td>{r.size}</td>
                        <td>{r.area.toLocaleString("en-IN")}</td>
                        <td>{sqft(r.area).toLocaleString("en-IN")}</td>
                        <td>{r.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="container plan-section plan-location">
        <div>
          <SectionHeading
            eyebrow="LOCATION"
            title="Close to Sultanpur Road."
            description={`${project.name} is at ${project.location}. Distances below are approximate, as marked on the layout drawing.`}
          />
          <dl className="plan-list">
            {nearby.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={project.mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={16} />
            Open in Google Maps
          </a>
        </div>
        <a className="map-placeholder" href={project.mapUrl} target="_blank" rel="noreferrer">
          <MapPin size={32} />
          <strong>
            {project.name}, {project.location}
          </strong>
          <span>{project.coordinates}</span>
          <span>Tap to open the location in Google Maps</span>
        </a>
      </section>
      <JourneyCTA />
    </>
  );
}
