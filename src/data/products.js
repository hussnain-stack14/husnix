export const products = [
  {
    status: "Independent product",
    problem: "A scorer can lose connectivity mid-over.",
    result: "I built the scoring interface and browser storage. On the same device, the scorer can keep recording deliveries offline and reopen a saved scorecard.",
    details: "Independent product | Scoring and offline storage | Next.js, IndexedDB",
    name: "Crease",
    slug: "crease",
    live: "https://creaseweb.com/app",
    category: "Cricket scoring & management",
    screens: "crease",
    imageAlt: "Crease cricket scoring dashboard on a laptop, tablet and phone.",
    summary: "Score a cricket match ball by ball, even offline. Keep team lists, player statistics and past scorecards together.",
    features: ["Live scoring", "Team rosters", "Match history", "Player statistics", "Scorecards"],
    question: "What happens when the signal drops mid-over?",
    approach: "Play carries on. Crease uses IndexedDB, a database in the browser, so a scorer can keep recording deliveries on the same device without a live connection. A scorer relying on local records should keep that browser’s site data intact.",
    cases: [
      ["Before the toss", "A club captain sets up the teams and checks player names against the day’s line-up. When two players share a surname, the scorer can settle which record to use before the first ball."],
      ["At the boundary", "The scorer records each delivery as it happens. If reception disappears in the seventh over, they can continue on the device in hand instead of reconstructing the over from memory."],
      ["After the match", "A coach opens the scorecard from match history and checks individual figures. For the next practice session, they can pick a specific innings to discuss with the player."]
    ],
    service: "web-applications",
    related: "Building web apps for unreliable connections"
  },
  {
    status: "University project",
    problem: "A timetable alone cannot show whether a bus is approaching.",
    result: "I connected the map to a Socket.IO feed. With a running feed, riders can follow successive bus positions without refreshing the page.",
    details: "Final-year project | Live tracking | Next.js, Express, MongoDB, Socket.IO",
    name: "Smart Safar",
    slug: "smart-safar",
    live: "https://smart-safar-fyp.vercel.app/",
    screens: "safar",
    imageAlt: "Smart Safar bus search and transit information for Faisalabad on a laptop, tablet and phone.",
    category: "Public transit tracking",
    summary: "Explore bus routes, check arrivals and follow live buses in Faisalabad. Smart Safar began as my final-year project.",
    features: ["Vehicle tracking", "Live updates", "Web interface"],
    question: "Where was the vehicle last seen?",
    approach: "Smart Safar pairs a Next.js interface with Express and MongoDB. Socket.IO carries location updates to the browser as they arrive. A position tells a rider where a vehicle was observed. Predicting an arrival time would also require route, traffic and timing data.",
    cases: [
      ["Before leaving home", "A commuter checks where a vehicle was last reported relative to their stop. The position gives them a reference point when deciding whether to start walking."],
      ["While waiting", "A student at a stop watches successive positions to see whether the vehicle is approaching. If the feed goes quiet, the last position alone cannot tell them whether the vehicle has stopped."],
      ["During a project demonstration", "A developer sends a sequence of test positions and watches the browser update without a reload. Pausing the feed helps demonstrate the difference between a fresh reading and a previous observation."]
    ],
    service: "api-integration",
    related: "Connecting a live data source to a web app"
  },
  {
    status: "Web demo",
    problem: "A reference image alone leaves the wording behind it unclear.",
    result: "I built a searchable gallery and a curator interface. The demo pairs each image with its prompt so creators can compare descriptions.",
    details: "Web demo | Gallery and search | MongoDB, Express, React, Node.js",
    name: "Promptix Gallery",
    slug: "prompt-gallery",
    repo: "https://github.com/hussnain-stack14/PromptHub",
    live: "https://promptix-gallery.vercel.app/",
    category: "Image prompt gallery",
    image: "/products/prompix-gallery.png",
    imageAlt: "Promptix Gallery image collection across desktop, tablet and phone screens.",
    summary: "Browse image references alongside the prompts behind them. A separate admin panel gives the curator a place to maintain the collection.",
    features: ["Visual references", "Prompt text", "Admin panel"],
    question: "How do you describe a visual style?",
    approach: "A phrase like “soft studio light” can mean different things to two people. Pairing an image with its prompt gives them a shared example. Promptix Gallery focuses on discovery and curation. Creators can take an idea into their preferred image tool, where results will vary by model and settings.",
    cases: [
      ["Prepare a creative brief", "A designer finds a reference with the right lighting for a product shoot. They use its prompt to describe the angle, background and shadows they want in the brief."],
      ["Study how wording changes a result", "A creator starts with a gallery example, then changes a single phrase in an external image tool. Keeping the subject fixed makes it easier to compare two lighting treatments."],
      ["Maintain a focused collection", "A curator reviews similar references in the gallery and uses the admin panel to manage entries. The editorial goal is to give each example a distinct technique to teach."]
    ],
    service: "custom-software",
    related: "Designing tools for editors and curators"
  }
];
