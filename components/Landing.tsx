import LandingHero from "@/components/landing/LandingHero";
import LandingPreview from "@/components/landing/LandingPreview";

type LandingProps = {
  onStart: () => void;
  onHowToPlay: () => void;
  onOpenDocs: () => void;
};

export default function Landing({ onStart, onHowToPlay, onOpenDocs }: LandingProps) {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden px-6 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_16%,rgba(136,70,255,0.3),transparent_30%),radial-gradient(circle_at_78%_22%,rgba(38,208,255,0.24),transparent_28%),linear-gradient(135deg,#080511_0%,#111827_48%,#07030d_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-fuchsia-950/40 to-transparent" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_0.8fr]">
        <LandingHero onHowToPlay={onHowToPlay} onOpenDocs={onOpenDocs} onStart={onStart} />
        <LandingPreview />
      </div>
    </section>
  );
}
