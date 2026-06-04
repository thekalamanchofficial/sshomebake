import { CustomOrderForm } from "@/components/forms/custom-order-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer, ContentCard } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Custom Cake Order",
  description:
    "Order custom birthday, theme, wedding & corporate cakes in Bangalore. Submit details and continue on WhatsApp with SS HOME BAKE.",
  path: "/order",
  keywords: ["custom cakes bangalore", "order cake whatsapp bangalore"],
});

export default function OrderPage() {
  return (
    <PageContainer className="max-w-3xl">
      <SectionHeading
        align="left"
        eyebrow="Order"
        title="Custom cake order"
        description="Fill in your celebration details. We'll open WhatsApp with a structured request — attach inspiration photos there."
      />
      <ContentCard className="mt-10">
        <CustomOrderForm />
      </ContentCard>
    </PageContainer>
  );
}
