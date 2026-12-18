import Button from "../Button/Button";
import { formatMoney } from "./marketUtils";
import styles from "./MarketCart.module.css";
export default function MarketCart({ offers, total, onRemove }) {
  return (
    <div className={styles.cart}>
      <ul>
        {offers.map((offer) => (
          <li key={offer.id}>
            <div>
              <strong>{offer.name}</strong>
              <span>
                {offer.format} · {formatMoney(offer.price)}
              </span>
            </div>
            <Button
              onClick={() => onRemove(offer.id)}
              aria-label={`Убрать ${offer.name}`}
            >
              Убрать
            </Button>
          </li>
        ))}
      </ul>
      <p className={styles.total}>
        <span>Итого</span>
        <strong>{formatMoney(total)}</strong>
      </p>
      <p className={styles.note}>
        Демонстрационный подбор размещений. Оформление и оплата пока недоступны.
      </p>
    </div>
  );
}
