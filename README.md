# Vercel preview & Lighthouse CI demo

This repository demonstrates how to automate Vercel preview deployments, quality gates, and Lighthouse audits with GitHub Actions. A lightweight static site (stored in `public/`) is deployed to Vercel for every pull request while the CI workflow runs lint, typecheck, test, and build commands. Once a preview URL is available, Lighthouse CI audits the deployed site and surfaces results back to the pull request.

## Local development

```bash
npm install
npm run build
```

The project ships a static HTML page so there is no additional build output by default. You can open `public/index.html` directly in a browser or serve it locally with any static file server when experimenting with the Lighthouse setup.

## Continuous integration flow

The `.github/workflows/ci.yml` GitHub Actions workflow is triggered on pull requests targeting `main` and on pushes to `main`:

1. **Quality checks** – installs dependencies and runs the `lint`, `typecheck`, `test`, and `build` scripts.
2. **Deploy preview** – uses `amondnet/vercel-action` to push the current branch to Vercel, post a preview URL, and mark the deployment in the pull request.
3. **Lighthouse CI** – executes `lhci autorun` against the generated preview URL. Audit assertions are configured in `lighthouserc.json` to provide actionable warnings without blocking progress.

Preview deployments and Lighthouse audits only run for pull requests when the required Vercel secrets are available. See [docs/environment.md](docs/environment.md) for the list of secrets and how to configure them.

## Required secrets & configuration

Store the secrets outlined in [docs/environment.md](docs/environment.md) under **Settings → Secrets and variables → Actions** in GitHub. The CI workflow automatically consumes them to deploy previews and attach Lighthouse reports.

## Repository structure

```
.
├── .github/workflows/ci.yml   # GitHub Actions workflow definition
├── docs/environment.md        # Secret & environment variable documentation
├── lighthouserc.json          # Lighthouse CI configuration
├── package.json               # npm metadata and placeholder scripts
├── public/index.html          # Static site deployed to Vercel
└── vercel.json                # Vercel project configuration for static hosting
```

With this setup in place, every pull request receives automated checks, a live Vercel preview URL, and Lighthouse quality feedback.
