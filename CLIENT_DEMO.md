# Client Demo Guide — Granite Installation Worktop Configurator

Live demo: run `npm run dev` and open http://localhost:3101 (or the Vercel URL).
Click **“Load example project”** in the hero before recording.

## Recommended Loom walkthrough ( ~4 minutes )

1. **Hero (15s)** — “Build your worktop specification… the team reviews
   the project and prepares an accurate quotation.” Point out: no instant
   price promise, ~3 minutes, progress saved.
2. **Step 1 — Surface (45s)** — search “calacatta”, filter Quartz /
   Porcelain / Granite. Note all 19 colours are real products from
   graniteinstallation.co.uk with real CDN imagery.
3. **Step 2 — Thickness & layout (20s)** — 20/30mm, 5 schematic layouts.
4. **Step 3 — Dimensions (20s)** — mm inputs; note approximate is fine,
   exact templating happens on site.
5. **Steps 4–5 (30s)** — edge, upstands, splashback/cladding, waterfall
   ends, sink & hob cut-outs.
6. **Sticky summary + preview (30s)** — updates live; Edit links jump back;
   top-down schematic applies the chosen stone texture.
7. **Step 6 — Review (20s)** — quote-style spec sheet; indicative-pricing
   panel lists what affects price, shows no invented numbers.
8. **Step 7 — Quote (40s)** — contact form with inline validation, plan
   upload (PDF/JPG/PNG, 5 × 10MB), submit → success screen with
   `GI-2026-XXXX` reference.

## Key talking points

- “Better-qualified enquiries without removing the personal service that
  converts customers.”
- Every control maps 1:1 to the current free-quotes form (material →
  thickness → dimensions → plan upload → contact details).
- Pricing is deliberately **review-only**: zero fabricated prices anywhere.
- State persists in localStorage; refresh-safe mid-configuration.

## Prototype-only (do not present as production)

- `POST /api/quote-request` logs and returns a generated reference; no CRM,
  email, or file storage is connected.
- Uploaded files are held in memory and only metadata is posted.
- Area (m²) is indicative for quotation prep, not manufacturing accuracy.
- Product catalogue is a 19-item snapshot, not the full ~74-product range.

## Suggested production scope (Phase 2)

1. Client-approved pricing rules to power an optional indicative range.
2. Full catalogue sync (Shopify Storefront API) + sample ordering tie-in.
3. Enquiry delivery: email + CRM (HubSpot/Sheets) + Supabase/S3 plan storage.
4. Templating-team handoff view (printable job sheet from the spec JSON).
5. Analytics on drop-off per step; postcode-based fitter routing.
