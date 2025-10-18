import type { Metadata } from "next";
import { WorkListing } from "@/components/ui/work-listing";
import { getAllCaseStudies, getUniqueFilters } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Work",
  description: "Browse our case studies with filters for services and industries."
};

export default function WorkPage() {
  const caseStudies = getAllCaseStudies();
  const services = getUniqueFilters("services");
  const industries = getUniqueFilters("industries");

  return (
    <div className="work-page">
      <header className="page-header">
        <h1>Selected work</h1>
        <p>
          Filter our recent engagements by the services delivered and the industries we collaborated with. Each case study
          is authored in MDX and backed by Contentlayer, enabling bespoke storytelling moments, galleries, and metrics.
        </p>
      </header>
      <WorkListing caseStudies={caseStudies} services={services} industries={industries} />
    </div>
  );
}
