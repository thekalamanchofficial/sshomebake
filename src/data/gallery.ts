export type CakeCategory =
  | "Birthday Cakes"
  | "Kids Theme Cakes"
  | "Anniversary Cakes"
  | "Wedding Cakes"
  | "Corporate Cakes"
  | "Eggless Cakes"
  | "Specialty Cakes"
  | "Other";

export interface GalleryImage {
  id: string;
  title: string;
  category: CakeCategory;
  src: string;
  alt: string;
  weight?: string;
  flavor?: string;
  isPlaceholder: boolean;
  featured?: boolean;
}

/** Replace placeholder URLs with brand photos in /public/images/ */
export const galleryImages: GalleryImage[] = [
  {
    id: "bday-1",
    title: "Classic Birthday Celebration",
    category: "Birthday Cakes",
    src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    alt: "SS HOME BAKE style birthday cake with candles — placeholder until brand photo added",
    weight: "[PLACEHOLDER]",
    flavor: "Chocolate",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "bday-2",
    title: "Floral Birthday Cake",
    category: "Birthday Cakes",
    src: "https://images.unsplash.com/photo-1464349095439-e9a21285b5f3?w=800&q=80",
    alt: "Decorated birthday cake with florals — placeholder",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "kids-1",
    title: "Kids Theme Celebration",
    category: "Kids Theme Cakes",
    src: "https://images.unsplash.com/photo-1558636508-e0db3814bd41?w=800&q=80",
    alt: "Colorful kids theme cake — placeholder",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "kids-2",
    title: "Character Theme Cake",
    category: "Kids Theme Cakes",
    src: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80",
    alt: "Kids character theme cake — placeholder",
    isPlaceholder: true,
  },
  {
    id: "ann-1",
    title: "Anniversary Elegance",
    category: "Anniversary Cakes",
    src: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80",
    alt: "Anniversary tier cake — placeholder",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "wed-1",
    title: "Wedding Tier Design",
    category: "Wedding Cakes",
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80",
    alt: "White wedding cake — placeholder",
    isPlaceholder: true,
  },
  {
    id: "corp-1",
    title: "Corporate Logo Cake",
    category: "Corporate Cakes",
    src: "https://images.unsplash.com/photo-1586985289909-2d64ddb03c23?w=800&q=80",
    alt: "Corporate branded cake — placeholder",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "egg-1",
    title: "Eggless Chocolate Delight",
    category: "Eggless Cakes",
    src: "https://images.unsplash.com/photo-1606890737304-57a1f8bafd56?w=800&q=80",
    alt: "Eggless chocolate cake — placeholder; confirm eggless SKUs with bakery",
    flavor: "Chocolate (eggless on request)",
    isPlaceholder: true,
    featured: true,
  },
  {
    id: "spec-1",
    title: "Designer Fondant Specialty",
    category: "Specialty Cakes",
    src: "https://images.unsplash.com/photo-1535141192574-5d4897c72e0c?w=800&q=80",
    alt: "Designer specialty cake — placeholder",
    isPlaceholder: true,
  },
  {
    id: "other-1",
    title: "Cupcakes Assortment",
    category: "Other",
    src: "https://images.unsplash.com/photo-1614707267537-b85dac34fe19?w=800&q=80",
    alt: "Cupcakes — matches SS HOME BAKE cupcake offering; placeholder photo",
    isPlaceholder: true,
  },
  {
    id: "other-2",
    title: "Tea Time Cake Slice",
    category: "Other",
    src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80",
    alt: "Tea time cake — placeholder",
    isPlaceholder: true,
  },
  {
    id: "other-3",
    title: "Cookies & Donuts",
    category: "Other",
    src: "https://images.unsplash.com/photo-1558961363-fa8cf64d7a4a?w=800&q=80",
    alt: "Cookies and donuts — placeholder",
    isPlaceholder: true,
  },
];

export const galleryCategories: CakeCategory[] = [
  "Birthday Cakes",
  "Kids Theme Cakes",
  "Anniversary Cakes",
  "Wedding Cakes",
  "Corporate Cakes",
  "Eggless Cakes",
  "Specialty Cakes",
  "Other",
];
