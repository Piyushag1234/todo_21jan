# GL Stream FE

A React microfrontend for GL (General Ledger) streaming, reconciliation, and data management — part of the ClearTax enterprise platform.

## Tech Stack

- **React 18** + **TypeScript**
- **Rspack** (bundler) + **Module Federation** (microfrontend)
- **Ant Design 5** — UI components
- **TanStack Query v4** — data fetching
- **Zustand v5** — state management
- **Sentry** — error tracking
- **Jest** — testing

## Getting Started

**Requirements:** Node 18.20.4 (see `.nvmrc`), Yarn

```bash
# Install dependencies
yarn

# Start dev server (India region, port 3016)
yarn dev

# Start dev server (Saudi Arabia region)
yarn dev-sa
```

## Scripts

| Command | Description |
|---|---|
| `yarn dev` | Development server (IN region) |
| `yarn dev-sa` | Development server (SA region) |
| `yarn build` | Production build |
| `yarn test` | Run tests |
| `yarn test:coverage` | Tests with coverage |
| `yarn lint` | Lint and auto-fix |
| `yarn prettier-format` | Format source files |
| `yarn analyze` | Bundle size visualization |

## Environment Configuration

Environment URLs are loaded from `config/{COUNTRY}/{APP_ENV}/.defined.urls`.

**Supported regions:** `in` (India), `sa` (Saudi Arabia), `my` (Malaysia)  
**Environments:** `local`, `development`, `qa`, `sandbox`, `production`

Key environment variables:

| Variable | Description |
|---|---|
| `CLEAR_DATA_BROWSER_API_URL` | Data browser API |
| `INGESTION_CONFIG` | Ingestion config service |
| `HARVESTER` | Data read server |
| `DATA_PULL_ORCHESTRATOR_API` | Data pull orchestrator |
| `ENTERPRISE_ORCHESTRATOR_API` | Enterprise orchestrator |
| `ONE_INTEGRATION_API` | One Integration service |
| `INGESTION_GL_ICEBERG_API` | GL Iceberg ingestion API |
| `ENABLE_GL_RECON_V2` | Feature flag for GL Recon V2 |

## Project Structure

```
src/
├── components/        # Shell, DataBrowser, Sidebar, layout components
├── recons/            # Reconciliation modules (GL vs PR/SR/TDP, ExpGL, RevGL)
├── one-integration/   # One Integration service UI
├── queries/           # TanStack Query hooks
├── clients/           # Auto-generated OpenAPI API clients
├── services/          # Business logic
├── shared/            # Shared components, hooks, Sentry config
├── hooks/             # Custom React hooks
├── utils/             # Utility functions
└── constants/         # App-wide constants

config/
└── {country}/{env}/   # Region and environment-specific URL configs
```

## Exposed Microfrontend Modules

This app exposes the following via Module Federation:

| Module | Description |
|---|---|
| `./App` | Main shell |
| `./DataBrowser` | Data browsing interface |
| `./NewRecons` | Reconciliation engine |
| `./one-integration` | One Integration shell |
| `./BusinessSelectionUtils` | Business selection utilities |

## Key Features

- **Data Browser** — explore and filter GL stream data
- **Reconciliation** — GL vs PR, GL vs SR, GL vs TDP, ExpGL vs PR, RevGL vs SR
- **One Integration** — integration configuration and management
- **Import / Ingestion** — file upload workflows with history
- **Activity Logs** — audit trail for actions
- **GL Recon Config** — reconciliation configuration management

## Deployment

CI/CD is managed via GitHub Actions. On merge to `main` or `hotfix/*`:

- Builds the app and uploads artifacts to Artifactory
- Deploys to **AWS S3** (India, Malaysia) and **Oracle Cloud** (Saudi Arabia)
- Bumps version: `minor` for main, `patch` for hotfix

Manual branch deploys to dev are available via the `deploy-branch-to-dev` workflow dispatch.

## Generating API Clients

OpenAPI clients under `src/clients/` are auto-generated. To regenerate:

```bash
# Example — regenerate data-browser client
yarn generate:data-browser-client
```

Each client has a corresponding `generate:*` script in `package.json`.
