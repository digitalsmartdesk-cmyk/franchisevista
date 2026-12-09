# FranchiseVista — Brand Landing Pages (Claude Code Handoff)

Three static, dependency-free one-page sites, one per franchise brand FranchiseVista
represents. Each folder is a complete, self-contained site: open `index.html`
directly in a browser, or drop the folder onto any static host — no build step,
no npm install, no server-side code.

## Hosting convention

Main site: `https://franchisevista.growthoriginator.in/`

Each brand gets its own path under that domain:

| Folder       | Deploy path                                        | Brand                                   |
|--------------|-----------------------------------------------------|------------------------------------------|
| `samocha/`   | `https://franchisevista.growthoriginator.in/samocha`   | Samocha (tea café)                       |
| `sanjivani/` | `https://franchisevista.growthoriginator.in/sanjivani` | Sanjivani Global Welfare Foundation (AYUSH) |
| `cafe-1/`    | `https://franchisevista.growthoriginator.in/cafe-1`    | Café category — brand name withheld (see below) |

Where a brand's name can be publicly disclosed, its path is `/brandname`. Where
it cannot, the path follows `/category-serialnumber` (first in that category =
`-1`, and so on if more café-category brands are added later).

## Deploying

Each folder is a complete static site root:

```
samocha/
├── index.html
└── assets/
    ├── samocha-logo.png
    ├── fv-logo.png
    ├── hero-bg.jpg
    ├── about.jpg
    └── gallery-1.jpg, gallery-2.jpg, gallery-3.jpg
```

To deploy: copy the folder's *contents* (not the folder itself) to the target
path on the web server, e.g.:

```
/var/www/franchisevista/samocha/index.html
/var/www/franchisevista/samocha/assets/...
```

All internal links (images, section anchors, nav) are relative, so the folder
works unmodified at any path — no find/replace needed.

## Important: `cafe-1` has no brand name, logo, or brand photography

The café-category brand (internally referenced as Barista during drafting)
restricted FranchiseVista from naming it or using its branding in lead-gen
creatives. `cafe-1/index.html` was built to honor that:

- No brand name anywhere in the markup, image alt text, or metadata.
- No logo image for the brand itself (only FranchiseVista's own logo appears,
  in the footer).
- No real café photography — the page is typography- and icon-driven only
  (inline SVG icons, no raster images besides the FranchiseVista footer logo).
- All figures (555+ outlets, 175+ cities, est. 2000, ₹30–65L investment
  bands by format, 8% + taxes royalty, 8-month lead protection, 5-state
  territory) are real, sourced from the brand's FranchiseVista proposal deck —
  only the identity is withheld. The brand name is disclosed to prospects
  directly by FranchiseVista after an enquiry is screened.

Do not add the brand's name, logo, or site photography to this page without
re-confirming the disclosure restriction is still in force.

## Contact used on all three pages

Enquiry CTAs point to FranchiseVista's own brand-partnerships contact, not the
underlying brand's direct line (this preserves the lead-protection/lead-gen
funnel):

- **Manoj Kumar** — Manager, Brand Partnerships
- Phone: +91 63956 54707
- Email: franchisevista@growthoriginator.in

## Design canvases (editable source)

Each site was authored as a Claude Design canvas before being exported to
static HTML. The canvases remain the editable source of truth if content
needs to change — edit there and re-export, rather than hand-editing the
static HTML (which will be overwritten on the next export):

- Samocha: https://claude.ai/artifact/5N9G7hbiLcyA5pRoPNH4ux
- Sanjivani: https://claude.ai/artifact/BPs5Crtktp7HNWeoLF63pq
- Café (cafe-1): https://claude.ai/artifact/VUUWFF5XiMLKfUZVWyR6T6

## Notes on figures

- **Samocha**: figures taken from the brand's format-comparison PDF shared via
  the FranchiseVista pipeline.
- **Sanjivani**: investment figures (₹10.3L × 3 formats, ₹30.3L for the AYUSH
  Research Centre) were cross-validated across the FranchiseVista proposal
  deck and four independent SGWF-authored flyer images — all matched exactly.
  No ROI/return percentage is stated anywhere, consistent with SGWF's own
  "no income or return guarantees unless you approve them" principle; an
  inconsistent "5–10% monthly return" figure found in one source flyer was
  deliberately excluded as implausible and uncorroborated.
- **cafe-1**: figures taken directly from the brand's FranchiseVista
  franchise-development proposal PDF.

All three pages carry a footer disclaimer noting that figures are indicative
and subject to confirmation by the respective brand at the time of agreement.
