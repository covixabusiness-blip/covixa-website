import HeroContent from "./HeroContent";
import HeroWidget from "./HeroWidget";
import QuickActions from "./QuickActions";
import TrustBar from "./TrustBar";
import BackgroundEffects from "./BackgroundEffects";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <BackgroundEffects />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <HeroContent />
          <HeroWidget />
        </div>

        <QuickActions />

        <TrustBar />
      </div>
    </section>
  );
}