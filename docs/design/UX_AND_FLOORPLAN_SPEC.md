# UX/UI and Floor-Plan Specification

## Main screens
Login/Register; Dashboard/Projects; Project workspace; Floor Plan editor; Appliance catalogue/panel; Energy Analysis; Scenario Comparison; Reports.

## Visual direction
Professional, calm energy-planning workspace. Restrained green accent, neutral surfaces, strong typography, clear spacing, explicit labels and units. Avoid clutter and excessive gradients. Responsive layout, visible focus, semantic controls and readable contrast.

## HCI principles
Visibility of system status (save/report status); real-world language; error prevention through validated numeric inputs and units; recognition over recall through catalogue and visible schedules; user control; consistency; accessibility.

## Required states
Every data-driven screen must handle loading, empty, success, validation error, network/dependency error and permission/not-found states as applicable.

## Floor-plan geometry
Persist metres/world units, never raw pixels. Canvas uses a world-to-screen transform (scale + translation). Zoom/pan affect viewport only. Define origin, axis direction and grid size consistently. Room objects have id/name/xM/yM/widthM/heightM. Appliance markers have id/roomId/xM/yM/displayName/iconKey.

## Editor tools
MVP: select, room rectangle, move, resize, zoom, pan, fit-to-view, labels, appliance placement/movement. Use React Konva with separated background/grid, room, appliance and selection layers as useful. Keep editor state typed. Validate positive dimensions and valid room membership. Test coordinate transforms and save/reload stability.

## Estimate communication
Always distinguish kWh from PKR; show user-entered PKR/kWh rate; display estimate disclaimer next to results and in reports. Never imply exact utility-bill accuracy or guaranteed savings.
