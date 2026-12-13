import type { Metadata } from "next";
import { ProjectImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl, projects } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Projeler",
  description:
    "Öz Alüminyum uygulama görselleri: alüminyum cephe, doğrama, cam çatı ve kompozit kaplama örnekleri.",
  path: "/projeler",
});

export default function ProjectsPage() {
  const hasProjects = projects.length > 0;
  const [featured, ...rest] = projects;

  return (
    <>
      <PageHero
        eyebrow="Referanslar"
        title="Projeler"
        description="Öz Alüminyum uygulamalarından seçili örnekler."
        heroImage="projeler"
        indexLabel="04 / 05"
      />

      <Section
        eyebrow="Seçki"
        title="Referans projeler"
        description={
          hasProjects
            ? "Tamamlanan uygulamalardan seçili örnekler."
            : "Proje adları, konumlar ve görseller eklendiğinde bu bölümde yer alacaktır."
        }
      >
        {hasProjects && featured ? (
          <>
            <Reveal>
              <article className="portfolio-item group grid min-w-0 gap-6 border-t border-border pt-8 sm:gap-8 sm:pt-10 lg:grid-cols-12 lg:gap-12">
                <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] lg:col-span-8 lg:aspect-auto lg:min-h-[22rem]">
                  <ProjectImage
                    src={featured.image}
                    alt={`${featured.title} görseli`}
                    className="portfolio-item__media absolute inset-0 size-full"
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    priority
                  />
                </div>
                <div className="flex min-w-0 flex-col justify-end lg:col-span-4 lg:pb-1">
                  <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-accent uppercase">
                    {featured.category}
                  </p>
                  <h2 className="font-display mt-3 text-2xl tracking-tight text-ink sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm leading-[1.75] text-muted sm:text-base">
                    {featured.summary}
                  </p>
                  {(featured.location || featured.scope) && (
                    <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-5 text-xs text-muted">
                      {featured.location ? (
                        <div className="min-w-0">
                          <dt className="tracking-[0.12em] uppercase">Konum</dt>
                          <dd className="mt-1.5 break-words text-sm text-ink">
                            {featured.location}
                          </dd>
                        </div>
                      ) : null}
                      {featured.scope ? (
                        <div className="min-w-0">
                          <dt className="tracking-[0.12em] uppercase">Kapsam</dt>
                          <dd className="mt-1.5 break-words text-sm text-ink">
                            {featured.scope}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  )}
                </div>
              </article>
            </Reveal>

            {featured.gallery && featured.gallery.length > 0 ? (
              <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
                {featured.gallery.map((src, index) => (
                  <Reveal key={src} delayMs={index * 50}>
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <ProjectImage
                        src={src}
                        alt={`${featured.title} ek görsel ${index + 1}`}
                        className="absolute inset-0 size-full"
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {rest.length > 0 ? (
              <div className="mt-10 grid gap-10 border-t border-border pt-10 sm:mt-14 sm:grid-cols-2 sm:gap-8 sm:pt-12 lg:gap-12">
                {rest.map((project, index) => {
                  const fillsRow = rest.length % 2 === 1 && index === rest.length - 1;
                  return (
                  <Reveal
                    key={project.id}
                    delayMs={index * 70}
                    className={fillsRow ? "sm:col-span-2" : undefined}
                  >
                    <article
                      className={`portfolio-item group flex min-w-0 flex-col ${
                        fillsRow ? "sm:grid sm:grid-cols-2 sm:items-stretch sm:gap-8" : ""
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`relative aspect-[16/11] overflow-hidden sm:aspect-[4/3] ${
                            fillsRow ? "sm:aspect-auto sm:h-80" : ""
                          }`}
                        >
                          <ProjectImage
                            src={project.image}
                            alt={`${project.title} görseli`}
                            className="portfolio-item__media absolute inset-0 size-full"
                            sizes="(max-width: 640px) 100vw, 50vw"
                          />
                        </div>
                        {project.gallery && project.gallery.length > 0 ? (
                          <div className="mt-2 grid grid-cols-2 gap-2">
                            {project.gallery.map((src, gIndex) => (
                              <div
                                key={src}
                                className="relative aspect-[16/11] overflow-hidden"
                              >
                                <ProjectImage
                                  src={src}
                                  alt={`${project.title} ek görsel ${gIndex + 1}`}
                                  className="absolute inset-0 size-full"
                                  sizes="(max-width: 640px) 50vw, 25vw"
                                />
                              </div>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <div
                        className={`flex flex-1 flex-col pt-5 sm:pt-6 ${
                          fillsRow ? "sm:justify-center sm:pt-0" : ""
                        }`}
                      >
                        <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-accent uppercase">
                          {project.category}
                        </p>
                        <h2 className="font-display mt-2 text-xl tracking-tight text-ink sm:text-2xl">
                          {project.title}
                        </h2>
                        <p className="mt-3 flex-1 text-sm leading-[1.7] text-muted">
                          {project.summary}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                  );
                })}
              </div>
            ) : null}
          </>
        ) : (
          <Reveal>
            <div className="border-t border-border pt-10 sm:pt-12">
              <p className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-metal-3 uppercase">
                Portföy
              </p>
              <h3 className="font-display mt-4 text-2xl tracking-tight text-ink sm:text-3xl">
                Referans görselleri hazırlanıyor
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-muted sm:text-base">
                Gerçek proje fotoğrafları ve uygulama özetleri eklendiğinde bu
                sayfada yer alacaktır. Şimdilik ürün gruplarımızı inceleyebilir
                veya teklif için bizimle iletişime geçebilirsiniz.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/urunler" variant="secondary">
                  Ürünlere göz atın
                </ButtonLink>
                <a
                  href={getWhatsAppUrl(
                    "Merhaba, projem için bilgi ve teklif almak istiyorum.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp ile teklif alın"
                  className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center bg-accent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:bg-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
                >
                  Teklif alın
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </Section>

      <Section tone="ink" title="Projenizi konuşalım">
        <Reveal>
          <p className="max-w-2xl text-[0.975rem] leading-[1.7] text-metal-1 sm:text-base sm:leading-[1.75]">
            Yeni yapı, yenileme veya tadilat projeniz için ölçülendirme ve
            uygulama hakkında bilgi almak isterseniz bize ulaşın.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a
              href={getWhatsAppUrl(
                "Merhaba, Öz Alüminyum’dan teklif almak istiyorum.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp ile iletişime geçin"
              className="btn-motion inline-flex min-h-12 touch-manipulation items-center justify-center border border-white/40 bg-transparent px-5 text-[0.75rem] font-semibold tracking-[0.14em] text-white uppercase hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7 sm:text-[0.78rem] sm:tracking-[0.16em]"
            >
              WhatsApp
            </a>
            <ButtonLink
              href="/iletisim"
              variant="ghost"
              className="w-full sm:w-auto"
            >
              İletişim sayfası
            </ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
