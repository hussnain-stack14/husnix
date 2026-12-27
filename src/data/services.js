export const services = [
  {
    "name": "Custom Software Development",
    "shortName": "Custom Software",
    "slug": "custom-software",
    "deliverables": ["A shared order register","Stock adjustments with a change history","A reconciliation report for the first import"],
    "example": ["Almadina’s order flows","/studio-work/almadina-tarpal-house"],
    "icon": "Blocks",
    "capability": "Inventory, orders and accounting",
    "summary": "Replace repeated data entry with a shared record that follows an order from the first quote through stock adjustments and invoicing.",
    "question": "Two people edit separate stock sheets. Which one can the sales desk trust?",
    "steps": [
      [
        "Trace one transaction",
        "Walk through a sale with the people who enter it, fulfil it and reconcile it. Collect an anonymised example of a return too. Exceptions often reveal which numbers the current process hides."
      ],
      [
        "Define the rules",
        "Decide when stock is reserved, who can change a quantity and what a reversal should leave behind. A prototype lets staff try these decisions before data moves into a new system."
      ],
      [
        "Rehearse the switch",
        "Import a sample of existing records, flag duplicate item codes and reconcile opening quantities with the old ledger. Agree on a cutover checklist and a way back if totals differ."
      ]
    ],
    "check": "A partial return should adjust available stock once and preserve the original sale for review.",
    "path": "/studio-work",
    "related": "Explore the business software in Studio Work"
  },
  {
    "name": "Web Application Development",
    "shortName": "Web Applications",
    "slug": "web-applications",
    "deliverables": ["Responsive screens for one customer task","Local storage for interrupted sessions","A browser test for the main journey"],
    "example": ["Offline scoring in Crease","/products/crease"],
    "icon": "PanelsTopLeft",
    "capability": "Customer portals and browser tools",
    "summary": "Build tools people can use on a phone at the edge of a cricket pitch or on a laptop back at the office.",
    "question": "A user taps Save just as their connection disappears. What should the screen say?",
    "steps": [
      [
        "Map the critical task",
        "Pick one action a customer must finish. Sketch the empty, loading, saved and failed states together so every screen gives the user a clear next step."
      ],
      [
        "Choose where work lives",
        "For an offline scorer, a local record may be enough. For a shared booking, only the server can confirm availability. The interface should make that distinction visible."
      ],
      [
        "Test real interruptions",
        "Use a narrow viewport, keyboard navigation and a throttled connection. Interrupt a submission, retry it and check the final record as well as the message on screen."
      ]
    ],
    "check": "A failed submission keeps the user’s input, offers a retry and never shows an unconfirmed success.",
    "path": "/products/crease",
    "related": "See how Crease handles offline scoring"
  },
  {
    "name": "SaaS Product Development",
    "shortName": "SaaS Development",
    "slug": "saas-development",
    "deliverables": ["Workspace setup and invitations","A role and permissions matrix","Plan limits with billing event tests"],
    "example": ["Account design decisions","/insights/saas-architecture"],
    "icon": "CloudCog",
    "capability": "Workspaces, access and billing",
    "summary": "Turn a recurring service into a subscription product with clear account ownership, team roles and plan limits.",
    "question": "What happens to a team’s work when its owner leaves or its subscription changes?",
    "steps": [
      [
        "Define the workspace",
        "List which records belong to a person and which belong to their organisation. Sketch an invitation, an ownership transfer and removal of a team member."
      ],
      [
        "Connect plans to behaviour",
        "Write a small table of features, limits and exceptions. Decide what a downgrade means for existing records before implementing restrictions or payment events."
      ],
      [
        "Exercise the account lifecycle",
        "Test two organisations side by side. Check that a user who belongs to both sees the correct records when switching, then repeat the exercise after revoking access."
      ]
    ],
    "check": "A downgrade blocks new usage above the agreed limit while preserving access to existing work under the chosen plan rules.",
    "path": "/insights/saas-architecture",
    "related": "Read the guide to SaaS architecture"
  },
  {
    "name": "AI and Automation",
    "shortName": "AI & Automation",
    "slug": "ai-automation",
    "deliverables": ["A sample set with expected decisions","A review queue for uncertain matches","An error report comparing results with manual review"],
    "example": ["Search and curation in Promptix Gallery","/products/prompt-gallery"],
    "icon": "Sparkles",
    "capability": "Document review and routing",
    "summary": "Use automation to organise repetitive work while keeping decisions that need judgement with a named reviewer.",
    "question": "Which part of a busy inbox can a machine handle without making promises to customers?",
    "steps": [
      [
        "Establish a baseline",
        "Take a small set of approved, anonymised enquiries. Record how a person categorises each one, where it goes and which details they need to check."
      ],
      [
        "Separate rules from interpretation",
        "Use explicit rules for known identifiers and required fields. Reserve model assistance for ambiguous free text, such as suggesting the topic of a request."
      ],
      [
        "Design for correction",
        "Place the suggestion beside the source text. Let a reviewer correct the result or route an unclear case manually. Measure corrections and review time before expanding the pilot."
      ]
    ],
    "check": "An ambiguous request reaches a person with its original wording intact. No customer reply is sent automatically.",
    "path": "/insights/practical-ai-workflows",
    "related": "Read the guide to evaluating an AI pilot"
  },
  {
    "name": "Cloud and DevOps",
    "shortName": "Cloud & DevOps",
    "slug": "cloud-devops",
    "deliverables": ["A repeatable deployment pipeline","Health checks and alerts","A rollback guide tested on staging"],
    "example": ["A deployed storefront","/studio-work/almadina-tarpal-house"],
    "icon": "Cloud",
    "capability": "Deployment, monitoring and recovery",
    "summary": "Give releases a repeatable path from a reviewed change to a running application, with a recovery plan the operator can follow.",
    "question": "If the next release fails at startup, who can restore service and how?",
    "steps": [
      [
        "Inventory dependencies",
        "Document the application, scheduled tasks, database, configuration names and external services. Identify the checks that prove each critical dependency is available."
      ],
      [
        "Build a release path",
        "Run automated checks before publishing a versioned build. Deploy it to a test environment and exercise a representative task such as opening a saved order."
      ],
      [
        "Practise recovery",
        "Rehearse returning to a previous build. Check whether database changes remain compatible and document a separate restoration procedure where a code rollback is insufficient."
      ]
    ],
    "check": "A second operator can follow the release notes, identify the deployed version and recover a working test environment.",
    "path": "/studio-work",
    "related": "Find Forge-res and its automated testing workflow"
  },
  {
    "name": "API Integration",
    "shortName": "API Integration",
    "slug": "api-integration",
    "deliverables": ["A field map between both systems","Retry and duplicate handling","A log of failed deliveries and replay tests"],
    "example": ["Live updates in Smart Safar","/products/smart-safar"],
    "icon": "Waypoints",
    "capability": "Data exchange and live updates",
    "summary": "Connect applications so orders, status changes and location updates arrive with enough context to act on them.",
    "question": "A partner sends the same event twice. Should the customer see two orders?",
    "steps": [
      [
        "Agree on a contract",
        "Compare sample payloads with the receiving system. Map identifiers, units, timestamps and missing values. Name the system that owns each field when records disagree."
      ],
      [
        "Handle delivery failures",
        "Give incoming events stable identities. Define retry limits, record failures and decide how to handle an older update that arrives after a newer one."
      ],
      [
        "Verify the result",
        "Replay representative events in a test environment, including duplicates and delays. Compare source and destination records and document how an operator can resolve a mismatch."
      ]
    ],
    "check": "Replaying an order event leaves one order, and an older location update cannot replace a newer observation.",
    "path": "/products/smart-safar",
    "related": "Explore live location updates in Smart Safar"
  }
];

