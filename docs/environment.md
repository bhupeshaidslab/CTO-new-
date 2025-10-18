# Environment configuration

The automation in this repository relies on a handful of secrets that must be stored in the repository’s GitHub settings before the CI workflow can deploy preview builds and run Lighthouse audits.

## Vercel project setup

1. Install the Vercel CLI (`npm install --global vercel`) if it is not already available.
2. Run `vercel link` inside the repository to connect it to the project configured in the Vercel dashboard. This command creates the `.vercel/project.json` file that contains the organisation and project identifiers referenced below.
3. Confirm that [`vercel.json`](../vercel.json) matches the desired build behaviour (the default configuration deploys the static files from `public/`).

## GitHub Action secrets

| Secret | Required | Description |
| --- | --- | --- |
| `VERCEL_TOKEN` | Yes | A Vercel access token belonging to an account that can deploy to the target project. Generate it via **Account Settings → Tokens**. |
| `VERCEL_ORG_ID` | Yes | The organisation identifier for the Vercel account that owns the project. Available in the `.vercel/project.json` file after running `vercel link`. |
| `VERCEL_PROJECT_ID` | Yes | The Vercel project identifier. Also available in `.vercel/project.json` or in the Vercel dashboard under **Settings → General**. |
| `VERCEL_PROJECT_NAME` | Yes | The human-readable Vercel project name. Used by the deployment action when creating preview deployments. |
| `LHCI_GITHUB_APP_TOKEN` | Optional | A token generated from the Lighthouse CI GitHub App. When set, Lighthouse reports are attached directly to pull requests. |

Store the secrets under **Settings → Secrets and variables → Actions** so they are available to the GitHub Actions workflow.

## Local development variables

This project does not require runtime application configuration, but when testing Vercel deployments locally you may find it useful to create a `.env` file for any custom variables. The `.env` file is ignored by Git and will not be committed.
