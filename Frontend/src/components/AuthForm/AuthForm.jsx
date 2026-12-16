import Button from "../Button/Button";
import styles from "./AuthForm.module.css";

export default function AuthForm({ mode, values, errors, message, showPassword, onChange, onSubmit, onTogglePassword, onSwitchMode }) {
  const registering = mode === "register";

  return (
    <section className={styles.page} aria-labelledby="auth-title">
      <div className={styles.card}>
        <span className={styles.brand}>КОНТУР</span>
        <p className={styles.eyebrow}>Единый аккаунт для покупки и продажи рекламы</p>
        <h1 id="auth-title">{registering ? "Создать аккаунт" : "Вход в аккаунт"}</h1>
        <p className={styles.description}>{registering ? "Зарегистрируйтесь, чтобы работать с площадками и продуктами." : "Введите почту и пароль вашего аккаунта."}</p>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          {registering && <div className={styles.field}>
            <label htmlFor="auth-name">Ваше имя</label>
            <input id="auth-name" name="name" autoComplete="name" required maxLength={80} value={values.name} onChange={onChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "auth-name-error" : undefined} placeholder="Как к вам обращаться" />
            {errors.name && <span id="auth-name-error" className={styles.error}>{errors.name}</span>}
          </div>}
          <div className={styles.field}>
            <label htmlFor="auth-email">Электронная почта</label>
            <input id="auth-email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required maxLength={254} value={values.email} onChange={onChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "auth-email-error" : undefined} placeholder="name@example.com" />
            {errors.email && <span id="auth-email-error" className={styles.error}>{errors.email}</span>}
          </div>
          <div className={styles.field}>
            <label htmlFor="auth-password">Пароль</label>
            <div className={styles.password}>
              <input id="auth-password" name="password" type={showPassword ? "text" : "password"} autoComplete={registering ? "new-password" : "current-password"} required value={values.password} onChange={onChange} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "auth-password-error" : registering ? "auth-password-hint" : undefined} />
              <Button variant="plain" onClick={onTogglePassword} aria-pressed={showPassword} aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}>{showPassword ? "Скрыть" : "Показать"}</Button>
            </div>
            {registering && <span id="auth-password-hint" className={styles.hint}>Не менее 8 символов.</span>}
            {errors.password && <span id="auth-password-error" className={styles.error}>{errors.password}</span>}
          </div>
          {registering && <div className={styles.field}>
            <label htmlFor="auth-confirm">Повторите пароль</label>
            <input id="auth-confirm" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" required value={values.confirmPassword} onChange={onChange} aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? "auth-confirm-error" : undefined} />
            {errors.confirmPassword && <span id="auth-confirm-error" className={styles.error}>{errors.confirmPassword}</span>}
          </div>}
          <div aria-live="polite">{message && <p className={styles.message}>{message}</p>}</div>
          <Button variant="primary" type="submit">{registering ? "Зарегистрироваться" : "Войти"}</Button>
        </form>
        <div className={styles.switchMode}>
          <span>{registering ? "Уже есть аккаунт?" : "Нет аккаунта?"}</span>
          <Button variant="plain" to={registering ? "/login" : "/register"} onClick={onSwitchMode}>{registering ? "Войти" : "Зарегистрироваться"}</Button>
        </div>
        <p className={styles.note}>Вход и регистрация станут доступны после подключения сервиса авторизации.</p>
      </div>
    </section>
  );
}
