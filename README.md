# Service Agent

A multi-tenant Next.js chatbot app where each service provider (plumber, electrician, etc.) gets their own branded page at `/<slug>`, backed by a Claude-powered assistant (`@anthropic-ai/sdk`) scoped to that provider's rates, hours, and services.

## Repository Layout

The Next.js application lives in the [`service-agent-app/`](./service-agent-app) subdirectory (preserved at that path to match the repository's Vercel root directory configuration).

See [`service-agent-app/README.md`](./service-agent-app/README.md) for architecture details, local setup, adding providers, and deployment instructions.