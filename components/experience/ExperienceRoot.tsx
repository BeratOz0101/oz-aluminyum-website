"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ArchitecturalShowroom } from "@/components/experience/ArchitecturalShowroom";
import { ExperienceCanvas } from "@/components/experience/ExperienceCanvas";
import { ExperienceFallback } from "@/components/experience/ExperienceFallback";
import { ExperienceNavigation } from "@/components/experience/ExperienceNavigation";
import { HotspotPanel } from "@/components/experience/HotspotPanel";
import { ProductLabEntry } from "@/components/experience/ProductLabEntry";
import { ProductLabScene } from "@/components/experience/ProductLabScene";
import {
  EXPERIENCE_COPY,
  type ExperienceMode,
} from "@/lib/experience/config";
import { heroBackground } from "@/lib/media";
import { getWhatsAppUrl, siteConfig } from "@/lib/site";

type ExperienceRootProps = {
  reducedMotion: boolean;
};

/**
 * Heavy R3F runtime — imported only after HomeExperience capability + idle gate.
 */
export function ExperienceRoot({ reducedMotion }: ExperienceRootProps) {
  const [mode, setMode] = useState<ExperienceMode>("showroom");
  const [hotspotOpen, setHotspotOpen] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [modelSource, setModelSource] = useState<"glb" | "temporary" | null>(
    null,
  );
  const [contextLost, setContextLost] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const hotspotTriggerRef = useRef<HTMLButtonElement | null>(null);

  const onModelResolved = useCallback((source: "glb" | "temporary") => {
    setModelSource(source);
    setSceneReady(true);
  }, []);

  const onContextLost = useCallback(() => {
    setContextLost(true);
    setHotspotOpen(false);
    setSceneReady(false);
    setModelSource(null);
  }, []);

  const retryAfterContextLoss = () => {
    setContextLost(false);
    setSceneReady(false);
    setModelSource(null);
    setMode("showroom");
    setHotspotOpen(false);
    setCanvasKey((key) => key + 1);
  };

  const goShowroom = () => {
    setMode("showroom");
    setHotspotOpen(false);
  };

  const goLab = () => {
    setMode("product-lab");
    setHotspotOpen(false);
  };

  if (contextLost) {
    return (
      <section className="relative min-h-[100svh] bg-ink" aria-label="Mimari deneyim">
        <ExperienceFallback
          variant="error"
          message={EXPERIENCE_COPY.contextLost}
          onRetry={retryAfterContextLoss}
          retryLabel={EXPERIENCE_COPY.retry3d}
        />
      </section>
    );
  }

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden bg-ink text-white"
      aria-label="Etkileşimli mimari showroom"
    >
      {/* LCP poster — stays until a model source has successfully resolved */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          sceneReady ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <Image
          src={heroBackground.src}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover"
          style={{ objectPosition: heroBackground.objectPosition }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/35 to-transparent"
          aria-hidden
        />
      </div>

      <div className="absolute inset-0">
        <ExperienceCanvas
          key={canvasKey}
          className="h-full w-full touch-none"
          onContextLost={onContextLost}
        >
          {mode === "showroom" ? (
            <ArchitecturalShowroom
              hotspotOpen={hotspotOpen}
              onHotspotSelect={() => setHotspotOpen(true)}
              hotspotTriggerRef={hotspotTriggerRef}
              onModelResolved={onModelResolved}
              reducedMotion={reducedMotion}
              controlsEnabled={!hotspotOpen}
            />
          ) : (
            <ProductLabScene reducedMotion={reducedMotion} />
          )}
        </ExperienceCanvas>
      </div>

      {!sceneReady ? (
        <div className="absolute inset-x-0 bottom-24 z-20 flex justify-center px-4">
          <p className="border border-white/20 bg-ink/60 px-4 py-2 text-[0.65rem] tracking-[0.22em] text-metal-1 uppercase backdrop-blur-sm">
            {EXPERIENCE_COPY.loading}
          </p>
        </div>
      ) : null}

      {sceneReady && modelSource === "temporary" ? (
        <p className="pointer-events-none absolute top-4 right-4 z-20 hidden border border-white/15 bg-ink/55 px-3 py-1.5 text-[0.58rem] tracking-[0.16em] text-metal-2 uppercase backdrop-blur-sm md:block">
          Geçici pavyon · GLB bekleniyor
        </p>
      ) : null}

      {/* Brand HTML overlay — not canvas-only */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end">
        <div className="pointer-events-auto max-w-xl px-5 pb-28 sm:px-8 sm:pb-32 lg:px-12">
          {mode === "showroom" ? (
            <>
              <p className="text-[0.65rem] font-semibold tracking-[0.28em] text-metal-1 uppercase">
                Mimari showroom
              </p>
              <h1 className="font-display mt-3 text-[clamp(2.2rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.03em] text-white">
                {siteConfig.name}
              </h1>
              <p className="mt-4 max-w-md text-sm leading-[1.75] text-metal-1 sm:text-[0.975rem]">
                {EXPERIENCE_COPY.showroomIntro}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={getWhatsAppUrl(
                    "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center bg-[#e8e6e1] px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-ink uppercase hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Teklif alın
                </a>
                <Link
                  href="/projeler"
                  className="inline-flex min-h-11 items-center justify-center border border-white/35 px-5 text-[0.7rem] font-semibold tracking-[0.16em] text-white uppercase hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Gerçek projeler
                </Link>
              </div>
              {sceneReady ? (
                <p className="mt-5 text-[0.62rem] tracking-[0.2em] text-metal-3 uppercase">
                  {EXPERIENCE_COPY.readyHint}
                </p>
              ) : null}
            </>
          ) : null}
        </div>
      </div>

      {sceneReady ? (
        <>
          <ExperienceNavigation
            mode={mode}
            onShowroom={goShowroom}
            onProductLab={goLab}
          />
          {mode === "showroom" ? (
            <HotspotPanel
              open={hotspotOpen}
              onClose={() => setHotspotOpen(false)}
              onGoToLab={goLab}
              returnFocusRef={hotspotTriggerRef}
            />
          ) : (
            <ProductLabEntry onBack={goShowroom} lab3dEnabled />
          )}
        </>
      ) : null}
    </section>
  );
}
