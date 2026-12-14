/* =====================================================================
   SITE SETTINGS for every page (index.html and crew-stays.html).
   Edit this file only. Leave a value as "" to hide it.
   ===================================================================== */
window.SITE = {
  metaPixelId: "1836443924169399", // Meta Pixel ID (also in the <noscript> line near the top of index.html and crew-stays.html)
  bookingUrl:  "https://www.wyndhamhotels.com/super-8/kingsland-georgia/super-8-kingsland-naval-base/overview",
  reviewsUrl:  "https://www.wyndhamhotels.com/super-8/kingsland-georgia/super-8-kingsland-naval-base/overview#review-rating-section",
  googleReviewsUrl: "https://www.google.com/travel/hotels/entity/ChoIm8a_sMfg7NGlARoNL2cvMTFjbjJqOHJqMRAB/reviews?utm_source=htls&ts=CAEaIAoCGgASGhIUCgcI6g8QCxgeEgcI6g8QDBgBGAEyAhAAKgkKBToDVVNEGgA",       // your Google Business "read reviews" link
  facebookUrl: "",            // e.g. "https://www.facebook.com/yourpage"
  email:       "guests@super8kingsland.com",
  phone:       "+19125769659",
  phoneLabel:  "+1 (912) 576-9659",

  logo:        "images/logo-horizontal.png",
  heroPhoto:   "images/exterior-front.jpg",
  heroPhotoAlt:"Aerial view of Super 8 by Wyndham Kingsland lobby, covered drive-up entrance and guest parking",

  rooms: {
    king: [
      { src: "images/king-1.jpg", alt: "King bed with red recliner chair and floor lamp in a King room at Super 8 Kingsland, GA" },
      { src: "images/king-2.jpg", alt: "King room at Super 8 Kingsland with flat-screen TV, work desk, microwave and window" },
      { src: "images/king-3.jpg", alt: "Wall-mounted flat-screen TV, desk, microwave, mini refrigerator and coffee maker in King room" },
      { src: "images/king-4.jpg", alt: "Granite vanity with sink, mirror and hairdryer in King room" },
      { src: "images/king-5.jpg", alt: "Bathroom with bathtub and marble-look walls in King room" }
    ],
    double: [
      { src: "images/double-1.jpg", alt: "Two full beds with beach photo headboards in a Double room at Super 8 Kingsland, GA" },
      { src: "images/double-2.jpg", alt: "Double room with two full beds, flat-screen TV, microwave and large window" },
      { src: "images/double-3.jpg", alt: "Granite vanity with lighted mirror and hairdryer in Double room" },
      { src: "images/double-4.jpg", alt: "Bathroom with bathtub, grab bar and marble-look walls in Double room" }
    ]
  },

  // Hotel facilities photo mosaic (first photo is shown largest)
  facilities: [
    { src: "images/pool.jpg",      title: "Outdoor pool",         text: "Seasonal, open in summer", alt: "Aerial view of the outdoor swimming pool and two-story guest building at Super 8 Kingsland" },
    { src: "images/lobby.jpg",     title: "Lobby & front desk",   text: "Bright lobby with seating",       alt: "Lobby with front desk, breakfast tables and lounge seating at Super 8 Kingsland" },
    { src: "images/breakfast.jpg", title: "Superstart breakfast", text: "Free coffee and breakfast items", alt: "Superstart breakfast room with tables and chairs" },
    { src: "images/laundry.jpg",   title: "Guest laundry",        text: "On-site washer and dryer",        pos: "center 18%",        alt: "On-site guest laundry room with washer and dryer" },
    { src: "images/atm.jpg",       title: "ATM & water station",  text: "Right in the lobby",              alt: "ATM and water cooler in the hotel lobby" },
    { src: "images/vending.jpg",   title: "Cold drinks",          text: "Vending machine on site",         alt: "Cold drinks vending machine at Super 8 Kingsland" }
  ],


  /* ---- Featured offer ("Offers for your stay", shown below Rooms) ----
     The card is shown ONLY when approved is true, the booking deadline hasn't
     passed, and the booking method is set up. Otherwise the card and its
     heading are hidden. Dates are YYYY-MM-DD. */
  featuredOffer: {
    approved:      false,           // set to true once the promotion is approved
    title:         "Stay 3 nights, save 10%",
    photo:         "images/king-1.jpg",
    photoAlt:      "King room with king bed, red recliner and floor lamp at Super 8 Kingsland, GA",
    description:   "Planning a longer trip through Kingsland? Stay three nights or more and save on your room.",
    bookBy:        "2027-01-31",    // offer is hidden automatically after this date
    stayFrom:      "2026-12-05",
    stayTo:        "2027-02-28",
    minNights:     3,
    roomTypes:     "King room and Two full beds room",
    terms:         "Sample terms. Replace with the approved terms. Subject to availability. Cannot be combined with other offers. Taxes and fees are extra.",
    bookingMethod: "call",          // "link" = Wyndham offer link below, "call" = front desk applies it
    bookingLink:   ""               // exact Wyndham link for this offer (needed when bookingMethod is "link")
  },

  /* ---- Crew & weekly stays page (crew-stays.html) ----
     endpoint: paste the form link from your form inbox or CRM (for example a
     Formspree form set to send to the hotel email). Until it is set, the page
     shows a "Call for a crew rate" button instead of the form. */
  crewQuote: {
    endpoint:    "",                // e.g. "https://formspree.io/f/abcdwxyz"
    extraFields: {},                // e.g. { access_key: "..." } for Web3Forms
    photo:       "images/pool.jpg", // large photo at the top of the crew page
    photoAlt:    "Two-story guest building, outdoor pool and free parking at Super 8 by Wyndham Kingsland, GA",
    photoPosition: "center 35%"
  },

  /* ---- "Arriving tonight?" photo (#arriving-tonight) ----
     Night photo is used first, then the day photo. With neither, the section is text-only. */
  arrivePhoto: {
    night:    "",
    day:      "images/exterior-front.jpg",
    alt:      "Super 8 by Wyndham Kingsland lobby entrance with the red Super 8 sign and covered drive-up check-in",
    position: "18% 60%"
  },

  reviews: [
    /* { quote: "Clean room and friendly staff.", name: "Guest name", source: "Wyndham", rating: 5, date: "Oct 2026" } */
  ]
};
