# Careers Listings

This repository contains a lightweight careers site that models job openings in JSON and powers dynamic listing and detail pages using vanilla HTML, CSS, and JavaScript.

## Project Structure

```
.
├── data
│   └── jobs.json          # Source of truth for all job listings
├── scripts
│   └── validate-jobs.js   # Data validation utility
├── index.html             # Careers listings page
├── job.html               # Job detail page (driven by query string slug)
├── styles.css             # Shared styling for the site
└── js
    ├── listings.js        # Logic for listings page
    └── job-detail.js      # Logic for job detail pages
```

## Getting Started

1. **Validate the data**

   Run the validation script to confirm that the job listings are well-formed:

   ```bash
   node scripts/validate-jobs.js
   ```

   The script checks for required fields, duplicate slugs, and malformed apply URLs.

2. **Serve the site locally**

   Use any static file server. For example, with Node installed you can run:

   ```bash
   npx serve .
   ```

   Then open `http://localhost:3000` (or the port shown in the terminal) to view the careers listing.

## Updating Job Content

All job information lives in `data/jobs.json`. To add or edit listings:

1. Add a new object to the array with the required fields (`slug`, `title`, `department`, `location`, `workplace`, `description`, `responsibilities`, `requirements`, and `applyUrl`). Use a unique, lowercase slug, choose a workplace value of `On-site`, `Hybrid`, or `Remote`, and provide a fully-qualified `https://` apply URL.
2. Optionally include `tags`, `postedDate`, and `experienceLevel` to enrich filtering and detail pages.
3. Run `node scripts/validate-jobs.js` to ensure the data passes validation.

No code changes are required beyond updating `data/jobs.json`.

## Filtering & Search

The listings page supports:

- Full-text search across job titles, departments, locations, and tags.
- Filtering by department, location, workplace type (on-site, hybrid, remote), and experience level.
- Tag chips on job cards for quick scanning.

## Job Detail Pages

Each job card links to `job.html?slug=<job-slug>`, which reads from the same data file to render an individual job detail page. The "Apply" call-to-action is automatically populated from the job data. Apply URLs are validated before being displayed.

## Accessibility Notes

- Interactive elements are keyboard accessible and use semantic HTML elements.
- Live job counts announce updates via ARIA to assist screen readers.
