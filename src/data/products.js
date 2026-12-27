export const products = [
  {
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
    details: "Storefront demo | Catalogue and enquiries | Next.js, Express, MongoDB",
    name: "Almadina Tarpal House",
    slug: "almadina-tarpal-house",
    live: "https://almadina-tarpal.netlify.app/",
    repo: "https://github.com/hussnain-stack14/Almadina-tarpal-house-",
    category: "Retail & wholesale",
    screens: "almadina",
    imageAlt: "Almadina Tarpal House storefront on desktop, tablet and phone.",
    summary: "A tarpaulin storefront for transport operators, farms and industrial buyers. Customers can browse standard sizes, specify a custom cover or request a wholesale quote.",
    features: ["Product catalogue", "Custom orders", "Wholesale enquiries", "Order tracking"],
    question: "When does a buyer need a quote?",
    approach: "A standard cover can go straight into a basket. An unusual size or a bulk order needs a conversation about material, measurements and quantity. The Next.js storefront gives buyers separate paths for each, with an Express API and MongoDB behind the store.",
    cases: [
      ["Replace a truck cover", "A driver who knows the dimensions of a worn cover can browse the catalogue, check the available sizes and add a suitable replacement to the cart."],
      ["Cover a custom storage area", "A farm manager needs a cover for a space between two sheds. They can describe the intended use and supply measurements through the custom order page before agreeing on the material."],
      ["Plan a wholesale purchase", "A distributor needs several sizes for an upcoming delivery. The wholesale enquiry gives them a starting point for discussing quantities and pricing. Once an order is placed, they can check its progress through order tracking."]
    ],
    service: "custom-software",
    related: "Designing software for orders and inventory"
  },
  {
    details: "Web demo | Gallery and search | MongoDB, Express, React, Node.js",
    name: "Prompt Gallery",
    slug: "prompt-gallery",
    repo: "https://github.com/hussnain-stack14/PromptHub",
    live: "https://promptix-gallery.vercel.app/",
    category: "Image prompt gallery",
    image: "/products/prompix-gallery.png",
    imageAlt: "Prompt Gallery image collection across desktop, tablet and phone screens.",
    summary: "Browse image references alongside the prompts behind them. A separate admin panel gives the curator a place to maintain the collection.",
    features: ["Visual references", "Prompt text", "Admin panel"],
    question: "How do you describe a visual style?",
    approach: "A phrase like “soft studio light” can mean different things to two people. Pairing an image with its prompt gives them a shared example. Prompt Gallery focuses on discovery and curation. Creators can take an idea into their preferred image tool, where results will vary by model and settings.",
    cases: [
      ["Prepare a creative brief", "A designer finds a reference with the right lighting for a product shoot. They use its prompt to describe the angle, background and shadows they want in the brief."],
      ["Study how wording changes a result", "A creator starts with a gallery example, then changes a single phrase in an external image tool. Keeping the subject fixed makes it easier to compare two lighting treatments."],
      ["Maintain a focused collection", "A curator reviews similar references in the gallery and uses the admin panel to manage entries. The editorial goal is to give each example a distinct technique to teach."]
    ],
    service: "custom-software",
    related: "Designing tools for editors and curators"
  }
];
