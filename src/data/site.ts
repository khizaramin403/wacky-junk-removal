export const site = {
  name: "Wacky Junk Removal",
  url: "https://www.wackyjunkremoval.com",
  phone: "254-581-5854",
  tel: "tel:+12545815854",
  sms: "sms:+12545815854",
  street: "1821 S 37th St",
  city: "Temple, TX 76504",
  hours: "8 am to 7 pm, 7 days a week",
  // Used for the live "open now" note. Hours are Temple, TX time.
  opens: 8,
  closes: 19,
  google: "https://share.google/PZkj6gtbBnChFaQAJ",
  facebook: "https://www.facebook.com/profile.php?id=61595188588471",
  instagram: "https://www.instagram.com/wackyjunkremoval/",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=1821+S+37th+St,+Temple,+TX+76504",
  map: "https://www.google.com/maps?q=1821+S+37th+St,+Temple,+TX+76504&z=12&output=embed",
  // Update these two from the Google listing now and then.
  rating: "5.0",
  reviewCount: 179,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/trailer-rental", label: "Trailer rental" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const smsWith = (body: string) =>
  `${site.sms}?&body=${encodeURIComponent(body)}`;
