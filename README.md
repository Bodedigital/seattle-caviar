# Seattle Caviar homepage study

Private working source for the Seattle Caviar design study. The starting point is version 25 of the existing interactive prototype (source snapshot f0b91b9), not the live Shopify theme. Nothing in this repo changes the storefront.

## Run

Use Node.js 20 or later. No dependencies are required.

```sh
npm run dev
npm run build
```

Open http://localhost:3000. The homepage study is `dist/index.html`; `dist/home-comp/interactive.html` holds the separate interactive comp. Other studies are kept intact. The checked-in `dist/` directory is the editable static source here, not an ignored build artifact.

## v0

Import this private GitHub repo into v0. Start in a new branch. Preserve the current homepage markup, responsive styles, fish motion, art, and existing storefront links unless a change is requested. Fonts included are the study's open-license stand-ins, not the commercial typefaces used in the design PDF.

This is a preview only. Do not connect it to the live Shopify store, checkout, or production domain without a separate review.
