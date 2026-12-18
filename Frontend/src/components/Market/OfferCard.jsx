import Button from "../Button/Button";
import { formatMoney, formatNumber } from "./marketUtils";
import styles from "./OfferCard.module.css";

export default function OfferCard({
  offer,
  selected,
  responded,
  onDetails,
  onAction,
}) {
  const request = offer.kind === "request";
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        <div className={styles.identity}>
          <span className={styles.avatar} aria-hidden="true">
            {offer.name[0]}
          </span>
          <div>
            <h2>{offer.name}</h2>
            <p>
              {offer.owner} · {offer.type}
            </p>
          </div>
        </div>
        <strong className={styles.price}>{formatMoney(offer.price)}</strong>
        <p className={styles.caption}>
          {request ? "бюджет рекламодателя" : "за размещение"}
        </p>
        <p className={styles.description}>{offer.description}</p>
        <dl className={styles.metrics}>
          <div>
            <dt>{request ? "Аудитория от" : "Подписчики"}</dt>
            <dd>{formatNumber(offer.audience)}</dd>
          </div>
          <div>
            <dt>{request ? "Просмотры от" : "Просмотры"}</dt>
            <dd>{formatNumber(offer.views)}</dd>
          </div>
        </dl>
        <div className={styles.tags}>
          <span>{offer.direction}</span>
          <span>{offer.format}</span>
          <span>{offer.geo}</span>
        </div>
      </div>
      <footer className={styles.actions}>
        <Button onClick={() => onDetails(offer.id)}>Подробнее</Button>
        <Button
          variant="primary"
          onClick={() => onAction(offer.id)}
          aria-pressed={!request ? selected : undefined}
        >
          {request
            ? responded
              ? "Мой отклик"
              : "Откликнуться"
            : selected
              ? "Убрать"
              : "В корзину"}
        </Button>
      </footer>
    </article>
  );
}
