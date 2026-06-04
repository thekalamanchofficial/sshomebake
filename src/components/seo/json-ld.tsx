import { business, siteConfig } from "@/data/business";

export function BakeryJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: business.name,
    description: business.description,
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: business.phone,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng,
    },
    url: siteConfig.url,
    sameAs: [
      business.social.instagram,
      business.social.facebook,
      business.social.youtube,
      business.social.zomato,
      business.social.magicpin,
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.value,
      reviewCount: business.rating.count,
      bestRating: 5,
    },
    priceRange: "₹₹",
    servesCuisine: "Bakery",
    areaServed: business.deliveryAreas.map((area) => ({
      "@type": "City",
      name: area,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
