# Talakuchi Key Makers

## Current State
New project. No existing frontend or backend code beyond the scaffolded empty actor.

## Requested Changes (Diff)

### Add
- Full single-page landing site for Talakuchi, a local key-making/locksmith business in Chittorgarh, Rajasthan
- Sticky navbar: logo "Talakuchi 🗝️", nav links (Services, About, Contact), "Call Now" button (tel:+919950499100)
- Hero section: headline, sub-headline, "Message on WhatsApp" primary CTA (wa.me/919950499100), "View Services" secondary CTA (anchor to #services)
- Services section: 3 grid cards — Fancy Bike Keys (highlighted/featured), Home & Shop Keys, Emergency Lockouts
- About/Trust section: "Meet Your Local Expert" with Vishal Prajapat copy
- Contact + Footer: address, phone/WA, hours, copyright
- Floating WhatsApp button (bottom-right corner, persistent)

### Modify
- Replace the default frontend scaffolding (App.tsx / index.css) with the new landing page

### Remove
- Any default boilerplate content

## Implementation Plan
1. Update `src/frontend/src/App.tsx` with the complete React landing page, using Tailwind classes for all styling
2. Set color tokens in `src/frontend/src/index.css`: dark steel gray (#1F2937/#111827), white, gold (#F59E0B/#FBBF24) accent
3. All sections built as a single scrollable page: Navbar, Hero, Services, About, Contact/Footer
4. Featured card (Fancy Bike Keys) gets gold border + pale amber background
5. Floating WhatsApp FAB button fixed bottom-right
6. Fully responsive: mobile-first, stacks to single column on small screens
7. No backend calls required — purely static content
