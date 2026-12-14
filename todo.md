# TODO — DPI/PPI Calculator

## Preset & resolution improvements
- [x] 1. Custom resolution input as presets (user-added, stored in localStorage)
- [x] 2. More preset sources: toggle between Steam survey top-10 and common device list
- [x] 3. Common aspect-ratio helper chips (16:9, 16:10, 21:9, 3:2, 4:3) that fill resolution fields
- [ ] 4. Monitor size presets (24", 27", 32", 34" ultrawide) alongside device classes

## Calculation & results
- [ ] 5. Viewing-distance input → "sharp at arm's length?" verdict refinement (beyond device class)
- [ ] 6. Physical size in both cm and inches simultaneously in results table
- [ ] 7. Copy-results button (plain text summary of all computed values)
- [ ] 8. Show pixel dimensions of physical size when given PPI instead of resolution (PPI → resolution)

## Print DPI mode
- [ ] 9. Common paper-size presets (A4, A3, Letter, Legal, 10x15 cm)
- [ ] 10. Deep-link/print-mode tab as its own state in the shareable URL (#print,...)
- [ ] 11. "Good / acceptable / low" print quality thresholds per photo vs. text/document

## Share, links & persistence
- [ ] 12. Remember last used inputs (resolution, diagonal, unit) in localStorage
- [ ] 13. "Copy link" button next to the result instead of manual URL
- [ ] 14. Web Share API on mobile when available

## Accessibility & polish
- [ ] 15. aria-labels / live-region announcements for computed results
- [ ] 16. prefers-reduced-motion check for theme switch animation
- [ ] 17. Print stylesheet for the results card (people print their specs)
- [ ] 18. apple-touch-icon + PWA manifest so the page installs on phones (needs service worker)

## SEO & infra
- [ ] 19. JSON-LD structured data (WebApplication / Calculator schema)
- [ ] 20. Activate GoatCounter code at goatcounter.com/code/allanhal-dpi (currently inert)
- [ ] 21. GitHub Actions workflow running `node test.js` on push to main
- [ ] 22. i18n pass (English + German, given the sven.de heritage)
- [ ] 23. Refresh shot-desktop.png / shot-mobile.png after any visual change (used as og:image)

## Nice-to-haves / experiments
- [ ] 24. Compare mode: three screens instead of two
- [ ] 25. Sub-pixel / text-rendering explainer section ("what PPI do I actually need?")
- [ ] 26. Visual PPI comparison strip: same photo rendered at 100/163/300 PPI
- [ ] 27. Offline support audit once PWA manifest exists
