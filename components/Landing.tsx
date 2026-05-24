import LandingHero from "@/components/landing/LandingHero";
import LandingPreview from "@/components/landing/LandingPreview";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";

type LandingProps = {
  onStart: () => void;
  onHowToPlay: () => void;
  onOpenDocs: () => void;
  onOpenAiTools: () => void;
  onDemo: () => void;
};

export default function Landing({ onStart, onHowToPlay, onOpenDocs, onOpenAiTools, onDemo }: LandingProps) {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_16%,rgba(136,70,255,0.3),transparent_30%),radial-gradient(circle_at_78%_22%,rgba(38,208,255,0.24),transparent_28%),linear-gradient(135deg,#080511_0%,#111827_48%,#07030d_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-fuchsia-950/40 to-transparent" />

      <div className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl flex-col">
        <header className="flex justify-end">
          <LanguageSwitcher />
        </header>

        <div className="grid flex-1 items-center gap-8 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.78fr)] lg:gap-10">
          <LandingHero
            onDemo={onDemo}
            onHowToPlay={onHowToPlay}
            onOpenAiTools={onOpenAiTools}
            onOpenDocs={onOpenDocs}
            onStart={onStart}
          />
          <LandingPreview />
        </div>
      </div>
    </section>
  );
}
