import { QuoteCalculator } from "@/components/forms/quote-calculator";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Instant Cake Quote",
  description:
    "Estimate custom cake pricing by weight, flavor, style & decoration. SS HOME BAKE, Munnekollal Bangalore.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <PageContainer className="max-w-3xl">
      <SectionHeading
        align="left"
        eyebrow="Pricing"
        title="Instant cake quote calculator"
        description="Configurable estimates — final price confirmed on WhatsApp based on design complexity."
      />
      <div className="mt-10">
        <QuoteCalculator />
      </div>
    </PageContainer>
  );
}
