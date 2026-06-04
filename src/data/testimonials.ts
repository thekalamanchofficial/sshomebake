export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  source: string;
  verified: boolean;
}

/**
 * Aggregate rating verified from magicpin (5.0, 891 ratings).
 * Individual review text marked [PLACEHOLDER] until imported from Google/Instagram.
 */
export const aggregateRating = {
  value: 5.0,
  count: 891,
  source: "magicpin",
  url: "https://magicpin.in/Bangalore/Munnekollal/Restaurant/Ss-Home-Bake/store/197615c",
};

export const testimonials: Testimonial[] = [
  {
    id: "agg-1",
    name: "magicpin community",
    rating: 5,
    review:
      "5.0 average from 891+ online ratings on magicpin for SS HOME BAKE, Munnekollal — customers consistently rate the bakery highly.",
    source: "magicpin (aggregate)",
    verified: true,
  },
  {
    id: "ph-1",
    name: "[Customer name — PLACEHOLDER]",
    rating: 5,
    review:
      "[PLACEHOLDER] Import verbatim review from Google Business Profile or Instagram.",
    source: "Google / Instagram",
    verified: false,
  },
  {
    id: "ph-2",
    name: "[Customer name — PLACEHOLDER]",
    rating: 5,
    review:
      "[PLACEHOLDER] Theme cake / birthday cake praise from social reviews.",
    source: "Google / Instagram",
    verified: false,
  },
  {
    id: "ph-3",
    name: "[Customer name — PLACEHOLDER]",
    rating: 5,
    review:
      "[PLACEHOLDER] Cupcakes, donuts, or cookies feedback from reviews.",
    source: "Facebook / YouTube",
    verified: false,
  },
];
