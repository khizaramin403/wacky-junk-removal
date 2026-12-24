export type Service = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  items: string[];
  photos: number[];
  reviewers: string[];
};

export const services: Service[] = [
  {
    slug: "clean-outs",
    name: "House and garage clean-outs",
    short: "Whole houses, garages, storage units, and whatever you can't take when you move.",
    intro:
      "Point at what goes and we carry it out, load it and haul it away. Trash and dumping are included in the service.",
    items: ["House clean-outs", "Garage clean-outs", "Storage unit clean-outs", "Moving leftovers", "Trash hauling", "Boxes and clutter"],
    photos: [38, 41, 20, 45],
    reviewers: ["Kyle Conley", "Laura Sulak"],
  },
  {
    slug: "furniture-and-mattresses",
    name: "Furniture and mattresses",
    short: "Couches, beds, dressers and the armchair nobody wants.",
    intro:
      "Heavy, awkward furniture is what the crew and trailer are for. Curbside and contactless pickup are available too.",
    items: ["Couch pickups", "Bed and mattress disposal", "Dresser haul-away", "Furniture disposal", "Curbside pickup"],
    photos: [16, 34, 13, 6],
    reviewers: ["amanda browning", "Kristal Santos"],
  },
  {
    slug: "appliances-and-hot-tubs",
    name: "Appliances and hot tubs",
    short: "Fridges, freezers, washers, dryers, water heaters and hot tubs.",
    intro:
      "Old appliances and hot tubs are hard to move and harder to get rid of. We do both parts for you.",
    items: ["Appliance disposal", "Refrigerators and freezers", "Washers and dryers", "Water heaters", "Hot tub removal"],
    photos: [14, 42, 44, 18],
    reviewers: ["Ray Surovik", "H.C. W."],
  },
  {
    slug: "shed-demolition",
    name: "Shed demolition",
    short: "We take down old sheds and outbuildings, then haul off every board.",
    intro:
      "We knock the shed or outbuilding down and remove what's left, so you get the space back.",
    items: ["Old shed demolition", "Outbuilding demolition", "Collapsed sheds", "Lumber and siding haul-away"],
    photos: [33, 19, 25, 15],
    reviewers: ["Fred Cook", "Scott Campbell"],
  },
  {
    slug: "yard-and-construction-debris",
    name: "Yard and construction debris",
    short: "Brush, drywall, siding, carpet and torn-out flooring.",
    intro:
      "If the back yard is a mess or the remodel left a pile, we load it and take it to the dump.",
    items: ["Yard debris clean-up", "New construction debris", "Wood flooring piles", "Carpet pickup", "Brush and branches"],
    photos: [22, 10, 9, 27],
    reviewers: ["Yellow Snow", "Scott Campbell"],
  },
  {
    slug: "landlords-and-realtors",
    name: "Landlords and realtors",
    short: "Eviction haul-aways and clean-ups between tenants or before a sale.",
    intro:
      "Did a tenant leave junk on your property? We clear it out so you can get it ready to rent or sell.",
    items: ["Eviction haul-away", "Property management clean-ups", "Realtor clean-outs", "Curbside and contactless service"],
    photos: [24, 11, 43, 40],
    reviewers: ["Laura Sulak", "Robert Rudnai"],
  },
];
