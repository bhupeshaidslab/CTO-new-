import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXContent } from "@/components/mdx/mdx-content";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/case-studies";

interface CaseStudyPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return getAllCaseStudies().map((caseStudy) => ({ slug: caseStudy.slug }));
}

export function generateMetadata({ params }: CaseStudyPageProps): Metadata {
  const caseStudy = getCaseStudyBySlug(params.slug);

  if (!caseStudy) {
    return {};
  }

  const title = caseStudy.seo?.title ?? `${caseStudy.title} · Case Study`;
  const description = caseStudy.seo?.description ?? caseStudy.excerpt;
  const image = caseStudy.seo?.image ?? caseStudy.coverImage.src;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: caseStudy.url,
      images: [{ url: image }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  const caseStudy = getCaseStudyBySlug(params.slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <article className="case-study">
      <section className="case-study__hero">
        <p>{new Date(caseStudy.publishedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })}</p>
        <h1>{caseStudy.title}</h1>
        <p>{caseStudy.excerpt}</p>
        <div className="case-study__meta">
          <span>
            <strong>Client:</strong> {caseStudy.client}
          </span>
          <span>
            <strong>Services:</strong> {caseStudy.services.join(", ")}
          </span>
          <span>
            <strong>Industries:</strong> {caseStudy.industries.join(", ")}
          </span>
        </div>
        <div className="case-study-card__media">
          <Image
            src={caseStudy.coverImage.src}
            alt={caseStudy.coverImage.alt}
            width={caseStudy.coverImage.width}
            height={caseStudy.coverImage.height}
            sizes="(max-width: 768px) 100vw, 960px"
            priority
          />
        </div>
        {caseStudy.heroVideo ? (
          <video className="case-study__video" controls poster={caseStudy.coverImage.src} preload="metadata">
            <source src={caseStudy.heroVideo} />
            Your browser does not support the video tag.
          </video>
        ) : null}
      </section>

      {caseStudy.metrics && caseStudy.metrics.length > 0 ? (
        <section>
          <h2>Impact metrics</h2>
          <dl className="metrics-grid">
            {caseStudy.metrics.map((metric) => (
              <div className="metrics-grid__item" key={metric.label}>
                <dt className="metrics-grid__label">{metric.label}</dt>
                <dd className="metrics-grid__value">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section className="case-study__content">
        <MDXContent code={caseStudy.body.code} />
      </section>

      {caseStudy.gallery && caseStudy.gallery.length > 0 ? (
        <section>
          <h2>Gallery</h2>
          <div className="media-gallery">
            {caseStudy.gallery.map((item, index) => (
              <figure className="media-image" key={`${item.src}-${index}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 768px) 100vw, 600px"
                />
                {item.alt ? <figcaption className="media-image__caption">{item.alt}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
