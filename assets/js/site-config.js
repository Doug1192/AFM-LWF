/* =====================================================================
   CHURCH DETAILS — EDIT THIS FILE
   ---------------------------------------------------------------------
   Everything that changes (times, Zoom, address, social links) lives
   here, so you only edit ONE place and every page updates.

   • Leave a value as "" (empty) and the site shows "To be confirmed".
   • Social links: paste the full URL. Empty ones are hidden.
   ===================================================================== */

window.SITE = {
  name: "Apostolic Faith Mission – Living Word Fellowship",
  shortName: "AFM-LWF",
  tagline: "A Spirit-filled family in Missouri",

  leaders: {
    pastor: "Pastor Richard Matarise",
    firstLady: "First Lady Eugene Matarise",
  },

  /* ---------- Where we meet ---------- */
  address: {
    street: "11400 Old Cabin Road",
    city: "Creve Coeur",
    state: "MO",
    zip: "63141",
  },

  /* ---------- In-person services (add or remove rows) ---------- */
  services: [
    { day: "Sunday", name: "Sunday Service", time: "10:00 AM – 12:00 PM" },
    { day: "Sunday", name: "Sunday School (Kids)", time: "10:00 AM – 12:00 PM" },
  ],

  /* ---------- Weekly Zoom meeting(s) ---------- */
  zoom: [
    {
      name: "Join us online",
      day: "",          // e.g. "Wednesday"
      time: "",         // e.g. "7:00 PM Central"
      link: "https://zoom.us/j/93844112154",  // full Zoom invite link
      meetingId: "938 4411 2154",
      passcode: "870289",  // leave empty if you prefer to share it privately
    },
  ],

  /* ---------- Contact ---------- */
  contact: {
    phone: "+1 (314) 685-7499",
    phoneLabel: "Counselling & Prayer Line",
    email: "",          // e.g. "info@afmlwf.org"
  },

  /* ---------- Social media (full URLs; empty = hidden) ---------- */
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61573853428576",
    youtube: "",
    instagram: "https://www.instagram.com/afm_lwf_usa/",
    tiktok: "",
    whatsapp: "",       // e.g. a WhatsApp channel or group invite link
  },
};
