import Button from "../Button/Button";
import styles from "./MarketFilters.module.css";

export default function MarketFilters({
  filters,
  options,
  error,
  onChange,
  onReset,
}) {
  return (
    <details className={styles.panel} open>
      <summary>
        Поиск и фильтры<span>Площадка, бюджет и аудитория</span>
      </summary>
      <div className={styles.body}>
        <div className={styles.search}>
          <input
            type="search"
            name="q"
            aria-label="Поиск офферов"
            placeholder="Название, рекламодатель или ключевое слово"
            value={filters.q}
            onChange={onChange}
          />
          <Button variant="plain" onClick={onReset}>
            Сбросить
          </Button>
        </div>
        <div className={styles.fields}>
          {[
            ["direction", "Направление"],
            ["type", "Тип площадки"],
            ["format", "Формат"],
            ["geo", "География"],
          ].map(([key, label]) => (
            <label key={key}>
              {label}
              <select name={key} value={filters[key]} onChange={onChange}>
                <option value="">Все варианты</option>
                {options[key].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          ))}
          <fieldset>
            <legend>Бюджет, ₽</legend>
            <div className={styles.range}>
              <input
                type="number"
                min="0"
                name="from"
                aria-label="Бюджет от"
                placeholder="От"
                value={filters.from}
                onChange={onChange}
              />
              <input
                type="number"
                min="0"
                name="to"
                aria-label="Бюджет до"
                placeholder="До"
                value={filters.to}
                onChange={onChange}
              />
            </div>
          </fieldset>
          <label>
            Аудитория от
            <input
              type="number"
              min="0"
              name="audience"
              placeholder="Человек"
              value={filters.audience}
              onChange={onChange}
            />
          </label>
        </div>
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
      </div>
    </details>
  );
}
