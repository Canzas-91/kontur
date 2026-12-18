import Button from "../Button/Button";
import styles from "./MyProducts.module.css";

export default function MyProducts({
  role,
  products,
  onAddProduct,
  onEditProduct,
}) {
  return (
    <section aria-label="Мои продукты">
      <div className={styles.sectionHeading}>
        <h2>
          {role === "seller" ? "Мои площадки и продукты" : "Мои продукты"}
        </h2>
        <span>{products.length} в каталоге</span>
      </div>
      {products.length ? (
        <div className={styles.products}>
          {products.map((product) => (
            <article className={styles.product} key={product.id}>
              <div className={styles.productTop}>
                <span className={styles.productAvatar} aria-hidden="true">
                  {product.name.slice(0, 1).toUpperCase()}
                </span>
                <div className={styles.identity}>
                  <h3>{product.name}</h3>
                  <p>
                    {role === "seller" ? `${product.type} · ` : ""}
                    {product.direction}
                  </p>
                </div>
                <Button onClick={() => onEditProduct(product.id)}>
                  Редактировать
                </Button>
              </div>
              {product.description && (
                <p className={styles.productDescription}>
                  {product.description}
                </p>
              )}
              {product.url && (
                <a
                  className={styles.productUrl}
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {product.url} ↗
                </a>
              )}
              {role === "seller" && (
                <dl className={styles.metrics}>
                  <div>
                    <dt>Подписчики</dt>
                    <dd>{product.audience}</dd>
                  </div>
                  <div>
                    <dt>Просмотры</dt>
                    <dd>{product.views}</dd>
                  </div>
                  <div>
                    <dt>Охват</dt>
                    <dd>{product.reach}%</dd>
                  </div>
                </dl>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <span className={styles.emptyMark} aria-hidden="true">
            +
          </span>
          <h3>
            {role === "seller"
              ? "Добавьте первую площадку"
              : "Добавьте первый продукт"}
          </h3>
          <p>
            {role === "seller"
              ? "Сохраните информацию о площадке и её аудитории."
              : "Соберите здесь продукты, которые хотите рекламировать."}
          </p>
          <Button onClick={onAddProduct}>Добавить продукт</Button>
        </div>
      )}
    </section>
  );
}
