import Button from "../Button/Button";
import MarketFilters from "../Market/MarketFilters";
import OfferCard from "../Market/OfferCard";
import styles from "./MarketPage.module.css";

export default function MarketPage({
  role,
  offers,
  filters,
  options,
  error,
  cartIds,
  responses,
  notice,
  onFilterChange,
  onReset,
  onDetails,
  onAction,
  onOpenCart,
}) {
  return (
    <section aria-labelledby="market-title">
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Публичный каталог · демоданные</p>
          <h1 id="market-title">
            {role === "buyer" ? "Биржа рекламы" : "Биржа рекламодателей"}
          </h1>
          <p>
            {role === "buyer"
              ? "Выберите площадки для рекламы и соберите подборку размещений."
              : "Найдите запрос и предложите подходящую площадку."}
          </p>
        </div>
        {role === "buyer" && (
          <Button onClick={onOpenCart}>Корзина · {cartIds.length}</Button>
        )}
      </header>
      <MarketFilters
        filters={filters}
        options={options}
        error={error}
        onChange={onFilterChange}
        onReset={onReset}
      />
      <div className={styles.results}>
        <p aria-live="polite">
          <strong>{offers.length}</strong>{" "}
          {role === "buyer"
            ? "предложений размещения"
            : "запросов рекламодателей"}
        </p>
        <label>
          Сортировка
          <select name="sort" value={filters.sort} onChange={onFilterChange}>
            <option value="default">По умолчанию</option>
            <option value="priceAsc">Сначала дешевле</option>
            <option value="priceDesc">Сначала дороже</option>
            <option value="views">По просмотрам</option>
          </select>
        </label>
      </div>
      <p className={styles.notice} role="status">
        {notice}
      </p>
      {offers.length ? (
        <div className={styles.grid}>
          {offers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              selected={cartIds.includes(offer.id)}
              responded={Boolean(responses[offer.id])}
              onDetails={onDetails}
              onAction={onAction}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Офферы не найдены</h2>
          <p>Попробуйте изменить бюджет, площадку или поисковый запрос.</p>
          <Button onClick={onReset}>Сбросить фильтры</Button>
        </div>
      )}
    </section>
  );
}
