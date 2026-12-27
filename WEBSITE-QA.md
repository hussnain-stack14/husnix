# HUSNIX website checks

Local production build, 27 December 2026

- The production build passed. Chrome and Edge exercised 25 routes at 320, 375, 390, 768, 901, 1024, 1363 and 1440 CSS pixels. A separate Chrome sweep found no horizontal overflow. These were desktop browser viewports.
- Open Products from the mobile menu or hover on desktop. Escape closes the panel. With reduced motion enabled, the artwork starts paused. Next changes Orbit to Helix. View selected work lands just below the header.
- Open Crease, switch to Phone and press Escape. Focus returned to the preview trigger. Blocking the Promptix Gallery screenshot produced a retry button that recovered when the image was available again.
- Start a project on each service page. All six links preselected their service. The catch-all choice and the brief FAQ worked.
- On Contact, an empty submission exposed required-field errors. With valid data, submitting twice immediately, simulating a 503 and retrying with a 200 produced two requests and the thank-you page. Requests were intercepted locally. A separate local check of the Netlify handler rejected a short description and forwarded a valid one to a stub.
- The mobile Lighthouse homepage run scored 94 for performance and 100 each for accessibility, best practices and SEO. These are lab scores.
- Live form processing, spam filtering, email delivery, physical devices and field performance remain unverified.
