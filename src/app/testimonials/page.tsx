import { Star } from "lucide-react";
import { testimonials, aggregateRating } from "@/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { PageContainer } from "@/components/shared/page-container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Customer Reviews",
  description: `Read ${aggregateRating.count}+ customer ratings for SS HOME BAKE, Munnekollal Bangalore.`,
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <PageContainer wide className="max-w-5xl">
      <SectionHeading
        eyebrow="Social proof"
        title="Customer testimonials"
        description={`Verified aggregate: ${aggregateRating.value}/5 from ${aggregateRating.count}+ ratings on magicpin.`}
      />

      <div className="mt-8 rounded-xl glass-card p-4 text-center text-sm text-chocolate-700 shadow-sm">
        <a
          href={aggregateRating.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-rose-800 underline"
        >
          View listing on magicpin
        </a>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <article
            key={t.id}
              className="rounded-2xl glass-card p-6 shadow-premium transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
          >
            <div className="flex gap-1 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < t.rating ? "fill-current" : "text-cream-300"}`}
                />
              ))}
            </div>
            <p className="mt-4 leading-relaxed text-chocolate-700">{t.review}</p>
            <div className="mt-4 flex items-center justify-between">
              <p className="font-medium text-chocolate-900">{t.name}</p>
              {t.verified ? (
                <Badge>Verified aggregate</Badge>
              ) : (
                <Badge variant="muted">Placeholder</Badge>
              )}
            </div>
            <p className="mt-1 text-xs text-chocolate-500">{t.source}</p>
          </article>
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-chocolate-500">
        Import verbatim Google & Instagram reviews into{" "}
        <code className="rounded bg-cream-100 px-1">src/data/testimonials.ts</code>
      </p>
    </PageContainer>
  );
}
