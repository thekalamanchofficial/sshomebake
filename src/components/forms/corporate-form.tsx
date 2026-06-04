"use client";

import { useState } from "react";
import { business } from "@/data/business";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { buildWhatsAppUrl } from "@/lib/utils";

const services = [
  "Employee birthday cakes",
  "Office celebration / milestone",
  "Product launch cake",
  "Festival gifting",
  "Bulk cupcakes / cookies",
  "Other corporate",
];

export function CorporateForm() {
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = [
      `*${business.name} — Corporate Inquiry*`,
      "",
      `*Company:* ${fd.get("company")}`,
      `*Contact:* ${fd.get("contact")}`,
      `*Phone:* ${fd.get("phone")}`,
      `*Email:* ${fd.get("email")}`,
      `*Service:* ${fd.get("service")}`,
      `*Event date:* ${fd.get("eventDate")}`,
      `*Quantity / headcount:* ${fd.get("quantity")}`,
      `*Budget:* ${fd.get("budget") || "—"}`,
      "",
      `*Details:*`,
      `${fd.get("details")}`,
    ].join("\n");
    window.open(buildWhatsAppUrl(business.phone, msg), "_blank");
    setDone(true);
  }

  if (done) {
    return (
      <p className="rounded-xl bg-rose-100/40 p-6 text-sm text-chocolate-700 ring-1 ring-rose-200/30">
        Thank you — continue in WhatsApp to finalize your corporate order.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="company">Company name *</Label>
          <Input id="company" name="company" required className="mt-2" />
        </div>
        <div>
          <Label htmlFor="contact">Contact person *</Label>
          <Input id="contact" name="contact" required className="mt-2" />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" name="phone" type="tel" required className="mt-2" />
        </div>
        <div>
          <Label htmlFor="email">Work email *</Label>
          <Input id="email" name="email" type="email" required className="mt-2" />
        </div>
        <div>
          <Label htmlFor="service">Service *</Label>
          <Select id="service" name="service" required className="mt-2">
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="eventDate">Event date *</Label>
          <Input id="eventDate" name="eventDate" type="date" required className="mt-2" />
        </div>
        <div>
          <Label htmlFor="quantity">Quantity / headcount *</Label>
          <Input id="quantity" name="quantity" required className="mt-2" placeholder="e.g. 50 cupcakes" />
        </div>
        <div>
          <Label htmlFor="budget">Budget (INR)</Label>
          <Input id="budget" name="budget" className="mt-2" />
        </div>
      </div>
      <div>
        <Label htmlFor="details">Order details *</Label>
        <Textarea
          id="details"
          name="details"
          required
          className="mt-2"
          rows={4}
          placeholder="Branding, delivery to office, dietary requirements..."
        />
      </div>
      <Button type="submit">Send corporate inquiry via WhatsApp</Button>
    </form>
  );
}
