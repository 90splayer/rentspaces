/** How people reach Rent Spaces. Shown in the footer. */
export const CONTACT = {
  email: "contact@rentspaces.app",
  whatsappDigits: "2349136245673",
  whatsappDisplay: "+234 913 624 5673",
  instagramHandle: "rent_spaces",
} as const;
export const whatsappUrl = (text = "Hello, I have a question about Rent Spaces.") => `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(text)}`;
export const instagramUrl = `https://www.instagram.com/${CONTACT.instagramHandle}/`;
