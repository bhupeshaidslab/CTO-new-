"use client";

import { useMemo, useState } from "react";
import type { CaseStudy } from "contentlayer/generated";
import { CaseStudyCard } from "./case-study-card";

interface WorkListingProps {
  caseStudies: CaseStudy[];
  services: string[];
  industries: string[];
}

const toggleValue = (list: string[], value: string) => {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
};

export const WorkListing = ({ caseStudies, services, industries }: WorkListingProps) => {
  const [serviceFilter, setServiceFilter] = useState<string[]>([]);
  const [industryFilter, setIndustryFilter] = useState<string[]>([]);

  const filteredCaseStudies = useMemo(() => {
    return caseStudies.filter((study) => {
      const matchesServices =
        serviceFilter.length === 0 || serviceFilter.some((service) => study.services.includes(service));
      const matchesIndustries =
        industryFilter.length === 0 || industryFilter.some((industry) => study.industries.includes(industry));

      return matchesServices && matchesIndustries;
    });
  }, [caseStudies, serviceFilter, industryFilter]);

  const hasActiveFilters = serviceFilter.length > 0 || industryFilter.length > 0;

  return (
    <div className="work-listing">
      <section className="filters" aria-label="Work filters">
        <div className="filters__group">
          <h3>Services</h3>
          <div className="filters__options">
            {services.map((service) => (
              <label key={service} className="filters__option">
                <input
                  type="checkbox"
                  value={service}
                  checked={serviceFilter.includes(service)}
                  onChange={() => setServiceFilter((prev) => toggleValue(prev, service))}
                />
                <span>{service}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="filters__group">
          <h3>Industries</h3>
          <div className="filters__options">
            {industries.map((industry) => (
              <label key={industry} className="filters__option">
                <input
                  type="checkbox"
                  value={industry}
                  checked={industryFilter.includes(industry)}
                  onChange={() => setIndustryFilter((prev) => toggleValue(prev, industry))}
                />
                <span>{industry}</span>
              </label>
            ))}
          </div>
        </div>
        {hasActiveFilters ? (
          <button
            type="button"
            className="filters__clear"
            onClick={() => {
              setServiceFilter([]);
              setIndustryFilter([]);
            }}
          >
            Clear filters
          </button>
        ) : null}
      </section>

      <section className="work-listing__results" aria-live="polite">
        {filteredCaseStudies.length === 0 ? (
          <p>No case studies match your filters just yet.</p>
        ) : (
          <div className="work-grid">
            {filteredCaseStudies.map((caseStudy) => (
              <CaseStudyCard key={caseStudy._id} caseStudy={caseStudy} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
