import Button from "../Button/Button";
import MyProducts from "../MyProducts/MyProducts";
import ProductForm from "../ProductForm/ProductForm";
import styles from "./ProfilePage.module.css";

export default function ProfilePage({
  role,
  products,
  stats,
  editor,
  notice,
  onAddProduct,
  onEditProduct,
  onProductChange,
  onSaveProduct,
  onCancelEdit,
}) {
  return (
    <section className={styles.page} aria-labelledby="profile-title">
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>Личный кабинет</p>
          <h1 id="profile-title">Профиль</h1>
          <p className={styles.description}>
            {role === "seller"
              ? "Ваши рекламные продукты, площадки и статистика."
              : "Приватный каталог продуктов, для которых вы покупаете рекламу."}
          </p>
        </div>
        <Button variant="primary" onClick={onAddProduct}>
          + Добавить продукт
        </Button>
      </header>

      <section className={styles.account} aria-label="Аккаунт">
        <span className={styles.avatar} aria-hidden="true">
          К
        </span>
        <div>
          <h2>Мой аккаунт</h2>
          <p>
            Единый аккаунт ·{" "}
            {role === "seller" ? "продавец рекламы" : "рекламодатель"}
          </p>
        </div>
        <span className={styles.private}>Продукты видны только вам</span>
      </section>

      {role === "seller" && (
        <>
          <div className={styles.stats}>
            <div>
              <span>Ваши продукты</span>
              <strong>{stats.count}</strong>
            </div>
            <div>
              <span>Сумма подписчиков</span>
              <strong>{stats.audience}</strong>
            </div>
            <div>
              <span>Просмотры · сумма</span>
              <strong>{stats.views}</strong>
            </div>
          </div>
          <p className={styles.note}>
            Суммы по площадкам указаны без исключения пересекающейся аудитории.
          </p>
        </>
      )}

      <p className={styles.notice} role="status">
        {notice}
      </p>

      {editor && (
        <ProductForm
          role={role}
          editor={editor}
          onChange={onProductChange}
          onSubmit={onSaveProduct}
          onCancel={onCancelEdit}
        />
      )}

      <MyProducts
        role={role}
        products={products}
        onAddProduct={onAddProduct}
        onEditProduct={onEditProduct}
      />
    </section>
  );
}
