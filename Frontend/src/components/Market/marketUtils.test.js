import test from "node:test";
import assert from "node:assert/strict";
import { filterOffers } from "./marketUtils.js";
import { marketOffers, emptyMarketFilters } from "../../data/market.js";

const placements = marketOffers.filter((offer) => offer.kind === "placement");

test("search ignores case and surrounding whitespace and includes owner names", () => {
  const result = filterOffers(placements, {
    ...emptyMarketFilters,
    q: "  СТУДИЯ ФОРМА  ",
  });
  assert.deepEqual(
    result.map((offer) => offer.id),
    ["place-1"],
  );
});
test("budget includes both boundaries and combines with platform and audience", () => {
  const result = filterOffers(placements, {
    ...emptyMarketFilters,
    type: "Telegram",
    from: "4500",
    to: "8500",
    audience: "20000",
  });
  assert.deepEqual(
    result.map((offer) => offer.id),
    ["place-1", "place-4"],
  );
});
test("zero upper budget is not treated as an empty filter", () => {
  assert.equal(
    filterOffers(placements, { ...emptyMarketFilters, to: "0" }).length,
    0,
  );
});
test("sorting never mutates the source catalog", () => {
  const original = placements.map((offer) => offer.id);
  const result = filterOffers(placements, {
    ...emptyMarketFilters,
    sort: "priceAsc",
  });
  assert.equal(result[0].id, "place-6");
  assert.equal(result.at(-1).id, "place-2");
  assert.deepEqual(
    placements.map((offer) => offer.id),
    original,
  );
});
test("format and geography filters combine and unmatched queries return no results", () => {
  assert.deepEqual(
    filterOffers(placements, {
      ...emptyMarketFilters,
      format: "Пост",
      geo: "Москва",
    }).map((offer) => offer.id),
    ["place-3"],
  );
  assert.equal(
    filterOffers(placements, {
      ...emptyMarketFilters,
      q: "несуществующий оффер",
    }).length,
    0,
  );
});
test("view sorting and advertiser budget sorting work", () => {
  assert.equal(
    filterOffers(placements, { ...emptyMarketFilters, sort: "views" })[0].id,
    "place-2",
  );
  const requests = marketOffers.filter((offer) => offer.kind === "request");
  assert.equal(
    filterOffers(requests, { ...emptyMarketFilters, sort: "priceDesc" })[0].id,
    "request-2",
  );
});
