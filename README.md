# ORBELIA — Digital Bookstore

ORBELIA is the international bookstore; LUMORA is its publishing imprint. The site is bilingual (Spanish and English), responsive, and uses plain HTML, CSS, and JavaScript.

## Catalog status

The site contains seven editable editorial records, one for each launch category. The actual book titles, authors, descriptions, languages, prices, cover art, formats, and files were not present in the repository, so the records remain explicitly marked as pending. Update the `books` array in `script.js` when those details are confirmed.

## Current enquiry and delivery flow

Each book has a bilingual detail panel and an email enquiry link. The link opens a prefilled email to `orbelialumora@gmail.com` so the reader can request availability information.

This is a manual enquiry flow. It does not charge a customer, verify payment, issue a receipt, or deliver a protected download. There are no payment credentials or payment provider integrations in this repository. Do not put paid book files in this public repository: files committed here can be accessed by anyone. Add confirmed prices and book files only after choosing a payment and secure delivery process. For a zero-cost start, handle enquiries and fulfillment manually and provide the file privately only after payment is confirmed outside the site.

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
