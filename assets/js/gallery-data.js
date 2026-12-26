/* =====================================================================
   GALLERY — ADD A NEW SERVICE HERE
   ---------------------------------------------------------------------
   One entry per service/event. Newest dates show first automatically.

   How to add a Sunday:
     1. Make a folder:  images/gallery/2027-01-03/
     2. Put that day's photos in it (JPG, ideally ~1600px wide).
     3. Upload the service video to YouTube (or Facebook) and copy its link.
     4. Copy the TEMPLATE below, paste it at the top of the list, fill it in.

   category:  "Sunday Service" | "Sunday School" | "Special Event" | "Youth"
              (any new word you use becomes a filter button automatically)
   videos:    YouTube links (watch?v=…, youtu.be/…, or /live/…)
   photos:    file paths; "alt" describes the photo for screen readers

   TEMPLATE ------------------------------------------------------------
   {
     date: "2027-01-03",
     title: "Sunday Service",
     category: "Sunday Service",
     description: "",
     videos: [ { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", title: "Full service" } ],
     photos: [
       { src: "images/gallery/2027-01-03/01.jpg", alt: "Congregation in worship" },
     ],
   },
   ---------------------------------------------------------------------

   Entries with date: "" show under "Date to be added" until you fill it in.
   ===================================================================== */

window.GALLERY = [
  {
    date: "",   // ← add the service date, e.g. "2025-09-07"
    title: "Sunday Service – Worship & the Word",
    category: "Sunday Service",
    description: "Praise, prayer and the preaching of the Word.",
    videos: [],  // ← paste the YouTube/Facebook link of this service here
    photos: [
      { src: "images/gallery/sunday-service/worship-in-song.jpg", alt: "Congregation worshipping in song" },
      { src: "images/gallery/sunday-service/joyful-praise.jpg", alt: "Members clapping in joyful praise" },
      { src: "images/gallery/sunday-service/singing-praise.jpg", alt: "Members singing praise with hands clapping" },
      { src: "images/gallery/sunday-service/hands-raised-in-worship.jpg", alt: "Members worshipping with hands raised" },
      { src: "images/gallery/sunday-service/quiet-moment-of-worship.jpg", alt: "A quiet moment of worship" },
      { src: "images/gallery/sunday-service/prayer-and-the-word.jpg", alt: "Congregation in prayer with an open Bible" },
      { src: "images/gallery/sunday-service/listening-to-the-word.jpg", alt: "Congregation listening attentively to the sermon" },
      { src: "images/gallery/sunday-service/standing-in-prayer.jpg", alt: "Members standing with heads bowed in prayer" },
    ],
  },
  {
    date: "",   // ← add the date these were taken, e.g. "2025-08-17"
    title: "Sunday School – Jesus Helps Us Grow",
    category: "Sunday School",
    description: "Our children learning, creating and praising God together.",
    videos: [],
    photos: [
      { src: "images/sunday-school/performance-jesus-helps-us-grow-1.jpg", alt: "Children performing with light sticks and shields under the 'Jesus Helps Us Grow' wall" },
      { src: "images/sunday-school/child-of-god-microphone-1.jpg", alt: "Children in 'I am a child of God' shirts sharing on the microphone" },
      { src: "images/sunday-school/showing-drawings.jpg", alt: "Smiling children holding up their 'God is Good' drawings" },
      { src: "images/sunday-school/colouring-closeup.jpg", alt: "A girl concentrating on her colouring" },
      { src: "images/sunday-school/crafts-table-1.jpg", alt: "Children drawing together at the craft table" },
      { src: "images/sunday-school/worship-with-praise-team.jpg", alt: "Children worshipping alongside the praise team" },
      { src: "images/sunday-school/crafts-table-3.jpg", alt: "Children working on paper crafts" },
      { src: "images/sunday-school/performance-jesus-helps-us-grow-2.jpg", alt: "Sunday School performance in front of the church" },
      { src: "images/sunday-school/child-of-god-microphone-2.jpg", alt: "A young boy speaking on the microphone with his Sunday School class" },
      { src: "images/sunday-school/crafts-table-2.jpg", alt: "Children smiling during craft time" },
    ],
  },
];
