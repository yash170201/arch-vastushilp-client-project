// Studio contact details shared across pages.
export const WHATSAPP_NUMBER = "917000139334";

export function whatsappLink(message) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`;
}

export const PHONE_DISPLAY = "+91 70001 39334";
export const PHONE_LINK = "tel:+917000139334";

export const locations = [
  { name: "Indore", region: "Madhya Pradesh, India" },
  { name: "Gwalior", region: "Madhya Pradesh, India" },
];

export function mapEmbedUrl(place) {
  return `https://www.google.com/maps?q=${encodeURIComponent(
    `${place.name}, Madhya Pradesh`,
  )}&output=embed`;
}

export function mapLink(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.name}, Madhya Pradesh`,
  )}`;
}

// Social profiles. Replace the placeholder links with the studio's real
// Instagram and Facebook URLs; set a url to "" to hide that button.
export const socialLinks = [
  {
    label: "Instagram",
    handle: "@vastushilp_designspace",
    url: "https://www.instagram.com/YOUR_INSTAGRAM_HANDLE/",
  },
  {
    label: "Facebook",
    handle: "Vastushilp Design Space",
    url: "https://www.facebook.com/YOUR_FACEBOOK_PAGE/",
  },
].filter((link) => link.url);

// Second phone line, shown in the footer (call only).
export const CALL_NUMBER = "7415285479";
export const CALL_DISPLAY = `+91 ${CALL_NUMBER}`;
export const CALL_LINK = `tel:+91${CALL_NUMBER}`;
