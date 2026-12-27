const github = "https://github.com/hussnain-stack14/";

export const work = [
  {
    name: "Vista",
    category: "Real estate demo | Next.js, React Three Fiber, GSAP",
    image: "vista.jpg",
    alt: "Vista property listings and a mobile walkthrough of a modern residence.",
    copy: "A buyer can move from a broad view of a home to a closer look at its exterior. The design pairs large architectural photographs with compact property details for comparing residences.",
    url: "https://vista-red.vercel.app/",
    repo: github + "vista-real-estate"
  },
  {
    group: "University projects",
    name: "Forge-res",
    category: "Restaurant · University project | Next.js, Playwright, Newman",
    image: "forge.jpg",
    alt: "Forge burger menu across desktop, tablet and mobile layouts.",
    copy: "The burger menu gives each item a clear visual identity on a small screen. The engineering work pairs Playwright browser tests with Newman API checks in the release pipeline.",
    url: "https://forge-smash.vercel.app/",
    repo: github + "Forge-res"
  },
  {
    name: "Cafe Nova",
    category: "Hospitality demo | Next.js, Tailwind CSS",
    image: "cafe-nova.jpg",
    alt: "Cafe Nova exterior, dining room and phone walkthrough design.",
    copy: "Someone choosing a place to meet friends wants a sense of the room as well as the menu. The design puts the venue, food options and visit information within reach of a phone user.",
    url: github + "CafeNova"
  },
  {
    group: "Concepts",
    name: "Delaqua",
    category: "Salon · Design study",
    image: "delaqua.jpg",
    alt: "Delaqua salon service menu, hair gallery and appointment call to action.",
    copy: "A salon visitor can look through examples of previous styles, compare starting prices and find the next step for an appointment. The mobile layout keeps the booking option close to the gallery."
  },
  {
    name: "Devixa",
    category: "Publishing demo · Next.js",
    image: "devixa.png",
    alt: "Devixa article grid and a technical post displayed on a phone.",
    copy: "Developers can scan article titles and reading times before choosing a tutorial. Each post has its own address, so a reader can share one guide directly with a teammate.",
    url: "https://devixa-blog.netlify.app/"
  },
  {
    name: "EcoShop",
    category: "E-commerce demo",
    image: "ecoshop.png",
    alt: "EcoShop product catalogue, category filters and cap detail view.",
    copy: "A shopper with a budget can narrow the catalogue by price and category, compare items side by side and open a product for a closer look. On a phone the product takes priority over the filter panel.",
    url: "https://echoshop-six.vercel.app/"
  },
  {
    name: "Hot Saucy Pizza Kitchen",
    category: "Food ordering demo",
    image: "hot-saucy.jpg",
    alt: "Pizza menu organised by size with a WhatsApp order button.",
    copy: "A group choosing dinner can compare prices across pizza sizes before opening WhatsApp to place an order. A category selector shortens the path to sides and drinks on mobile.",
    url: github + "hot-saucy-food"
  },

];

export const concepts = [
  {
    name: "Point of sale",
    category: "Interface example",
    image: "pos.jpg",
    alt: "Sample sales dashboard with stock levels, recent transactions and phone reports.",
    copy: "A cashier needs quick access to a new sale. A manager needs to see which items are running low. These layouts illustrate how the same store can present a different starting point for each task. All figures shown are illustrative."
  },
  {
    name: "Business website",
    category: "Interface example",
    image: "business.jpg",
    alt: "Dark business landing page with a service overview and enquiry section.",
    copy: "A visitor arriving from a referral has two immediate questions. Does this business offer the service I need, and how can I get in touch? This layout leads from a short introduction through the service list to an enquiry."
  }
];

export const almadina = {
  status: "Storefront demo",
  problem: "A single checkout flow cannot capture every custom size or bulk order.",
  result: "I built separate paths for catalogue purchases, custom covers and wholesale quotes. The storefront demonstrates how buyers can specify measurements before asking for a price.",
  role: "Catalogue and enquiries",
    stack: ["Next.js","Express","MongoDB"],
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
};
