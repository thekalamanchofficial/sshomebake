import { business } from "@/data/business";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${business.name} — ${business.address.full}. Phone ${business.phoneDisplay}. WhatsApp orders.`,
  path: "/contact",
  keywords: [
    "cakes marathahalli",
    "home baker bangalore",
    "ss home bake contact",
  ],
});

export default function ContactPage() {
  const mapsEmbed = `https://www.google.com/maps?q=${business.coordinates.lat},${business.coordinates.lng}&z=15&output=embed`;

  return (
    <PageContainer wide className="max-w-6xl">
      <SectionHeading
        eyebrow="Visit & order"
        title="Contact SS HOME BAKE"
        description={business.address.full}
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <ContactRow icon={MapPin} label="Address" value={business.address.full} />
          <ContactRow icon={Phone} label="Phone">
            <a href={`tel:${business.phone}`} className="text-rose-800 hover:underline">
              {business.phoneDisplay}
            </a>
          </ContactRow>
          <ContactRow
            icon={Mail}
            label="Email"
            value={`${business.email} (placeholder)`}
          />
          <ContactRow
            icon={Clock}
            label="Hours"
            value={`${business.hours.display}${business.hours.isPartial ? " — confirm full hours on WhatsApp" : ""}`}
          />
          <div className="flex flex-wrap gap-3 pt-4">
            <WhatsAppCTA />
            <Button variant="outline" asChild>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </Button>
          </div>
          <div className="text-sm text-chocolate-600">
            <p className="font-medium">Also find us on:</p>
            <ul className="mt-2 space-y-1">
              <li>
                <a href={business.social.instagram} className="text-rose-700 hover:underline" target="_blank" rel="noopener noreferrer">Instagram</a>
              </li>
              <li>
                <a href={business.social.zomato} className="text-rose-700 hover:underline" target="_blank" rel="noopener noreferrer">Zomato</a>
              </li>
              <li>
                <a href={business.social.magicpin} className="text-rose-700 hover:underline" target="_blank" rel="noopener noreferrer">magicpin</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl shadow-premium-lg ring-1 ring-cream-300/40">
          <iframe
            title="SS HOME BAKE location map"
            src={mapsEmbed}
            className="h-[400px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </PageContainer>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-700">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-medium text-chocolate-500">{label}</p>
        {value && <p className="mt-1 text-chocolate-900">{value}</p>}
        {children}
      </div>
    </div>
  );
}
