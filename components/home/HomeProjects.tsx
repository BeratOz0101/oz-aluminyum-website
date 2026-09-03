import Link from "next/link";
import { ProjectImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { projects } from "@/lib/site";

export function HomeProjects() {
  const hasProjects = projects.length > 0;
  const preview = projects.slice(0, 3);

  return (
    <Section
      eyebrow="Referanslar"
      title="Projeler"
      description={
        hasProjects
          ? "Uygulama referanslarımızdan seçili örnekler."
          : "Referans proje görselleri ve özetleri hazırlandıkça bu bölümde paylaşılacaktır."
      }
    >
      {hasProjects ? (
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {preview.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 70}>
              <Link
                href="/projeler"
                className="portfolio-item group flex min-w-0 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <div className="relative aspect-[16/11] overflow-hidden sm:aspect-[4/3]">
                  <ProjectImage
                    src={project.image}
                    alt={`${project.title} görseli`}
                    className="portfolio-item__media absolute inset-0 size-full"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-4 sm:pt-5">
                  <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-accent uppercase">
                    {project.category}
                  </p>
                  <h3 className="font-display mt-2 text-lg tracking-tight text-ink sm:text-xl">
                    {project.title}
                  </h3>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="border border-border bg-surface px-5 py-10 sm:px-8 sm:py-14">
            <p className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-metal-3 uppercase">
              Portföy
            </p>
            <h3 className="font-display mt-4 text-xl tracking-tight text-ink sm:text-2xl">
              Referanslar yakında
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-muted sm:text-base">
              Tamamlanan uygulama fotoğrafları ve proje özetleri eklendiğinde bu
              alanda yer alacaktır. Projeniz için bilgi veya teklif almak
              isterseniz bizimle iletişime geçebilirsiniz.
            </p>
            <div className="mt-8">
              <ButtonLink href="/iletisim" variant="secondary">
                İletişime geçin
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      )}

      <div className="mt-8 flex items-center gap-4 border-t border-border pt-6 sm:mt-12 sm:pt-8">
        <Link
          href="/projeler"
          className="inline-flex min-h-11 touch-manipulation items-center gap-3 text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase transition-colors hover:text-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-[0.75rem] sm:tracking-[0.16em]"
        >
          Projeler sayfası
          <span
            className="flex h-8 w-8 items-center justify-center border border-border text-sm text-metal-3"
            aria-hidden
          >
            →
          </span>
        </Link>
      </div>
    </Section>
  );
}
