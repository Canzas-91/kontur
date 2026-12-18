import { useEffect, useId, useRef } from "react";
import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import { sections } from "../Navigation/sections";
import styles from "./Dialog.module.css";

export default function Dialog({ panel, title, children, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      className={styles.dialog}
      aria-labelledby={titleId}
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.dialogBody}>
        <div className={styles.dialogHead}>
          <h2 id={titleId}>
            {title || (panel === "cart" ? "Корзина" : "Карта разделов")}
          </h2>
          <Button
            variant="close"
            onClick={() => onClose()}
            aria-label="Закрыть"
          >
            ×
          </Button>
        </div>
        {children ?? (panel === "cart" ? (
          <>
            <p>В корзине пока нет размещений.</p>
            <Button
              variant="link"
              to="/market"
              onClick={() => onClose()}
            >
              Перейти на биржу →
            </Button>
          </>
        ) : (
          <nav aria-label="Карта разделов">
            {sections.map(({ path, label, icon }) => (
              <Button
                variant="link"
                key={path}
                to={path}
                onClick={() => onClose()}
              >
                <Icon name={icon} />
                {label}
              </Button>
            ))}
          </nav>
        ))}
      </div>
    </dialog>
  );
}
