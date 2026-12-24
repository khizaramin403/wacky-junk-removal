import raw from "./reviews.json";

export type Review = {
  name: string;
  localGuide: boolean;
  when: string;
  text: string;
  reply: string;
};
export const reviews: Review[] = raw;

export const reviewsBy = (...names: string[]) =>
  names.map((n) => {
    const r = reviews.find((x) => x.name === n);
    if (!r) throw new Error(`No review by ${n}`);
    return r;
  });

// Who mentions what, read by hand from reviews.json. Update when reviews change.
export const themes = [
  {
    label: "Fast or right on time",
    names: ["Christina Vega", "amanda browning", "Fred Cook", "Paula Villaluna", "Laura Sulak", "Yellow Snow", "Marquata Heinlein", "Ray Surovik", "H.C. W.", "Donna Waddill", "Scott Campbell", "Tommy Grinie", "Kyle Conley", "Haleigh Spray", "Maci Barnett"],
  },
  {
    label: "Would hire again or recommend",
    names: ["amanda browning", "Fred Cook", "Paula Villaluna", "Laura Sulak", "Michael Rincon", "Yellow Snow", "Ray Surovik", "Robert Rudnai", "Donna Waddill", "Scott Campbell", "Kristal Santos", "Kyle Conley", "Maci Barnett"],
  },
  {
    label: "Kind, friendly or polite",
    names: ["Christina Vega", "James Reedy", "Michael Rincon", "Yellow Snow", "Ray Surovik", "Robert Rudnai", "Donna Waddill", "Kristal Santos", "Kyle Conley", "Haleigh Spray", "Maci Barnett"],
  },
  {
    label: "Good price",
    names: ["amanda browning", "Robert Rudnai", "Scott Campbell", "Tommy Grinie", "Haleigh Spray"],
  },
];
