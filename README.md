# ORBELIA — Digital Bookstore

ORBELIA is the international bookstore; LUMORA is its publishing imprint. The site is bilingual (Spanish and English), responsive, and uses plain HTML, CSS, and JavaScript.

## Catalog status

The launch collection contains seven bilingual manuscripts published under LUMORA: a children's story, an alphabet activity book, a habit-building workbook, a personal-finance primer, a romance novella, a family mystery, and a twenty-recipe collection. The ORBELIA catalog displays their confirmed working titles and short descriptions.

The manuscripts are first editorial drafts. They still need human proofreading and production review before commercial publication. Prices, final cover art, ISBNs, and commercial terms have not been set.

## Current purchase flow

The seven existing Payhip links sell bilingual editions. The individual Spanish and English editions are listed as prepared and become purchasable only when their own Payhip product links are configured. Paid files must remain in Payhip, never in this public repository.

## Preview

Open `index.html` in a browser. No package installation or build step is required.

## Publish on Cloudflare Pages

The repository is prepared for a static Git deployment. In the Cloudflare dashboard:

1. Open **Workers & Pages** and choose **Create application** / **Pages**.
2. Choose **Import an existing Git repository** and authorize Cloudflare's GitHub integration if prompted.
3. Select `orbelialumora-byte/orbelia-digital-library` and the `main` production branch.
4. Set the build command to blank, the build output directory to `.`, and the root directory to `/` (the repository root).
5. Save and deploy. After the first successful deployment, Cloudflare will show the assigned `*.pages.dev` address. The project name determines that free subdomain; choose an available name during setup.
6. Check the production URL and confirm the latest commit appears under **Deployments**. Later pushes to `main` deploy automatically when the Git integration is active.

No custom domain is required to use the free `pages.dev` address. Cloudflare's current instructions are in [Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/) and [GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/).

## Deployment status

The repository is connected to GitHub and the latest commits are on `main`. Cloudflare account access and an active Pages project could not be verified from this workspace. Confirm the project in **Workers & Pages** and check **Deployments** after importing.

Contact: orbelialumora@gmail.com

## Category filters and reading samples

The catalog includes a bilingual category filter and short excerpts from the editorial drafts. Samples are configured in `catalog-enhancements.js`.

## Connect an edition to Payhip

In `catalog-enhancements.js`, add the public product URL to `editionPayhipLinks` using its book ID and language, for example `"01": {es: "https://payhip.com/b/REAL_ID"}`. Add only confirmed links for the corresponding language edition. The separate `payhipLinks` map contains the existing bilingual products. Payhip handles payment and delivery. Never commit paid files or credentials to this public repository.
