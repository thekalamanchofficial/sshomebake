import { business } from "@/data/business";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppCTA } from "@/components/shared/whatsapp-cta";
import { PageContainer } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Us",
  description: `Learn about ${business.name} — home bakery in ${business.address.locality}, Bangalore. Theme cakes, birthday cakes, cupcakes, donuts & cookies.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageContainer>
      <SectionHeading
        align="left"
        eyebrow="Our story"
        title={`About ${business.name}`}
        description={business.description}
      />

      <div className="prose prose-chocolate mt-12 max-w-none space-y-8 text-chocolate-700">
        <section>
          <h3 className="font-display text-xl font-semibold text-chocolate-900">
            Baking philosophy
          </h3>
          <p className="mt-3 leading-relaxed">
            {business.tagline} Every order is treated as a celebration — whether
            it&apos;s a child&apos;s theme cake, an anniversary tier, or office
            cupcakes for your team in Marathahalli and beyond.
          </p>
        </section>

        <section>
          <h3 className="font-display text-xl font-semibold text-chocolate-900">
            What we bake
          </h3>
          <ul className="mt-3 list-inside list-disc space-y-1">
            {business.productCategories.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-display text-xl font-semibold text-chocolate-900">
            Quality standards
          </h3>
          <p className="mt-3 leading-relaxed">
            We focus on fresh ingredients, careful finishing, and clear
            communication on WhatsApp from design to delivery. Custom theme and
            designer cakes are planned in advance so details match your vision.
          </p>
        </section>

        <section className="rounded-2xl glass-card p-6 shadow-premium ring-1 ring-cream-200/80">
          <h3 className="font-display text-xl font-semibold text-chocolate-900">
            FSSAI compliance
          </h3>
          <p className="mt-3 text-sm leading-relaxed">
            {business.fssai.note}
            {business.fssai.registered ? (
              <span className="mt-2 block font-medium">
                License: {business.fssai.registered}
              </span>
            ) : (
              <span className="mt-2 block font-medium text-rose-800">
                [PLACEHOLDER] FSSAI license number — add when available
              </span>
            )}
          </p>
        </section>

        <section>
          <h3 className="font-display text-xl font-semibold text-chocolate-900">
            Customer insights
          </h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-rose-800">Praised for</p>
              <ul className="mt-2 space-y-1 text-sm">
                {business.insights.praises.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-chocolate-800">
                Plan ahead for
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {business.insights.painPoints.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12">
        <WhatsAppCTA />
      </div>
    </PageContainer>
  );
}
