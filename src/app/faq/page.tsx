import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/data/faq";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer, ContentCard } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Frequently asked questions about custom cakes, delivery, eggless options & ordering from SS HOME BAKE Bangalore.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <PageContainer className="max-w-3xl">
      <SectionHeading
        eyebrow="Help"
        title="Frequently asked questions"
        description="Ordering, delivery, eggless cakes, corporate bulk orders, and pricing."
      />
      <ContentCard className="mt-12">
        <Accordion type="single" collapsible>
          {faqItems.map((item, i) => (
            <AccordionItem key={item.question} value={`item-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ContentCard>
    </PageContainer>
  );
}
