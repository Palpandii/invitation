// Edit wedding details here.
export const TARGET = new Date("2026-12-10T07:30:00+05:30"); // Muhurtham, IST

export const FAMILY = {
  groomParents: "Mr. N. Murugan & Mrs. M. Muneeswari",
  brideParents: "Mr. K. Marisamy & Mrs. M. Sundari",
  groomBrothers: "M. Arun, Trader & Investor · M. Bala, Founder & CEO, LENOTech",
};

export const VENUES = [
  { tag: "WEDDING", name: "Arulmigu Sri Subramaniya Swamy Temple", where: "Sathur", q: "Sri Subramaniya Swamy Temple Sathur" },
  { tag: "ENGAGEMENT", name: "T.M.S. Mandapam", where: "Near Thevar Statue, Mettamalai", q: "TMS Mandapam Mettamalai Thevar Silai" },
];

// How to reach Mettamalai by bus
export const BUS_ROUTES = [
  { from: "Sathur", to: "Sivakasi", stop: "Mettamalai" },
  { from: "Sivakasi", to: "Sathur", stop: "Mettamalai" },
];

// Photos — put your image files in the public/images/ folder with these exact names.
// Any photo that is missing shows an elegant placeholder instead.
export const PHOTOS = {
  poster: "/images/invitation-poster.jpg",
  groom: "/images/groom.jpg",
  bride: "/images/bride.jpg",
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],
};
