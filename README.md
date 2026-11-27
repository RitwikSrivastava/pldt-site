# PLDT EDS site

AEM-authorable PLDT Fiber Prepaid campaign built with Edge Delivery Services.

## Power Week campaign

- AEM page: `/content/pldt-site/fiber-prepaid-power-week`
- EDS route: `/fiber-prepaid-power-week`
- Dedicated header/footer pages: `/content/pldt-site/power-week-nav` and
  `/content/pldt-site/power-week-footer`. The existing homepage, navigation and
  footer content are unchanged.
- Assets: `/content/dam/pldt-site/power-week-*`, sourced from
  [PLDT Home Fiber Prepaid](https://pldthome.com/fiberprepaid) and marked Approved
  in AEM Assets.

The page uses Campaign Hero, Campaign Cards, Plan Options and FAQ Accordion
blocks. All campaign copy, asset references, prices, validity periods, badges,
FAQs and links are authored in AEM. Campaign Cards use the Benefits, How to Avail
or Promo Mechanics section styles. Add these blocks through Universal Editor.
The Campaign Hero enables the page-scoped PLDT theme and dedicated header/footer.
Plan Options group offers by speed, initially selecting 100 Mbps when available,
otherwise the lowest authored speed. Each offer has speed, days, PHP price and
an optional featured badge. Featured does not imply the lowest daily price.

`tools/power-week-content.mjs` contains the initial Sling JSON page content for
the campaign and its header/footer. It contains no credentials and performs no
remote writes. Changes to this seed do not update AEM automatically.

After editing block models, run `npm run build:json` and include the generated
component registries with the code. Push the code before opening the new blocks
in the hosted Universal Editor. Preview the three authored pages through the
existing AEM/EDS integration; public publishing remains a separate action.

This is an English-only demonstration based on the supplied mockup. Prices,
dates and campaign claims are illustrative and visibly labelled as such.
Application and load links lead to official PLDT channels. The original
mockup's plan/language switches and developer annotations are not included.

## Environments
- Preview: https://main--pldt-site--ritwiksrivastava.aem.page/
- Live: https://main--pldt-site--ritwiksrivastava.aem.live/

## Documentation

Before using the aem-boilerplate, we recommend you to go through the documentation on [www.aem.live](https://www.aem.live/docs/), more specifically:
1. [AEM Authoring](https://www.aem.live/docs/aem-authoring)
2. [Universal Editor Tutorial](https://www.aem.live/developer/ue-tutorial)
3. [Component Model Definitions](https://www.aem.live/developer/component-model-definitions)
4. [Authoring Path Mapping](https://www.aem.live/developer/authoring-path-mapping)

## Prerequisites

- nodejs 20 or newer
- AEM Cloud Service release 2026.4 or newer

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```
