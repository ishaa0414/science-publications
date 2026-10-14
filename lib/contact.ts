// TODO: confirm with client. The phone and WhatsApp numbers below are placeholders.
export const CONTACT = {
  email: "info@sciencepublications.in",
  phoneDisplay: "+91 98765 43210",
  phoneTel: "+919876543210",
  // Country code + number, digits only.
  whatsappNumber: "919876543210",
  address: "12-A, Subhash Marg, C-Scheme, Jaipur – 302001, Rajasthan",
  hours: "Mon – Sat, 9:30 AM – 6:30 PM",
} as const;

export const CONTACT_LINKS = {
  email: `mailto:${CONTACT.email}`,
  phone: `tel:${CONTACT.phoneTel}`,
  whatsapp: `https://wa.me/${CONTACT.whatsappNumber}`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`,
} as const;
