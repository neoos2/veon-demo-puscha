// Contacts of «Пуща Лісна» — only from veon/client.json (company.contacts).
export interface Phone { tel: string; label: string; }

/** Display format «066 117 62 62» for +380XXXXXXXXX. */
export function showPhone(tel: string): string {
  const d = tel.replace(/^\+38/, "");
  return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8, 10)}`;
}

export const hotel = {
  main: "+380661176262",
  extra: ["+380443540777", "+380973755935"],
  email: "hotelpuscha@gmail.com",
};

export const restaurant = {
  main: "+380504485344",
  extra: ["+380443540770", "+380675677808"],
  email: "puscharestoran@gmail.com",
};

export const viber = (tel: string) => `viber://chat?number=%2B${tel.replace("+", "")}`;
export const telegram = (tel: string) => `https://t.me/${tel}`;

export const address = "с. Мощун, вул. Лісна, 1";
export const addressFull = "Київська обл., с. Мощун, вул. Лісна, 1";
export const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Пуща Лісна, Мощун, Лісна 1, Київська область")}`;

export const social = {
  instagram: "https://www.instagram.com/puscha_lisna/",
  facebook: "https://www.facebook.com/puschalesnaya/",
};
