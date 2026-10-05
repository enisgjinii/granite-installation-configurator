# Shopify integration — Granite Installation worktop configurator

How the configurator plugs into the existing Shopify store
(`graniteinstallation.co.uk`) without replacing the personal quoting process.

## 1. Embed (no replatforming)

- Host the configurator as a page inside Shopify: either an `<iframe>`
  pointing at the Vercel deployment on `/pages/free-quotes`, or a
  passwordless theme section that deep-links with the current collection
  (e.g. `?surface=calacatta-oro` from a product page's "Configure this stone" button).
- Styling already matches the storefront (Instrument Sans, black / `#be1622`,
  same header/footer language), so the embed looks native.

## 2. What gets captured

Every submission posts one JSON payload to `POST /api/quote-request`:

- **Customer** — name, email, phone, postcode, site address, target date,
  project type, notes (honeypot + rate-limit guarded).
- **Specification** — surface id, 20/30mm, layout, all dimensions in mm,
  edge profile, upstands, splashback/cladding, waterfall ends, sink + hob
  cut-outs, free-text notes.
- **Files** — up to 5 plans/photos (PDF/JPG/PNG, 10MB each), metadata only;
  file bytes stay wherever the upload lands (see below).
- Returns a `GI-2026-XXXX` reference shown to the customer immediately.

## 3. Recommended Shopify wiring (Phase 2)

1. **Customer record** — Admin API `customerCreate` with tags
   `configurator-lead`, stone name, layout. Returning emails match existing customers.
2. **Specification record** — one Metaobject entry (`worktop_spec`) per
   reference holding the full configuration JSON + file URLs. Surfaced on
   the customer timeline so the estimator sees everything in one place.
3. **Files** — upload plan images via Admin API `stagedUploadsCreate` into
   Shopify Files, linked from the metaobject.
4. **Estimator alert** — Shopify Flow: on metaobject create → email/Slack
   the estimators' inbox with the spec summary + reference + file links.
5. **Samples upsell** — one click from the configurator's "order free samples"
   link, pre-filled with the chosen stone.

## 4. What stays human (per Danny's brief)

- No instant prices anywhere — the page never renders a number. The
  configurator ends with a project summary + reference, and the estimate
  is still produced by a person after a call.
- Telephone/email speed stays the differentiator; the tool just means the
  first call starts from a complete spec instead of twenty questions.

## 5. Effort sketch

- Embed + styling pass: hours.
- Admin API customer + metaobject + Flow: 1–2 days with a private app token.
- File uploads into Shopify Files: half a day.
- Nothing in the configurator UI needs to change — it already emits the
  exact payload Shopify needs.
