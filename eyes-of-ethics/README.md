# Eyes of Ethics

Buildless HTML, CSS, and JavaScript for GitHub Pages and eyesofethics.com. Begin with `START-HERE.md` for folder placement and publishing. The website retains the purple hero, stacked shoot cards, services, inquiry area, and checkout area.

## Files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Homepage, grouped photographs, sessions, inquiry, and image viewer |
| `styles.css` | Purple colors, responsive layout, focus styling, forms, and reduced-motion support |
| `site.js` | Isolated initialization for the portfolio, checkout links, and inquiry handling |
| `config.js` | Public inquiry endpoint and approved Square checkout links |
| `assets/` | Original optimized WebP exports at 600px and 1440px widths |
| `services/services.html` | Existing Services page and draft price list |
| `services/index.html` | Matching page for visitors opening `/services/` |
| `robots.txt`, `sitemap.xml` | Crawler instructions and homepage image sitemap |
| `CNAME` | GitHub Pages custom domain, eyesofethics.com |
| `Eyes-of-Ethics.code-workspace` | Named VS Code workspace using relative folder paths |
| `TESTING.md` | Actual checks completed and remaining live-site verification |

## Responsive behavior

The same HTML adapts to the available width; no separate mobile website is needed. Wide screens display three shoot stacks per row, tablet and compact laptop widths display two, and narrow screens display one. The inquiry switches to a spacious single-column section at 64rem and below; individual fields stack at 34rem and below. The hero adapts to narrow screens and short laptop viewports. No orientation is locked, and browser zoom is not disabled.

## Shoot groupings

Grouping is provisional, based on matching subjects, outfits, and settings. Confirm the shoot boundaries with Ethics before publishing, especially Community moments and Convention portraits. Every supplied photograph is included once in the gallery. The same two editorial photographs also remain in the hero.

| Shoot | Photos | Source names |
| --- | --- | --- |
| Blue hour | 2 | DSC06698, DSC06768 |
| Studio portraits | 3 | ash1, ash2, ash4 |
| Vintage lounge | 4 | IMG_0804, IMG_0849, IMG_0892, IMG_0922 |
| Convention portraits | 5 | IMG_8602, IMG_8621, IMG_8712, IMG_8732, IMG_8764 |
| Community moments | 2 | IMG_4020, IMG_5993 |
| On stage | 1 | IMG_2358 |
| In character | 1 | IMG_1599 |
| Hard light | 1 | IMG_4304 |
| The proposal | 1 | IMG00094 |

The client preference is 3–5 images per complete shoot. Smaller groups are intentionally visible until more photos arrive; unrelated shoots were not merged to reach a count.

## Add photographs

1. Export a thumbnail around 600px wide and a larger preview around 1440px wide as WebP. Keep full-resolution originals outside this public website.
2. Place both exports in `assets`.
3. Find the correct shoot's `photo-stack` in `index.html`. Copy one complete `shoot-photo` link inside that stack, then update its large image link, thumbnail source, responsive source list, dimensions, alternative text, and accessible link label.
4. Update the photo counts in that shoot's link labels and its initial counter. JavaScript discovers the links automatically.
5. For a new shoot, copy a complete `article.shoot`, give its heading a unique ID, update `aria-labelledby`, category, text, and button names. Aim for 3–5 related photographs.
6. Add new large image URLs to the homepage entry in `sitemap.xml`.

## Connect inquiry delivery

The form remains visible while no delivery endpoint is configured. Its Send inquiry button is disabled and a notice explains that online submission is coming soon. The site never claims an unconfigured inquiry was sent.

For Formspree:

1. Create the account in Ethics's ownership and verify the receiving email.
2. Create a form named Eyes of Ethics Inquiries and set the Target Email.
3. In Integration, copy the complete form endpoint URL.
4. Replace the empty `inquiryEndpoint` value in `config.js` with that URL. Save, commit, and push.
5. Test missing required fields and an invalid email. Then submit a real test from eyesofethics.com and confirm the message arrives with all fields.
6. Review the provider's spam protection and allowed-domain settings. If enabling a challenge, confirm it works with your AJAX form and test its accessibility too.

Only the public endpoint goes in the frontend. A custom endpoint must accept a multipart POST, allow the deployed site's origin, and return a successful JSON response containing `ok: true` after it confirms acceptance. Errors may return an `errors` array containing `field` and `message`. The browser retains input on a delivery failure and allows retrying. Implement server-side validation, spam protection, and safe email delivery in a custom backend; frontend validation is not a security boundary.

Example only — replace with the actual endpoint from his account:

```js
inquiryEndpoint: 'https://formspree.io/f/HIS_ACTUAL_FORM_ID',
```

https://help.formspree.io/articles/building-your-form/building-an-html-form/

## Square and scheduling

Wait for his approved prices before creating offers. A hosted Square payment link does not need a custom payment API on this website. Add approved offers to `quickOrders` as objects with `label`, optional `description`, and `url`. Supported hosts are `square.link` and `checkout.square.site`.

```js
quickOrders: [
    {
        label: 'Approved offer name',
        description: 'Approved inclusions and price',
        url: 'https://square.link/u/HIS_REAL_PAYMENT_LINK',
    },
],
```

A payment does not automatically reserve a shoot date. Configure scheduling separately once the service durations, availability, and booking policies are approved. Keep access tokens and payment-processing credentials in a backend, never in this public folder. This delivery does not complete Square Sandbox testing or create a payment API server.

## Services and sample prices

The existing draft prices have not been changed. They remain labeled Sample rates for review. After editing `services/services.html`, copy its updated contents into `services/index.html` too so both existing URLs stay consistent.

Both pages intentionally retain `noindex` while prices are drafts. After approval, remove that meta tag from both pages and add the canonical Services URL to the sitemap. Review service descriptions, delivery promises, and image counts with Ethics before publishing them as final offers.

## SEO included and next steps

The home page includes an Orlando portrait and event photography title, descriptive summary, visible Orlando / Central Florida service area, canonical URL, social sharing metadata, and basic Organization structured data. No reviews, address, or phone number were invented. Images have descriptions, responsive sources, dimensions, and lazy loading in the gallery; the main hero image has high fetch priority. All shoot photographs are present in the HTML and image sitemap.

After publishing:

1. Verify eyesofethics.com in Google Search Console and submit `sitemap.xml`. Inspect the homepage for indexing.
2. Complete his eligible Google Business Profile with accurate business details and real client reviews.
3. Publish approved service descriptions and meaningful shoot stories with real locations and details, then add their canonical URLs to the sitemap.
4. Check the deployed site in PageSpeed Insights and monitor Search Console for indexing errors and useful search queries.

These are SEO foundations; they do not guarantee a search position or indexing.

https://developers.google.com/search/docs/fundamentals/seo-starter-guide
https://developers.google.com/search/docs/appearance/google-images
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
https://support.google.com/business/answer/7091

## Accessibility

WCAG 2.2 AA is the implementation target, not a certification or legal guarantee. The site includes semantic sections and headings, a skip link, visible focus, high-contrast text, descriptive photo alternatives and link names, keyboard carousel controls, native modal focus containment, focus return, live photo counts, labeled fields, text error summaries, inline field errors, and retained input after a failed submission. Carousels do not move automatically. The site honors reduced motion and does not disable zoom.

Read `TESTING.md` for the checks actually performed. Test the final deployed inquiry, scheduling, and Square experience with assistive technology after those connections exist; a complete booking process includes its third-party pages. Maintain accessibility as photos, content, or providers change.

https://www.w3.org/TR/WCAG22/
https://www.w3.org/WAI/tutorials/carousels/
https://www.ada.gov/resources/web-guidance/
