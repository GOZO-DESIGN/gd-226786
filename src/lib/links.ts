// Zentrale Ziele aller Buttons – hier ändern, gilt für die ganze Website.
export const CALENDLY_URL = "https://calendly.com/radka-eder/30min";
export const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029Vb8hG5IKmCPIgRjHTT1o";
export const WHATSAPP_CHAT_URL = "https://wa.me/436645477490";
export const CONTACT_EMAIL = "kontakt@radkaeder.com";

// Übergangslösung, bis der Anmeldelink zum Leitfaden vorliegt.
export const LEITFADEN_SIGNUP_URL = "/kontakt?anliegen=leitfaden";
// Übergangslösung, bis die Adresse der Unternehmens-Website vorliegt.
export const COMPANY_SITE_URL = "/kontakt";

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "https://youtube.com/@RadkaEder" },
  { label: "Instagram", href: "https://www.instagram.com/radkaeder.official" },
  { label: "Facebook", href: "https://www.facebook.com/radka.eder" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/radkaeder" },
];

export const asset = (file: string) => `${import.meta.env.BASE_URL}assets/${file}`;
