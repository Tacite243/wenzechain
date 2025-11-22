
import Hero from "../components/home/Hero";
import FeatureGrid from "../components/home/FeatureGrid";
import StepsSection from "../components/home/StepsSection";
import StatsStrip from "../components/home/StatsStrip";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <Hero />
      <FeatureGrid />
      <StepsSection />
      <StatsStrip />
    </main>
  );
}
