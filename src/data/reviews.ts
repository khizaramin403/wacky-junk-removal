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
