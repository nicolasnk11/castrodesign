import { describe, expect, it } from "vitest";
import { instagramUrl, quotationUrl, whatsappNumber } from "@/lib/contact";
describe("Studio contact", () => {
  it("sends quotations to the user's WhatsApp number", () => {
    expect(whatsappNumber).toBe("5585984036900");
    const url = new URL(quotationUrl({ name: "Ana", contact: "ana@example.com", category: "Branding", details: "Nova identidade da minha empresa" }));
    expect(url.pathname).toBe("/5585984036900");
    expect(url.searchParams.get("text")).toContain("Tipo de projeto: Branding");
    expect(url.searchParams.get("text")).toContain("Nome: Ana");
    expect(url.searchParams.get("text")).toContain("Nova identidade da minha empresa");
  });
  it("uses the Instagram account supplied by the user", () => {
    expect(instagramUrl).toBe("https://www.instagram.com/castro.dsng/");
  });
});