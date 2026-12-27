export const insights = [
  {
    slug: "smart-safar-location-updates",
    category: "Build notes",
    date: "27 Dec 2026",
    title: "When the bus stops moving on the map",
    summary: "In Smart Safar, a stationary marker could mean a bus is waiting at a stop or the location feed has gone quiet. How should a rider tell the difference?",
    heading: "What a location update can prove",
    sections: [
      ["Start with the last observation", "For my final-year project, I used Socket.IO to send bus positions to the browser. Each update answers one narrow question. Where was this bus when its position was recorded? A rider deciding when to leave home also needs to know how old that observation is."],
      ["Separate motion from freshness", "Imagine two buses at the same stop. One reports the same position every few seconds. The other sent a single reading five minutes ago. Their markers look identical. I would show the observation time alongside each marker and label stale readings so a rider can see the difference."],
      ["Test a quiet connection", "Replay a short trip with a pause at a stop. Keep sending the same coordinates, then interrupt the feed entirely. Check whether a rider can identify the interruption. On reconnect, replay an older message after a newer one and check that the marker stays at the latest known position."]
    ],
    path: "/products/smart-safar",
    related: "See the Smart Safar tracking workflow"
  },
  {
    "slug": "building-for-long-term-change",
    "category": "Software engineering",
    "title": "Designing for the second version",
    "summary": "A cricket scorecard looks simple until someone corrects a delivery from two overs ago. That change reveals a lot about how an application stores facts.",
    "heading": "Where does a correction belong?",
    "sections": [
      [
        "Keep the match on the device",
        "In Crease, I used IndexedDB so a scorer can record a ball without waiting for a network response. That choice makes the browser part of the storage system. Clearing site data can remove the record, and opening another device does not transfer the match. A useful first check is to disconnect, score an over, then reopen the scorecard in the same browser."
      ],
      [
        "Start with the awkward edit",
        "Imagine a scorer changes a four to a six. The batter’s total, the team score and the bowler’s figures all change. If each screen saves its own copy of the score, one missed update can leave three plausible answers. Ask which record you would trust to rebuild the others."
      ],
      [
        "Keep the event and the calculation separate",
        "One possible design stores the delivery and calculates the scorecard from the sequence of deliveries. The screen can cache totals for speed. A correction then has one clear path through the system, and the cache can be rebuilt from the underlying events."
      ],
      [
        "Write a test in the language of the game",
        "Record two singles and a four. Correct the four to a six. The total should move from six to eight while the number of legal deliveries stays at three. Run the same check after reopening the match. That last step reveals whether the edit was saved or merely painted on screen."
      ],
      [
        "Keep the first design small",
        "A complete event history costs storage and adds work to replay old data. A simple reference list might only need the current value. Use history where a correction affects multiple views or where someone genuinely needs to reconstruct the past."
      ]
    ],
    "path": "/products/crease",
    "related": "Explore the scoring workflow in Crease"
  },
  {
    "slug": "practical-ai-workflows",
    "category": "AI and automation",
    "title": "Is an AI pilot worth keeping?",
    "summary": "Consider an inbox where every request needs an owner. A useful pilot measures the effort it takes to get the message to the right person, including the work of correcting bad suggestions.",
    "heading": "Measure the whole task",
    "sections": [
      [
        "Define a useful result",
        "For an incoming support message, ask for one suggested queue and a short excerpt that explains the choice. Give the reviewer an option to leave it unassigned. A message about a failed payment and a missing receipt might reasonably need two teams."
      ],
      [
        "Build a comparison set",
        "Select approved examples covering frequent requests, rare exceptions and messages with incomplete information. Remove identifying details. Have reviewers agree on acceptable outcomes before testing. Keep a separate set of examples out of the prompt-writing process."
      ],
      [
        "Count the cost of being wrong",
        "Suppose manual routing takes 40 seconds and reviewing a suggestion takes 15. If one in five messages needs another two minutes of correction, the average rises to 39 seconds. A seemingly large time saving has fallen to one second per message, before operating costs."
      ],
      [
        "Choose a stopping rule",
        "Track review time, corrections and serious misroutes separately. A pilot may be worth keeping for routine requests while disputes stay with a human. If the reviewer cannot see why a suggestion was made, improve that step before expanding the trial."
      ]
    ],
    "path": "/services/ai-automation",
    "related": "Plan a review workflow"
  },
  {
    "slug": "saas-architecture",
    "category": "SaaS architecture",
    "title": "Designing the first shared workspace",
    "summary": "A consultant joins two customer accounts with the same email address. Which account owns a report they create? Answering that question early shapes the data model, interface and billing rules.",
    "heading": "One person, two organisations",
    "sections": [
      [
        "Separate identity from membership",
        "The consultant has one sign-in and two memberships. One organisation can make them an editor while the other grants read access. Keep the role on the membership. A single role attached to the person cannot express both relationships."
      ],
      [
        "Name the owner of each record",
        "Decide whether reports belong to their author or the workspace. If the workspace owns them, removing a member should leave reports available to the remaining team. Show the active workspace near the action that creates a report."
      ],
      [
        "Follow the work beyond the screen",
        "An export might run minutes after a user requests it. Carry the workspace identity into the job and check access before delivering the result. Decide what happens if the person leaves while the export is running."
      ],
      [
        "Test a handover",
        "Create a report in the first workspace, switch to the second and confirm that its list shows only its own reports. Transfer ownership of the first workspace, remove the consultant and confirm that the new owner can still open the original report. This scenario makes a useful release check."
      ]
    ],
    "path": "/services/saas-development",
    "related": "Explore SaaS development"
  }
];

export function byline(article) {
  const words = article.sections.flat().join(" ").trim().split(/\s+/).length;
  return "Hussnain Ali | " + (article.date || "23 Dec 2026") + " | " + Math.ceil(words / 220) + " min read";
}
