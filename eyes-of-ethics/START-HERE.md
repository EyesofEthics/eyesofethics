# Start here — Eyes of Ethics

This is the complete purple website folder. Its layout and photo stacks are preserved. It is not published automatically.

## Put the files in the right place

1. Unzip `Eyes-of-Ethics.zip` and open the `Eyes-of-Ethics` folder inside it.
2. Open the existing local folder that GitHub Desktop tracks for the `eyesofethics` repository.
3. Copy the **contents** of this downloaded folder into that repository folder. Do not place a second `Eyes-of-Ethics` folder inside the repository.
4. Keep your current `config.js` if you have already connected inquiries or Square on your computer. The included copy matches GitHub and has empty connection settings.
5. In the repository folder, open `Eyes-of-Ethics.code-workspace` in VS Code. It opens the project as a named workspace instead of an Untitled Workspace.
6. In GitHub Desktop, select the `eyesofethics` repository, review the changed files, enter a short commit summary, commit, and use **Push origin** when available.

**Check the repository's Code tab on GitHub:** `index.html`, `styles.css`, `site.js`, `config.js`, `assets`, and `services` should be visible immediately. You should not have to open another project folder to reach `index.html`.

## What works now

- The purple home page and grouped photo carousels.
- Mobile, tablet, laptop, and desktop layouts.
- Category filters, keyboard photo navigation, and the enlarged image viewer.
- The Services page, with its existing sample prices clearly marked as drafts.
- Form labels and accessible validation/error handling, ready for an inquiry endpoint.
- SEO metadata, canonical URLs, social sharing metadata, robots.txt, and an image sitemap.

## What still needs real account details

**Inquiry delivery:** create a form with Formspree or your chosen backend. Put its public HTTPS endpoint into `inquiryEndpoint` in `config.js`. Then push the change and send a test from the live domain. Confirm receipt in both the provider dashboard and Ethics's inbox.

**Square:** wait for Ethics's approved services and prices. Add real hosted Square checkout URLs to `quickOrders` when he is ready. Scheduling is a separate setup. This folder does not contain a working payment API server, live booking calendar, access tokens, or sandbox credentials.

Instructions and examples are in `README.md`. Test results and remaining accessibility checks are in `TESTING.md`.
