import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import MarketPage from "./Pages/MarketPage";
import DealsPage from "./Pages/DealsPage";
import ChatsPage from "./Pages/ChatsPage";
import ProfilePage from "./Pages/ProfilePage";
import styles from "./Kontur.module.css";
import AuthForm from "./AuthForm/AuthForm";
import Dialog from "./Dialog/Dialog";
import Sidebar from "./Navigation/Sidebar";
import Topbar from "./Navigation/Topbar";


const Kontur = () => {
  const [role, setRole] = useState("buyer");
  const [panel, setPanel] = useState(null);
  const [products, setProducts] = useState({ buyer: [], seller: [] });
  const [productEditor, setProductEditor] = useState(null);
  const [profileNotice, setProfileNotice] = useState("");

  const location = useLocation();
  const [authValues, setAuthValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [authErrors, setAuthErrors] = useState({});
  const [authMessage, setAuthMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleAuthReset = () => {
    setAuthValues({ name: "", email: "", password: "", confirmPassword: "" });
    setAuthErrors({});
    setAuthMessage("");
    setShowPassword(false);
  };

  useEffect(() => {
    return () => {
      handleAuthReset();
    };
  }, [location.pathname]);

  const handleAuthChange = (event) => {
    const { name, value } = event.target;
    setAuthValues(current => ({ ...current, [name]: value }));
    setAuthErrors(current => ({ ...current, [name]: "", ...(name === "password" ? { confirmPassword: "" } : {}) }));
    setAuthMessage("");
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    const registering = location.pathname === "/register";
    const errors = {};
    if (registering && !authValues.name.trim()) errors.name = "Введите ваше имя.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authValues.email.trim())) errors.email = "Введите корректный адрес почты.";
    if (!authValues.password) errors.password = "Введите пароль.";
    else if (registering && authValues.password.length < 8) errors.password = "Пароль должен содержать не менее 8 символов.";
    if (registering && (!authValues.confirmPassword || authValues.confirmPassword !== authValues.password)) errors.confirmPassword = "Пароли должны совпадать.";
    setAuthErrors(errors);
    setAuthMessage("");
    if (Object.keys(errors).length) {
      event.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }
    setAuthValues(current => ({ ...current, password: "", confirmPassword: "" }));
    setShowPassword(false);
    setAuthMessage(registering
      ? "Сервис регистрации ещё не подключён. Аккаунт не создан."
      : "Сервис авторизации ещё не подключён. Вход не выполнен.");
  };

  const profileProducts = products[role];
  const profileStats = {
    count: profileProducts.length,
    audience: profileProducts.reduce((sum, product) => sum + product.audience, 0).toLocaleString("ru-RU"),
    views: profileProducts.reduce((sum, product) => sum + product.views, 0).toLocaleString("ru-RU"),
  };

  const handleRoleChange = (value) => {
    setRole(value);
    setPanel(null);
    setProductEditor(null);
    setProfileNotice("");
  };

  const handleAddProduct = () => {
    setProductEditor({ name: "", direction: "", url: "", type: "Telegram", audience: "", views: "", reach: "", description: "" });
    setProfileNotice("");
  };

  const handleEditProduct = (id) => {
    setProductEditor({ ...profileProducts.find(product => product.id === id) });
    setProfileNotice("");
  };

  const handleProductChange = (event) => {
    const { name, value } = event.target;
    setProductEditor(current => ({ ...current, [name]: value }));
  };

  const handleSaveProduct = (event) => {
    event.preventDefault();
    if (!productEditor) return;
    const name = productEditor.name.trim();
    const direction = productEditor.direction.trim();
    if (!name || !direction) {
      setProfileNotice("Заполните название и тематику продукта.");
      return;
    }
    let url = productEditor.url.trim();
    if (url) {
      try {
        const parsed = new URL(url);
        if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Invalid protocol");
        url = parsed.href;
      } catch {
        setProfileNotice("Укажите корректную ссылку, начинающуюся с https:// или http://.");
        return;
      }
    }
    const audience = Number(productEditor.audience);
    const views = Number(productEditor.views);
    const reach = Number(productEditor.reach);
    if (![audience, views, reach].every(value => Number.isFinite(value) && value >= 0)
      || !Number.isInteger(audience) || !Number.isInteger(views)
      || audience > 1000000000 || views > 1000000000 || reach > 100) {
      setProfileNotice("Проверьте показатели: количество должно быть целым и неотрицательным, охват — от 0 до 100%.");
      return;
    }
    const product = {
      ...productEditor, id: productEditor.id || crypto.randomUUID(),
      name, direction, url, audience, views, reach,
      description: productEditor.description.trim(),
    };
    setProducts(current => ({
      ...current,
      [role]: productEditor.id
        ? current[role].map(item => item.id === product.id ? product : item)
        : [...current[role], product],
    }));
    setProductEditor(null);
    setProfileNotice(productEditor.id ? "Изменения сохранены." : "Продукт добавлен в каталог.");
  };

  return (
    <div className={styles.layout}>
      <Sidebar role={role} onRoleChange={handleRoleChange} />
      <div className={styles.shell}>
        <Topbar
          role={role}
          onOpenCart={() => setPanel("cart")}
          onOpenMap={() => setPanel("map")}
        />
        <main className={styles.content}>
          <Routes>
            <Route path="/" element={<Navigate to="/market" replace />} />
            {["login", "register"].map(mode => (
              <Route key={mode} path={`/${mode}`} element={
                <AuthForm
                  mode={mode}
                  values={authValues}
                  errors={authErrors}
                  message={authMessage}
                  showPassword={showPassword}
                  onChange={handleAuthChange}
                  onSubmit={handleAuthSubmit}
                  onTogglePassword={() => setShowPassword(value => !value)}
                  onSwitchMode={handleAuthReset}
                />
              } />
            ))}
            <Route path="/market" element={<MarketPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/chats" element={<ChatsPage />} />
            <Route path="/profile" element={
              <ProfilePage
                role={role}
                products={profileProducts}
                stats={profileStats}
                editor={productEditor}
                notice={profileNotice}
                onAddProduct={handleAddProduct}
                onEditProduct={handleEditProduct}
                onProductChange={handleProductChange}
                onSaveProduct={handleSaveProduct}
                onCancelEdit={() => { setProductEditor(null); setProfileNotice(""); }}
              />
            } />
          </Routes>
        </main>
      </div>
      {panel && (
        <Dialog panel={panel} onClose={() => setPanel(null)} />
      )}
    </div>
  );
};
export default Kontur;
