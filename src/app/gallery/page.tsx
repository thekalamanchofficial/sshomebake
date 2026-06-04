import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { PageContainer } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";
import { business } from "@/data/business";

export const metadata = createPageMetadata({
  title: "Cake Gallery",
  description:
    "Browse birthday cakes, kids theme cakes, wedding, corporate, eggless & specialty cakes from SS HOME BAKE, Bangalore.",
  path: "/gallery",
  keywords: [
    "custom theme cakes bangalore",
    "birthday cakes bangalore",
    "eggless cakes bangalore",
  ],
});

export default function GalleryPage() {
  return (
    <PageContainer wide>
      <SectionHeading
        eyebrow="Portfolio"
        title="Cake gallery"
        description="Filter by category or search by flavor. Replace placeholder photos with your Instagram portfolio in public/images/."
      />
      <div className="mt-12">
        <GalleryGrid />
      </div>
      <p className="mt-12 text-center text-sm text-chocolate-500">
        Follow{" "}
        <a
          href={business.social.instagram}
          className="font-medium text-rose-700 underline decoration-rose-200 underline-offset-4 hover:text-rose-800"
          target="_blank"
          rel="noopener noreferrer"
        >
          @ss_home_bakes
        </a>{" "}
        for the latest designs.
      </p>
    </PageContainer>
  );
}
