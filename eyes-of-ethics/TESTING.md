# Verification — 2026-11-27

This is an implementation and regression check record, not a full WCAG audit or a legal certification.

## Browser layout checks

Checked in Chromium using same-origin frames with these viewport sizes. Desktop scrollbar space reduces the content width by about 15px, so the smallest fixture provides approximately 305px of usable width. These are browser viewport simulations, not physical iPad/iPhone or Safari tests.

| Layout | Fixture size | Horizontal page overflow | Shoot columns |
| --- | --- | --- | --- |
| Small phone | 320 × 812 | None | 1 |
| Phone | 390 × 844 | None | 1 |
| Phone landscape | 844 × 390 | None | 2 |
| iPad portrait | 768 × 1024 | None | 2 |
| iPad landscape | 1024 × 768 | None | 2 |
| Laptop | 1366 × 768 | None | 3 |
| Desktop | 1920 × 1080 | None | 3 |

All fixtures exposed 20 gallery photographs and nine current, keyboard-reachable photo links, one per shoot. No loaded image resource was broken. The Services page also reflowed without horizontal overflow in the smallest fixture.

## Interaction checks passed

- Carousel Next updates only its own shoot and counter.
- ArrowRight on a focused photo moves to the next photo and keeps focus on that shoot's active image.
- Category filtering announces the visible shoot count.
- Enter opens the enlarged photograph.
- Close, Previous, and Next fit inside the viewer at a short landscape height of 390px; the dialog did not require internal scrolling in that check.
- Escape closes the viewer and restores focus to the current photo in its shoot.
- The skip link moves focus to the main content.
- Services and inquiry navigation reach the intended pages and section.
- The production form remains disabled while its endpoint is empty.
- In an isolated QA-only form, blank submission produced an error summary and marked the four required fields invalid.
- The error summary received focus, and its Email link moved focus to that input.
- Invalid email text produced a specific email error.
- A deliberately unreachable QA endpoint produced a delivery error and retained the entered name and message; the pending state cleared for retry.

No test message was sent to a real recipient. The QA files and reserved invalid endpoint are excluded from this package.

## Code and asset checks passed

- JavaScript syntax check with Node.
- HTML nesting, duplicate attributes, unique IDs, one h1 per page, form label targets, image sources/alternatives, and local link/fragment checks.
- Sitemap XML and structured data JSON parse.
- Custom domain file remains eyesofethics.com.
- All original optimized photograph exports are retained.
- CSS brace balance checked; responsive rules were exercised in the browser.

Primary text and controls were checked against the dark palette. Text/background contrast is approximately 17.56:1 for primary text on the page, 9.34:1 for muted text on panels, and 10.14:1 for purple buttons with dark text. The control border against a panel is approximately 4.27:1. These palette checks do not replace checking every rendered state.

## Remaining live checks

- Test Safari on an actual iPad and iPhone, including horizontal swipes, vertical scrolling, pinch zoom, and landscape orientation.
- Test with VoiceOver and another desktop screen reader such as NVDA.
- Check the final deployed site at 200% text resize and 400% browser zoom, and with increased text spacing and forced colors.
- Verify real inquiry acceptance and inbox delivery after the endpoint is configured. Also test provider validation, rate limits, spam controls, and error responses.
- Check approved Square checkout and scheduling flows, including confirmation and receipt pages, after those accounts are connected.
- Obtain an independent accessibility review of the complete deployed customer journey before claiming conformance.
