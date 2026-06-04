"use client";

import { useState } from "react";
import { business } from "@/data/business";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { buildWhatsAppUrl } from "@/lib/utils";

const occasions = [
  "Birthday",
  "Kids party",
  "Anniversary",
  "Wedding",
  "Corporate",
  "Baby shower",
  "Other",
];

const cakeTypes = [
  "Theme cake",
  "Birthday cake",
  "Tiered cake",
  "Photo cake",
  "Cupcakes",
  "Tea time cake",
  "Other",
];

export function CustomOrderForm() {
  const [submitted, setSubmitted] = useState(false);
  const [filesNote, setFilesNote] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const lines = [
      `*${business.name} — Custom Cake Order*`,
      "",
      `*Name:* ${fd.get("name")}`,
      `*Phone:* ${fd.get("phone")}`,
      `*Email:* ${fd.get("email") || "—"}`,
      `*Occasion:* ${fd.get("occasion")}`,
      `*Cake type:* ${fd.get("cakeType")}`,
      `*Weight:* ${fd.get("weight") || "—"}`,
      `*Flavor:* ${fd.get("flavor") || "—"}`,
      `*Egg / Eggless:* ${fd.get("egg")}`,
      `*Budget:* ${fd.get("budget") || "—"}`,
      `*Delivery date:* ${fd.get("deliveryDate")}`,
      `*Delivery location:* ${fd.get("deliveryLocation")}`,
      "",
      `*Special instructions:*`,
      `${fd.get("instructions") || "—"}`,
    ];
    if (filesNote) {
      lines.push("", `*Inspiration images:* ${filesNote}`);
    }
    const url = buildWhatsAppUrl(business.phone, lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const names = Array.from(e.target.files ?? []).map((f) => f.name);
    setFilesNote(
      names.length
        ? `${names.length} file(s) selected locally: ${names.join(", ")} — please attach in WhatsApp after redirect`
        : ""
    );
  }

  if (submitted) {
    return (
      <div className="rounded-2xl glass-card p-8 text-center shadow-premium ring-1 ring-rose-100/80">
        <h3 className="font-display text-xl font-semibold text-chocolate-900">
          Order request ready
        </h3>
        <p className="mt-2 text-sm text-chocolate-600">
          WhatsApp should open with your details. Attach inspiration photos
          there if you selected files. We&apos;ll confirm pricing and
          availability shortly.
        </p>
        <Button className="mt-6" onClick={() => setSubmitted(false)}>
          Submit another order
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name *" htmlFor="name">
          <Input id="name" name="name" required placeholder="Your name" />
        </Field>
        <Field label="Phone *" htmlFor="phone">
          <Input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="+91"
          />
        </Field>
        <Field label="Email" htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            placeholder={business.email}
          />
        </Field>
        <Field label="Occasion *" htmlFor="occasion">
          <Select id="occasion" name="occasion" required>
            {occasions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Cake type *" htmlFor="cakeType">
          <Select id="cakeType" name="cakeType" required>
            {cakeTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Weight" htmlFor="weight">
          <Input id="weight" name="weight" placeholder="e.g. 1 kg, 2 kg" />
        </Field>
        <Field label="Flavor" htmlFor="flavor">
          <Input id="flavor" name="flavor" placeholder="Chocolate, red velvet..." />
        </Field>
        <Field label="Egg / Eggless *" htmlFor="egg">
          <Select id="egg" name="egg" required>
            <option value="With egg">With egg</option>
            <option value="Eggless">Eggless</option>
          </Select>
        </Field>
        <Field label="Budget (INR)" htmlFor="budget">
          <Input id="budget" name="budget" placeholder="Approximate budget" />
        </Field>
        <Field label="Delivery date *" htmlFor="deliveryDate">
          <Input id="deliveryDate" name="deliveryDate" type="date" required />
        </Field>
        <Field label="Delivery location *" htmlFor="deliveryLocation" className="sm:col-span-2">
          <Input
            id="deliveryLocation"
            name="deliveryLocation"
            required
            placeholder="Area, landmark, pin code"
          />
        </Field>
      </div>
      <Field label="Special instructions" htmlFor="instructions">
        <Textarea
          id="instructions"
          name="instructions"
          placeholder="Theme, colors, message on cake, dietary notes..."
          rows={4}
        />
      </Field>
      <Field label="Upload inspiration images" htmlFor="inspiration">
        <Input
          id="inspiration"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
        />
        <p className="mt-1 text-xs text-chocolate-500">
          Files stay on your device; attach them in WhatsApp after submit.
        </p>
      </Field>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send order via WhatsApp
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor} className="mb-2 block">
        {label}
      </Label>
      {children}
    </div>
  );
}
