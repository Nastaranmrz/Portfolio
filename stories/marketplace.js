window.STORIES = window.STORIES || {};
window.STORIES["marketplace"] = {
  tools: "Figma",
  live: "apps/marketplace/index.html",
  story: [
    { type: "stats", items: [
      { value: "Idea → MVP", label: "From a one-line idea to a dev-ready design" },
      { value: "2", label: "Sides designed: customer app & vendor panel" },
      { value: "3", label: "People on the core team" },
    ] },
    { title: "Overview",
      body: [
        "Phone stores lose touch with their customers once a sale is done, and big marketplaces take a cut of every order. The idea: give each store **its own branded app** (its logo and colours, free to use) so its customers come back to it for everything after the purchase.",
        "Customers install the app by scanning a QR code in the store. There they keep their **digital invoice and warranty**, book repairs, buy accessories and online subscriptions, and chat with the store. Each customer has a membership level (regular or VIP) with its own perks and discounts, plus a wallet for refunds.",
      ] },
    { type: "media", title: "Profile, home & update", note: "Completing the user profile, the home screen with offers and services, and the in-app update prompt.", items: [
      { img: "images/cs/marketplace/profile.jpg", label: "Profile", span: "third", bg: "none" },
      { img: "images/cs/marketplace/home.jpg", label: "Home", span: "third", bg: "none" },
      { img: "images/cs/marketplace/update.jpg", label: "Update", span: "third", bg: "none" },
    ] },
    { type: "media", title: "Welcome, membership & store front", note: "Onboarding, membership cards with their benefits, and a vendor’s store front.", items: [
      { img: "images/cs/marketplace/welcome.jpg", label: "Welcome", span: "third", bg: "none" },
      { img: "images/cs/marketplace/cards.jpg", label: "Membership Cards", span: "third", bg: "none" },
      { img: "images/cs/marketplace/store.jpg", label: "Store Front", span: "third", bg: "none" },
    ] },
    { title: "My role",
      body: ["I was the product designer on a three-person team, with the CEO as product owner and a senior designer leading the project. The brief was only a raw idea, so:"],
      list: [
        "**I defined most of the requirements myself**: I analysed the brief, listed the needs and set a deadline for each stage.",
        "**I designed the information architecture, user flows and wireframes**, and showed several alternatives in each review to weigh business value against technical effort.",
        "**I designed the visual identity and the full UI**, then handed it off to the developers and supported them through the build.",
        "**I prioritised the MVP scope**: what the app must have on day one, and what can wait.",
      ] },
    { title: "Outcome", body: ["**A complete, dev-ready MVP design for both sides of the product**: the customer app and the vendor panel. Development started on this design; the project was later paused for business reasons, so there are no launch numbers. The live prototype shows the designed flows."] },
  ],
};
