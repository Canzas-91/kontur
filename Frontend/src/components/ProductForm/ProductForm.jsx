import Button from "../Button/Button";
import styles from "./ProductForm.module.css";

export default function ProductForm({ role, editor, onChange, onSubmit, onCancel }) {
  return (
    <section className={styles.editor} aria-labelledby="editor-title">
      <div className={styles.sectionHeading}>
        <h2 id="editor-title">
          {editor.id ? "Редактировать продукт" : "Новый продукт"}
        </h2>
        <Button variant="plain" onClick={onCancel}>
          Отмена
        </Button>
      </div>
      <form onSubmit={onSubmit}>
        <div className={styles.fields}>
          <label>
            Название продукта
            <input
              autoFocus
              required
              maxLength={100}
              name="name"
              value={editor.name}
              onChange={onChange}
              placeholder="Например, канал о дизайне"
            />
          </label>
          <label>
            Тематика
            <input
              required
              maxLength={80}
              name="direction"
              value={editor.direction}
              onChange={onChange}
              placeholder="Дизайн и творчество"
            />
          </label>
          <label>
            Ссылка
            <input
              type="url"
              name="url"
              value={editor.url}
              onChange={onChange}
              placeholder="https://"
            />
          </label>
          {role === "seller" && (
            <>
              <label>
                Тип площадки
                <select
                  name="type"
                  value={editor.type}
                  onChange={onChange}
                >
                  <option>Telegram</option>
                  <option>ВКонтакте</option>
                  <option>YouTube</option>
                  <option>Сайт</option>
                  <option>Другое</option>
                </select>
              </label>
              <label>
                Подписчики
                <input
                  type="number"
                  min="0"
                  max="1000000000"
                  step="1"
                  name="audience"
                  value={editor.audience}
                  onChange={onChange}
                />
              </label>
              <label>
                Средние просмотры
                <input
                  type="number"
                  min="0"
                  max="1000000000"
                  step="1"
                  name="views"
                  value={editor.views}
                  onChange={onChange}
                />
              </label>
              <label>
                Охват, %
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  name="reach"
                  value={editor.reach}
                  onChange={onChange}
                />
              </label>
            </>
          )}
          <label className={styles.fullWidth}>
            Описание
            <textarea
              name="description"
              maxLength={1000}
              rows={3}
              value={editor.description}
              onChange={onChange}
              placeholder="Расскажите о продукте и его аудитории"
            />
          </label>
        </div>
        <div className={styles.formFooter}>
          <span>Данные хранятся в текущем сеансе.</span>
          <Button variant="primary" type="submit">
            Сохранить продукт
          </Button>
        </div>
      </form>
    </section>
  );
}
