export const formatMoney = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
export const formatNumber = (value) =>
  new Intl.NumberFormat("ru-RU").format(value);

export function filterOffers(offers, filters) {
  const query = filters.q.trim().toLocaleLowerCase("ru-RU");
  const result = offers.filter(
    (offer) =>
      (!query ||
        `${offer.name} ${offer.owner} ${offer.description} ${offer.direction}`
          .toLocaleLowerCase("ru-RU")
          .includes(query)) &&
      ["type", "direction", "format", "geo"].every(
        (key) => !filters[key] || filters[key] === offer[key],
      ) &&
      (filters.from === "" || offer.price >= Number(filters.from)) &&
      (filters.to === "" || offer.price <= Number(filters.to)) &&
      (filters.audience === "" || offer.audience >= Number(filters.audience)),
  );
  if (filters.sort === "priceAsc") result.sort((a, b) => a.price - b.price);
  if (filters.sort === "priceDesc") result.sort((a, b) => b.price - a.price);
  if (filters.sort === "views") result.sort((a, b) => b.views - a.views);
  return result;
}
