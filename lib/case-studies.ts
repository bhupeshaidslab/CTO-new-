import { allCaseStudies, CaseStudy } from "contentlayer/generated";

export function getAllCaseStudies(): CaseStudy[] {
  return [...allCaseStudies].sort((a, b) => {
    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return allCaseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getUniqueFilters(field: "services" | "industries"): string[] {
  const values = new Set<string>();
  for (const study of allCaseStudies) {
    for (const value of study[field]) {
      values.add(value);
    }
  }
  return Array.from(values).sort((a, b) => a.localeCompare(b));
}
