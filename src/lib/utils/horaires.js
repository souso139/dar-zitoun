/** @param {string} t heure au format "HH:MM" */
const enMinutes = (t) => {
  const [h, m] = t.split(':');
  return +h * 60 + +m;
};

/**
 * Indique si le commerce est ouvert à une date donnée.
 * @param {(string[] | null)[]} horaires index 0 = dimanche … 6 = samedi
 * @param {Date} [date]
 * @returns {boolean}
 */
export function estOuvert(horaires, date = new Date()) {
  const jour = horaires[date.getDay()];
  if (!jour) return false;
  const maintenant = date.getHours() * 60 + date.getMinutes();
  return maintenant >= enMinutes(jour[0]) && maintenant < enMinutes(jour[1]);
}