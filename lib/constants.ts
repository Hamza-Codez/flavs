export const SITE_CONTACT = {
  whatsappNumber: "923406422715",
  uanDisplay: "0304-1112715",
  uanTel: "03041112715",
  email: "Info@flavourz.pk",
  hours: "11:00 AM – 12:00 Midnight",
  mapsUrl: "https://maps.app.goo.gl/Aa6QS5ZQtKSGMN2W8",
  facebookUrl: "https://www.facebook.com/flavourz.pk/",
  instagramUrl: "https://www.instagram.com/flavourz.pk/?hl=en",
  phones: [
    { label: "UAN", number: "0304-1112715", tel: "03041112715" },
    { label: "", number: "0340-6422715", tel: "03406422715" },
    { label: "", number: "0334-6422715", tel: "03346422715" },
    { label: "", number: "0323-6422715", tel: "03236422715" },
  ],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONTACT.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
