/**
 * WORKORA Official Startup Website — Editable Site Configuration
 * ------------------------------------------------------------------
 * Update the values below once verified details are available.
 * Keep placeholders empty or marked clearly rather than inventing data.
 */
window.WORKORA_CONFIG = {
  brand: {
    name: "WORKORA",
    tagline: "AI Employees. Real Work. Better Business.",
    logoPath: "./assets/workora-logo.jpg",
    prototypeUrl: "https://workora-ai-ghvd.onrender.com/",
    location: "Ahmedabad, Gujarat, India",
    copyrightYear: 2026
  },

  contact: {
    // Replace null with your verified official email address, e.g. "hello@workora.example"
    officialEmail: null,
    officialEmailLabel: "[ADD OFFICIAL EMAIL]",

    // Replace null with your verified live domain, e.g. "https://workora.example"
    websiteUrl: null,
    websiteUrlLabel: "[ADD WEBSITE URL]",

    /**
     * Real Form Submission Endpoint
     * ----------------------------
     * Connect this form to a real backend or email service (such as Formspree,
     * Web3Forms, Basin, or your own Express/FastAPI endpoint).
     *
     * Example Formspree endpoint:
     *   contactFormEndpoint: "https://formspree.io/f/yourFormId"
     *
     * While left null, the form validates inputs accurately and does NOT
     * display a fake success message.
     */
    contactFormEndpoint: null,
    contactFormMethod: "POST"
  },

  social: [
    { id: "linkedin", label: "LinkedIn", url: null, placeholder: "Add LinkedIn URL" },
    { id: "x", label: "X (Twitter)", url: null, placeholder: "Add X URL" },
    { id: "instagram", label: "Instagram", url: null, placeholder: "Add Instagram URL" },
    { id: "youtube", label: "YouTube", url: null, placeholder: "Add YouTube URL" }
  ],

  founders: [
    {
      name: "Shubham Marakana",
      initials: "SM",
      role: "Co-Founder, WORKORA",
      photoPath: "./assets/founder-shubham.jpg?v=2",
      bioPlaceholder:
        "Verified founder biography to be added here. Share background, vision for WORKORA, and focus areas.",
      focusPlaceholder: "Add verified responsibilities and focus areas"
    },
    {
      name: "Darshan Vora",
      initials: "DV",
      role: "Co-Founder, WORKORA",
      photoPath: "./assets/founder-darshan.jpg",
      bioPlaceholder:
        "Verified founder biography to be added here. Share background, vision for WORKORA, and focus areas.",
      focusPlaceholder: "Add verified responsibilities and focus areas"
    }
  ]
};
