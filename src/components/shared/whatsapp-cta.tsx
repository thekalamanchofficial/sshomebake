import { MessageCircle } from "lucide-react";
import { business } from "@/data/business";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/utils";

export function WhatsAppCTA({
  message = `Hi ${business.name}, I'd like to enquire about a custom cake.`,
  className,
  size = "default" as const,
}: {
  message?: string;
  className?: string;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Button variant="whatsapp" size={size} className={className} asChild>
      <a
        href={buildWhatsAppUrl(business.phone, message)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp Us
      </a>
    </Button>
  );
}
