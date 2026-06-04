import { CorporateForm } from "@/components/forms/corporate-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer, ContentCard } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";
import { Building2, Cake, Gift, Rocket } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Corporate Orders",
  description:
    "Corporate cakes for tech companies & startups in Bangalore — birthdays, launches, festivals. SS HOME BAKE bulk orders.",
  path: "/corporate",
});

const services = [
  {
    icon: Cake,
    title: "Employee birthday cakes",
    desc: "Personalized cakes delivered to Whitefield, Bellandur & Marathahalli offices.",
  },
  {
    icon: Rocket,
    title: "Product launch & milestones",
    desc: "Logo cakes and branded fondant designs for launches.",
  },
  {
    icon: Gift,
    title: "Festival gifting",
    desc: "Cupcakes, cookies & assorted boxes for teams.",
  },
  {
    icon: Building2,
    title: "HR-friendly ordering",
    desc: "Single WhatsApp thread, consolidated invoicing on request.",
  },
];

export default function CorporatePage() {
  return (
    <PageContainer wide className="max-w-5xl">
      <SectionHeading
        eyebrow="B2B"
        title="Corporate orders for Bangalore teams"
        description="Trusted by startups and HR teams for celebrations across East Bangalore."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-2xl glass-card p-6 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
          >
            <s.icon className="h-8 w-8 text-rose-700" />
            <h3 className="mt-4 font-display text-lg font-semibold text-chocolate-900">
              {s.title}
            </h3>
            <p className="mt-2 text-sm text-chocolate-600">{s.desc}</p>
          </div>
        ))}
      </div>

      <ContentCard className="mt-16">
        <h2 className="font-display text-xl font-semibold text-chocolate-900">
          Request a corporate quote
        </h2>
        <div className="mt-6">
          <CorporateForm />
        </div>
      </ContentCard>
    </PageContainer>
  );
}
