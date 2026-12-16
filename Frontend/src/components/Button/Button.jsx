import { Link, NavLink } from "react-router-dom";
import styles from "./Button.module.css";

export default function Button({
  children,
  variant = "default",
  to,
  navigation = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  if (to !== undefined) {
    if (navigation) {
      return (
        <NavLink
          to={to}
          className={({ isActive }) =>
            `${classes}${isActive ? ` ${styles.active}` : ""}`
          }
          {...props}
        >
          {children}
        </NavLink>
      );
    }
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
