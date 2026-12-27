# HUSNIX website checks

Local production build, 27 December 2026

- Production build and source lint passed.
- Chrome and Edge opened 24 pages. No horizontal overflow was detected at 360, 390, 768, 1024 or 1440 CSS pixels. Chrome decoded the images in the initial page markup.
- On the homepage, open Products with the mobile menu or hover on desktop. The grouped panel appeared at all five widths. Escape closed it. The previous gallery URL redirected to /products/prompt-gallery.
- On Contact, submit an empty form to see required-field errors. With valid data, submit twice immediately, simulate a 503 response and retry with a 200 response. Both browsers made two requests total and reached /thank-you. The tests intercepted requests locally.
- The four product demos, Vista, Forge, EcoShop, Devixa and the personal portfolio returned HTTP 200. This checks the landing pages only.
- Lighthouse mobile homepage scores were 98 for performance and 100 each for accessibility, best practices and SEO. The four demo links passed the visible-label check after correction. Local results can differ from production.
- Before relying on enquiry notifications, confirm Netlify form detection, verified submissions, spam filtering and email delivery with an authorized live submission. Production settings and inbox delivery were outside this local test.
