import Button from '../Button/Button';
import { formatMoney } from './marketUtils';
import styles from './OfferDetails.module.css';

export default function OfferDetails({ offer, response, draft, products, error, selected, onAction, onChange, onSubmit }) {
  return <div className={styles.details}>
    <p>{offer.description}</p><dl><div><dt>Площадка</dt><dd>{offer.type} · {offer.format}</dd></div><div><dt>География</dt><dd>{offer.geo}</dd></div><div><dt>{offer.kind === 'request' ? 'Бюджет' : 'Стоимость'}</dt><dd>{formatMoney(offer.price)}</dd></div></dl>
    <h3>Условия размещения</h3><p>{offer.terms}</p>
    {offer.kind === 'placement' ? <Button variant="primary" onClick={() => onAction(offer.id)} aria-pressed={selected}>{selected ? 'Убрать из корзины' : 'Добавить в корзину'}</Button> : response ? <section className={styles.response}><h3>Ваш отклик сохранён</h3><p>{response.productName} · {formatMoney(response.price)}</p><p>{response.message}</p><small>Демонстрационный отклик. Рекламодателю не отправлен.</small></section> : products.length ? <form onSubmit={onSubmit} className={styles.form}>
      <h3>Отклик на запрос</h3><label>Ваша площадка<select name="productId" value={draft.productId} onChange={onChange} required><option value="">Выберите площадку</option>{products.map(product => <option value={product.id} key={product.id}>{product.name}</option>)}</select></label>
      <label>Ваша цена, ₽<input type="number" name="price" min="1" max="1000000000" step="1" required value={draft.price} onChange={onChange} /></label>
      <label>Сообщение<textarea name="message" rows={3} maxLength={1500} required value={draft.message} onChange={onChange} placeholder="Расскажите, почему ваша площадка подходит" /></label>
      {error && <p role="alert">{error}</p>}<Button type="submit" variant="primary">Сохранить отклик</Button><small>Отклик сохранится в текущем сеансе. Отправка станет доступна после подключения сервера.</small>
    </form> : <div className={styles.response}><p>Для отклика добавьте в профиле площадку типа «{offer.type}».</p><Button to="/profile" onClick={onAction}>Перейти в профиль</Button></div>}
  </div>;
}
