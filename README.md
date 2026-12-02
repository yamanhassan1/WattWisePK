# WattWise PK — Vibe-Coding Documentation Pack

Read `AGENTS.md` first, then `docs/roadmap/BUILD_ROADMAP.md`.

WattWise PK is a visual household electricity planning and savings simulator. Users create a household project, draw rooms on a 2D floor plan, place appliances, configure wattage and usage schedules, view estimated kWh/PKR, compare scenarios and export CSV reports.

Stack: React 19, TypeScript, Vite, Tailwind, shadcn/ui, Zustand, React Router, React Hook Form, Zod, Konva/React Konva, Recharts; Node.js, Express, TypeScript; MongoDB/Mongoose; RabbitMQ; Docker Compose; Vitest, Supertest, React Testing Library and Playwright.

Architecture: API Gateway plus Auth, Project, Appliance, Energy, Scenario and Report services. Each service owns its own MongoDB database. REST for synchronous calls; RabbitMQ for asynchronous report jobs. Energy Service is the single authoritative calculation engine.

MVP excludes AI chat, IoT monitoring, tariff scraping, utility integrations, payments, ML prediction, Kubernetes and full 3D modeling. VPython 3D is deferred until the core MVP is stable.
