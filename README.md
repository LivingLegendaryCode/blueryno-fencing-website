# BlueRyno Fencing Website

A responsive business website portfolio project by Jarrell Warren, built with HTML, CSS, and JavaScript. This is the public-facing website project; the separate [BlueRyno Books](https://github.com/LivingLegendaryCode/blueryno-books) repository contains the accounting app.

## Pages and features

Home, About, Services, Designs, Gallery, FAQ, Contact, and Terms pages, with mobile navigation, gallery lightbox controls, and a quote request form.

## Quote requests

Visit `contact.html#request-quote`. The form collects contact and project information and opens an email draft addressed to **Bluerhinofence@icloud.com**. The customer must review and send the draft in their email app. Photos are previewed locally and must be attached manually; browsers cannot automatically add them to a mailto draft. A text download is available as a fallback. There is no automatic price calculator, direct submission backend, or saved customer database.

## Preview locally

```sh
python3 -m http.server 8000
```

Open http://127.0.0.1:8000. No build or npm installation is required. Node.js is needed only for the request-summary checks:

```sh
node --test test/quote-request.test.js
```

Two automated quote-request checks and JavaScript syntax checks passed during preparation. Visual browser and email-app handoff testing remain unverified.

## Before public launch

This repository contains the business website source; it does not automatically publish or replace any live website. Review the original team details, certifications, example testimonials, warranties, service claims, terms, and media rights before using it as a live business site. These original statements have not been verified. Missing team-photo placeholders were removed; no substitute people were added. Unused archive media is omitted from this repository. Other supplied imagery is retained at its original resolution, so image optimization remains a possible follow-up.

Bootstrap, fonts, icons, and the existing weather widget use external resources and require network access. The quote form does not send requests automatically or upload photos. See `QUOTE_FORM.md` for implementation details and limitations.

Prepared as a portfolio adaptation with AI assistance.
