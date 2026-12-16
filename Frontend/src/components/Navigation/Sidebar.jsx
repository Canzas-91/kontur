import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import { sections } from "./sections";
import styles from "./Sidebar.module.css";

export default function Sidebar({ role, onRoleChange }) {
  return (
      <aside className={styles.sidebar}>
        <Button to="/market" variant="brand" aria-label="КОНТУР — биржа">
          <span className={styles.brandMark}>К</span>
          <span className={styles.brandName}>
            КОНТУР<small>рекламная биржа</small>
          </span>
        </Button>
        <div className={styles.workspace}>
          <p className={styles.roleLabel}>Рабочее пространство</p>
          <div
            className={styles.roleSwitch}
            role="group"
            aria-label="Выбор рабочего пространства"
          >
            {[
              ["buyer", "Покупаю рекламу"],
              ["seller", "Продаю рекламу"],
            ].map(([value, label]) => (
              <Button
                key={value}
                variant="role"
                aria-pressed={role === value}
                onClick={() => {
                  onRoleChange(value);
                }}
              >
                {label}
                <span aria-hidden="true" hidden={role !== value}>
                  <Icon name="check" />
                </span>
              </Button>
            ))}
          </div>
        </div>
        <nav className={styles.navigation} aria-label="Основные разделы">
          <ul className={styles.navList}>
            {sections.map(({ path, label, icon }) => (
              <li key={path}>
                <Button
                  to={path}
                  navigation
                  variant="navigation"
                >
                  <Icon name={icon} />
                  <span>{label}</span>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sidebarFoot}>
          <b>КОНТУР</b>
          <span>
            Площадки, реклама и сделки
            <br />в одном пространстве
          </span>
        </div>
      </aside>
  );
}
