import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "contentlayer/generated";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export const CaseStudyCard = ({ caseStudy }: CaseStudyCardProps) => {
  return (
    <article className="case-study-card">
      <Link href={caseStudy.url} className="case-study-card__link">
        <div className="case-study-card__media">
          <Image
            src={caseStudy.coverImage.src}
            alt={caseStudy.coverImage.alt}
            width={caseStudy.coverImage.width}
            height={caseStudy.coverImage.height}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="case-study-card__body">
          <div className="case-study-card__meta">
            <span>{new Date(caseStudy.publishedAt).toLocaleDateString(undefined, {
              month: "short",
              year: "numeric"
            })}</span>
            <span aria-hidden="true">•</span>
            <span>{caseStudy.client}</span>
          </div>
          <h3 className="case-study-card__title">{caseStudy.title}</h3>
          <p className="case-study-card__excerpt">{caseStudy.excerpt}</p>
          <ul className="case-study-card__tags" aria-label="Services">
            {caseStudy.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </Link>
    </article>
  );
};
