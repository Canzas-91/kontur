import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import styles from "./Topbar.module.css";

export default function Topbar({ role, onOpenCart, onOpenMap }) {
  return (
        <header className={styles.topbar}>
          <p className={styles.topbarTitle}>
            Площадки, рекламные офферы и сделки
          </p>
          <nav className={styles.topbarActions} aria-label="Быстрый доступ">
            {role === "buyer" && (
              <Button
                variant="default"
                type="button"
                onClick={() => onOpenCart()}
              >
                <Icon name="cart" />
                Корзина
              </Button>
            )}
            <Button
              variant="plain"
              type="button"
              onClick={() => onOpenMap()}
            >
              <Icon name="help" />
              Карта разделов
            </Button>
            <Button
              variant="profile"
              to="/profile"
              aria-label="Открыть профиль"
            >
              <span className={styles.userCircle}>
                <Icon name="profile" />
              </span>
              <span>
                <strong>Мой профиль</strong>
                <small>
                  {role === "buyer" ? "Покупатель рекламы" : "Продавец рекламы"}
                </small>
              </span>
            </Button>
          </nav>
        </header>
  );
}
