import {
  Route as RoadIcon,
  Trees,
  CloudRain,
  Recycle,
  Zap,
  Droplets,
  Sprout,
  Store,
  ShieldCheck,
  Fence,
  Camera,
  Lightbulb,
  Smile,
  Footprints,
  Waves,
  PlugZap,
} from "lucide-react";
import { projectFacts } from "@/lib/project";

export const amenities = [
  {
    icon: ShieldCheck,
    title: "Gated entrance",
    text: "A single entry point with a security cabin.",
  },
  { icon: Fence, title: "Boundary wall", text: "A secured perimeter around the community." },
  { icon: Camera, title: "CCTV surveillance", text: "Cameras at the entrance and common areas." },
  {
    icon: RoadIcon,
    title: "Wide internal roads",
    text: "9 m internal roads and an 18 m main road.",
  },
  { icon: Lightbulb, title: "Street lighting", text: "Lit roads for comfortable evenings." },
  { icon: Trees, title: "Parks & green areas", text: "About 15% of the layout kept green." },
  { icon: Smile, title: "Children’s play area", text: "Open space for children to play." },
  { icon: Footprints, title: "Walking paths", text: "Space for morning and evening walks." },
  { icon: Sprout, title: "Tree plantation", text: "Trees planned along the layout." },
  {
    icon: CloudRain,
    title: "Rainwater harvesting",
    text: "Harvesting pits planned in the layout.",
  },
  { icon: Droplets, title: "Water supply", text: "Underground water tank in the plan." },
  { icon: Waves, title: "Drainage", text: "Planned drainage along the roads." },
  { icon: Recycle, title: "Sewage treatment", text: "Dedicated space for an STP." },
  { icon: Zap, title: "Dedicated transformer", text: "Reserved space for the transformer." },
  { icon: PlugZap, title: "Electricity connections", text: "Power supply planned for the layout." },
  { icon: Store, title: "Commercial area", text: "Two commercial plots at the entrance." },
];

export function AmenityGrid() {
  return (
    <>
      <div className="amenity-grid">
        {amenities.map((a) => (
          <div key={a.title}>
            <a.icon size={24} strokeWidth={1.3} />
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </div>
        ))}
      </div>
      <p className="sample-note">
        Amenities are as planned for the project. Please confirm the current status during your site
        visit.
      </p>
    </>
  );
}

export function FactStrip() {
  return (
    <div className="fact-strip">
      {projectFacts.map((f) => (
        <div key={f.label}>
          <strong>{f.value}</strong>
          <span>{f.label}</span>
          <small>{f.note}</small>
        </div>
      ))}
    </div>
  );
}
