import { describe, it, expect } from "vitest";
import { contactSchema, isEmailOrPhone } from "./contactForm";

const base = { role: "Angehörige oder Angehöriger", interest: "Familienseminar", name: "Anna", message: "Bitte um einen Rückruf." };

describe("Kontaktformular: E-Mail oder Telefon", () => {
  it("akzeptiert eine E-Mail-Adresse", () => {
    expect(contactSchema.safeParse({ ...base, contact: "anna@example.at" }).success).toBe(true);
  });
  it("akzeptiert eine Telefonnummer", () => {
    expect(contactSchema.safeParse({ ...base, contact: "+43 664 1234567" }).success).toBe(true);
  });
  it("lehnt Angaben ab, die weder E-Mail noch Telefonnummer sind", () => {
    expect(isEmailOrPhone("anna")).toBe(false);
    expect(isEmailOrPhone("12")).toBe(false);
    expect(contactSchema.safeParse({ ...base, contact: "ruf mich an" }).success).toBe(false);
  });
});
