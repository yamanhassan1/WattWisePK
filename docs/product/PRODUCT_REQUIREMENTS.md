# Product Requirements Document

## Problem
Households receive electricity bills without knowing which appliances or rooms drive consumption. Form-based calculators lack spatial context and make "what if" usage planning difficult. Users may confuse energy (kWh) with charges (PKR).

## Product goals
1. Explain household electricity consumption visually.
2. Provide transparent, reproducible calculations.
3. Demonstrate HCI and evaluate usability.
4. Demonstrate 2D computer graphics through an interactive floor-plan editor.
5. Demonstrate practical microservices with clear data ownership.
6. Create a foundation for a future energy-planning product.

## Core user journey
Register/login -> create household project -> add rooms to 2D plan -> add/place appliances -> set wattage, quantity and weekly schedule -> view daily/weekly/monthly energy and estimated cost -> identify high-consuming rooms/appliances -> create alternative scenario -> compare savings -> request/download CSV.

## Functional scope
- Authentication and session management.
- Project CRUD and room CRUD.
- 2D editor: grid, zoom, pan, select, move, resize, labels, save/reload.
- Appliance catalogue, custom appliances, placement and schedules.
- Daily, weekly, monthly consumption; appliance-wise and room-wise breakdowns.
- User-entered flat PKR/kWh rate.
- Baseline and alternative scenario comparison.
- Asynchronous CSV report with assumptions and disclaimer.

## Non-functional requirements
Security, ownership enforcement, deterministic calculations, responsive/accessibility-minded UI, explicit errors, reliable save/reload, independently testable services and observable health checks.

## Out of scope
AI chatbot, live IoT, tariff scraping, utility integrations, payment gateway, ML prediction, Kubernetes, full 3D house modeling. Solar/battery, Urdu and advanced tariff structures are future work.

## Trust disclaimer
Results are estimates based on user-entered wattage and schedules. They are not exact utility bills and do not guarantee actual savings. Show this near results and in reports.
