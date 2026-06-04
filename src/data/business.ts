export const business = {
  name: "SS HOME BAKE",
  legalName: "SS HOME BAKE",
  tagline: "We bake with love for your loved ones.",
  description:
    "Theme cakes, birthday cakes, tea time cakes, cupcakes, donuts, and cookies — handcrafted in Silver Springs Layout, Munnekollal, Marathahalli, Bangalore.",
  phone: "+919243122271",
  phoneDisplay: "+91 92431 22271",
  email: "orders@sshomebake.in", // [PLACEHOLDER] — confirm with owner
  address: {
    street: "Silver Springs Layout, Munnekolala",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560037",
    country: "IN",
    full: "Silver Springs Layout, Munnekolala, Bengaluru, Karnataka 560037",
    locality: "Munnekollal, Marathahalli",
  },
  coordinates: {
    lat: 12.9569,
    lng: 77.7011,
  },
  hours: {
    note: "Hours below are from public listings; full schedule may vary.",
    display: "11:30 AM – 2:00 PM (listed on magicpin)",
    isPartial: true,
  },
  rating: {
    value: 5.0,
    count: 891,
    source: "magicpin",
  },
  priceForTwo: 800,
  currency: "INR",
  fssai: {
    registered: null as string | null, // [PLACEHOLDER] — add license when available
    note: "FSSAI compliance details to be confirmed with the business owner.",
  },
  social: {
    instagram: "https://www.instagram.com/ss_home_bakes/",
    facebook: "https://www.facebook.com/Eat.Healthyy.Live.Healthyy/",
    youtube: "https://www.youtube.com/@sshomebaking",
    zomato:
      "https://www.zomato.com/bangalore/ss-home-bake-marathahalli-bangalore",
    magicpin:
      "https://magicpin.in/Bangalore/Munnekollal/Restaurant/Ss-Home-Bake/store/197615c",
    justdial:
      "https://www.justdial.com/Bangalore/SS-Home-Bake-Silver-Springs-Layout/080PXX80-XX80-220309000123-X1U5_BZDET",
  },
  productCategories: [
    "Theme Cakes",
    "Birthday Cakes",
    "Tea Time Cakes",
    "Cupcakes",
    "Donuts",
    "Cookies",
  ],
  deliveryAreas: [
    "Marathahalli",
    "Munnekollal",
    "Whitefield",
    "Bellandur",
    "Kundalahalli",
    "Brookefield",
    "Mahadevapura",
    "HAL",
    "Indiranagar (on request)",
  ],
  insights: {
    praises: [
      "Consistently high customer ratings (5.0 from 891+ ratings on magicpin)",
      "Wide variety — theme cakes, birthday cakes, cupcakes, donuts, and cookies",
      "Local home bakery trusted in Munnekollal & Marathahalli",
      "Custom celebration cakes crafted to order",
    ],
    painPoints: [
      "[PLACEHOLDER] Add specific review themes once Google/Instagram reviews are imported",
      "Advance booking recommended for custom theme cakes",
      "Delivery slots subject to availability — confirm on WhatsApp",
    ],
    frequentOrders: [
      "Birthday cakes",
      "Kids theme cakes",
      "Eggless cakes (on request)",
      "Cupcakes & tea time cakes",
      "Corporate celebration cakes",
    ],
    usps: [
      "Custom cakes for every celebration",
      "Theme & designer cakes",
      "Home-baked freshness in East Bangalore",
      "Easy WhatsApp ordering",
      "Eggless options available on request",
    ],
  },
} as const;

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sshomebake.in",
  defaultTitle: "SS HOME BAKE | Custom Cakes Bangalore",
  titleTemplate: "%s | SS HOME BAKE",
  keywords: [
    "custom cakes bangalore",
    "birthday cakes bangalore",
    "eggless cakes bangalore",
    "home baker bangalore",
    "custom theme cakes bangalore",
    "cakes marathahalli",
    "cakes whitefield",
    "cakes bellandur",
    "ss home bake",
    "munnekollal bakery",
  ],
};
