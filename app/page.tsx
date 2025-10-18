import Link from "next/link";

export default function HomePage() {
  return (
    <div className="page-header">
      <span>Studio Work</span>
      <h1>Ideas that ship.</h1>
      <p>
        Explore how we design, build, and launch digital products with measurable impact. Dive into our case studies to
        discover the stories, artefacts, and metrics behind the work.
      </p>
      <div>
        <Link href="/work" className="filters__clear">
          View our work
        </Link>
      </div>
    </div>
  );
}
