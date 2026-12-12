window.STORIES = window.STORIES || {};
window.STORIES["admin-panel"] = {
  tools: "Figma",
  live: "apps/admin-panel/index.html",
  story: [
    { type: "stats", items: [
      { value: "3", label: "Key panel screens" },
      { value: "Web", label: "Desktop admin for vendors" },
    ] },
    { title: "Overview",
      body: [
        "The vendor side of a white-label after-sales app for phone stores. A store owner needs one place to run their own app: services and products, customers and their membership levels, and chats. **Every change shows up straight away in the customer app.**",
      ] },
    { title: "My role",
      body: [
        "I designed the vendor panel alongside the customer app, on the same three-person team:",
      ],
      list: [
        "**I mapped what a store owner needs day to day**: services, products, customers, membership levels and chats.",
        "**I designed the information architecture and flows**, so each task takes as few steps as possible.",
        "**I designed the full UI** in the same visual language as the customer app, and handed it off to the developers.",
      ] },
    { type: "media", title: "Customer management", note: "All customers in one table — service level, mobile number and last purchase, with quick view and edit actions.", items: [
      { img: "images/cs/admin-panel/customers.jpg", label: "Customer management", bg: "none" },
    ] },
    { type: "media", title: "Customer profile", note: "A single customer’s details, current orders and activity history.", items: [
      { img: "images/cs/admin-panel/customer-profile.jpg", label: "Customer profile", bg: "none" },
    ] },
    { type: "media", title: "Chat list", note: "Conversations between the vendor and their customers.", items: [
      { img: "images/cs/admin-panel/chat.jpg", label: "Chat list", bg: "none" },
    ] },
    { title: "Outcome",
      body: [
        "**A complete, dev-ready design for the vendor side of the MVP.** As with the customer app, development started and the project was later paused for business reasons. The live prototype shows the main screens.",
      ] },
  ],
};
