import { HeroStage } from "@/components/HeroStage";
import { PackConfigurator } from "@/components/PackConfigurator";
import { SensoryBento } from "@/components/SensoryBento";
import { StatementInterlude } from "@/components/StatementInterlude";

export default function HomePage() {
  return (
    <main className="studio-canvas relative min-h-[450vh] w-full">
      {/* Chapter 1: 150vh Sticky Scroll-Linked Hero (Pure Product Theatre) */}
      <HeroStage />

      {/* Chapter 2: Unconventional Exploded / Sensory Bento Choreography */}
      <SensoryBento />

      {/* Chapter 3: 100vh Full-Width Scroll-Illuminated Statement Interlude */}
      <StatementInterlude />

      {/* Chapter 4: Minimalist Pack Configurator Dock & Single-Line Footer */}
      <PackConfigurator />
    </main>
  );
}
