export const clubInbox = "thefemriseclub@gmail.com";
export function currentInbox(email) {
  const address = email?.trim();
  if (!address || ["hello@femrise.club", "nssitecraftsolution#gmail.com", "femrise.club@gmail.com"].includes(address.toLowerCase())) return clubInbox;
  return address;
}

export function publicContact(site) {
  const digits = String(site.whatsapp || "").replace(/[ ()+\-]/g, "");
  const number = /^\d{10}$/.test(digits) ? "91" + digits : digits;
  const whatsapp = /^[1-9]\d{7,14}$/.test(number) && number !== "919000000000" ? number : null;
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(site.email) ? site.email : null;
  return { whatsapp, email };
}
