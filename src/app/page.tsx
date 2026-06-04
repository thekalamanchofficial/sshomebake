import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { FeaturedGallery } from "@/components/home/featured-gallery";
import { TestimonialsPreview } from "@/components/home/testimonials-preview";
import { DeliveryAreas } from "@/components/home/delivery-areas";
import { CtaBand } from "@/components/home/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <WhyChooseUs />
      <FeaturedGallery />
      <TestimonialsPreview />
      <DeliveryAreas />
      <CtaBand />
    </>
  );
}
