import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { marketOffers, emptyMarketFilters } from "../data/market";
import { filterOffers } from "./Market/marketUtils";
import OfferDetails from "./Market/OfferDetails";
import MarketCart from "./Market/MarketCart";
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

  const [marketFilters, setMarketFilters] = useState({
    buyer: { ...emptyMarketFilters },
    seller: { ...emptyMarketFilters },
  });
  const [cartIds, setCartIds] = useState([]);
  const [responses, setResponses] = useState({});
  const [selectedOfferId, setSelectedOfferId] = useState(null);
  const [responseDraft, setResponseDraft] = useState({
    productId: "",
    price: "",
    message: "",
  });
  const [responseError, setResponseError] = useState("");
  const [marketNotice, setMarketNotice] = useState("");

  const catalog = marketOffers.filter(
    (offer) => offer.kind === (role === "buyer" ? "placement" : "request"),
  );
  const filters = marketFilters[role];
  const filterError = [filters.from, filters.to, filters.audience].some(
    (value) =>
      value !== "" && (!Number.isFinite(Number(value)) || Number(value) < 0),
  )
    ? "Значения фильтров должны быть неотрицательными."
    : filters.from !== "" &&
        filters.to !== "" &&
        Number(filters.from) > Number(filters.to)
      ? "Минимальный бюджет не должен превышать максимальный."
      : "";
  const visibleOffers = filterError ? [] : filterOffers(catalog, filters);
  const filterOptions = Object.fromEntries(
    ["type", "direction", "format", "geo"].map((key) => [
      key,
      [
        ...new Set(
          catalog
            .filter(
              (offer) =>
                key !== "format" ||
                !filters.type ||
                offer.type === filters.type,
            )
            .map((offer) => offer[key]),
        ),
      ],
    ]),
  );
  const selectedOffer = catalog.find((offer) => offer.id === selectedOfferId);
  const cartOffers = marketOffers.filter((offer) => cartIds.includes(offer.id));
  const cartTotal = cartOffers.reduce((sum, offer) => sum + offer.price, 0);
  const responseProducts = products.seller.filter(
    (product) => product.type === selectedOffer?.type,
  );

  const handleMarketFilter = (event) => {
    const { name, value } = event.target;
    setMarketFilters((current) => ({
      ...current,
      [role]: {
        ...current[role],
        [name]: value,
        ...(name === "type" ? { format: "" } : {}),
      },
    }));
  };
  const handleMarketReset = () =>
    setMarketFilters((current) => ({
      ...current,
      [role]: { ...emptyMarketFilters },
    }));
  const handleOfferDetails = (id) => {
    const offer = catalog.find((item) => item.id === id);
    if (!offer) return;
    setSelectedOfferId(id);
    setResponseDraft({
      productId: "",
      price: String(offer.price),
      message: "",
    });
    setResponseError("");
    setPanel("offer");
  };
  const handleCartToggle = (id) => {
    const offer = marketOffers.find(
      (item) => item.id === id && item.kind === "placement",
    );
    if (!offer) return;
    setCartIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
    setMarketNotice(
      cartIds.includes(id)
        ? `«${offer.name}» убран из корзины.`
        : `«${offer.name}» добавлен в корзину.`,
    );
  };
  const handleOfferAction = (id) => {
    if (role === "buyer") handleCartToggle(id);
    else handleOfferDetails(id);
  };
  const handleResponseChange = (event) => {
    const { name, value } = event.target;
    setResponseDraft((current) => ({ ...current, [name]: value }));
    setResponseError("");
  };
  const handleResponseSubmit = (event) => {
    event.preventDefault();
    if (role !== "seller" || !selectedOffer || responses[selectedOffer.id])
      return;
    const product = responseProducts.find(
      (item) => item.id === responseDraft.productId,
    );
    const price = Number(responseDraft.price);
    if (
      !product ||
      !Number.isInteger(price) ||
      price <= 0 ||
      price > 1000000000 ||
      !responseDraft.message.trim()
    ) {
      setResponseError(
        "Выберите подходящую площадку, укажите положительную целую цену и сообщение.",
      );
      return;
    }
    setResponses((current) => ({
      ...current,
      [selectedOffer.id]: {
        productId: product.id,
        productName: product.name,
        price,
        message: responseDraft.message.trim(),
      },
    }));
    setMarketNotice(
      "Демонстрационный отклик сохранён. Рекламодателю не отправлен.",
    );
  };

  const location = useLocation();
  const [authValues, setAuthValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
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
    setAuthValues((current) => ({ ...current, [name]: value }));
    setAuthErrors((current) => ({
      ...current,
      [name]: "",
      ...(name === "password" ? { confirmPassword: "" } : {}),
    }));
    setAuthMessage("");
  };

  const handleAuthSubmit = (event) => {
    event.preventDefault();
    const registering = location.pathname === "/register";
    const errors = {};
    if (registering && !authValues.name.trim())
      errors.name = "Введите ваше имя.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authValues.email.trim()))
      errors.email = "Введите корректный адрес почты.";
    if (!authValues.password) errors.password = "Введите пароль.";
    else if (registering && authValues.password.length < 8)
      errors.password = "Пароль должен содержать не менее 8 символов.";
    if (
      registering &&
      (!authValues.confirmPassword ||
        authValues.confirmPassword !== authValues.password)
    )
      errors.confirmPassword = "Пароли должны совпадать.";
    setAuthErrors(errors);
    setAuthMessage("");
    if (Object.keys(errors).length) {
      event.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }
    setAuthValues((current) => ({
      ...current,
      password: "",
      confirmPassword: "",
    }));
    setShowPassword(false);
    setAuthMessage(
      registering
        ? "Сервис регистрации ещё не подключён. Аккаунт не создан."
        : "Сервис авторизации ещё не подключён. Вход не выполнен.",
    );
  };

  const profileProducts = products[role];
  const profileStats = {
    count: profileProducts.length,
    audience: profileProducts
      .reduce((sum, product) => sum + product.audience, 0)
      .toLocaleString("ru-RU"),
    views: profileProducts
      .reduce((sum, product) => sum + product.views, 0)
      .toLocaleString("ru-RU"),
  };

  const handleRoleChange = (value) => {
    setRole(value);
    setSelectedOfferId(null);
    setMarketNotice("");
    setPanel(null);
    setProductEditor(null);
    setProfileNotice("");
  };

  const handleAddProduct = () => {
    setProductEditor({
      name: "",
      direction: "",
      url: "",
      type: "Telegram",
      audience: "",
      views: "",
      reach: "",
      description: "",
    });
    setProfileNotice("");
  };

  const handleEditProduct = (id) => {
    setProductEditor({
      ...profileProducts.find((product) => product.id === id),
    });
    setProfileNotice("");
  };

  const handleProductChange = (event) => {
    const { name, value } = event.target;
    setProductEditor((current) => ({ ...current, [name]: value }));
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
        if (!["http:", "https:"].includes(parsed.protocol))
          throw new Error("Invalid protocol");
        url = parsed.href;
      } catch {
        setProfileNotice(
          "Укажите корректную ссылку, начинающуюся с https:// или http://.",
        );
        return;
      }
    }
    const audience = Number(productEditor.audience);
    const views = Number(productEditor.views);
    const reach = Number(productEditor.reach);
    if (
      ![audience, views, reach].every(
        (value) => Number.isFinite(value) && value >= 0,
      ) ||
      !Number.isInteger(audience) ||
      !Number.isInteger(views) ||
      audience > 1000000000 ||
      views > 1000000000 ||
      reach > 100
    ) {
      setProfileNotice(
        "Проверьте показатели: количество должно быть целым и неотрицательным, охват — от 0 до 100%.",
      );
      return;
    }
    const product = {
      ...productEditor,
      id: productEditor.id || crypto.randomUUID(),
      name,
      direction,
      url,
      audience,
      views,
      reach,
      description: productEditor.description.trim(),
    };
    setProducts((current) => ({
      ...current,
      [role]: productEditor.id
        ? current[role].map((item) => (item.id === product.id ? product : item))
        : [...current[role], product],
    }));
    setProductEditor(null);
    setProfileNotice(
      productEditor.id ? "Изменения сохранены." : "Продукт добавлен в каталог.",
    );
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
            {["login", "register"].map((mode) => (
              <Route
                key={mode}
                path={`/${mode}`}
                element={
                  <AuthForm
                    mode={mode}
                    values={authValues}
                    errors={authErrors}
                    message={authMessage}
                    showPassword={showPassword}
                    onChange={handleAuthChange}
                    onSubmit={handleAuthSubmit}
                    onTogglePassword={() => setShowPassword((value) => !value)}
                    onSwitchMode={handleAuthReset}
                  />
                }
              />
            ))}
            <Route
              path="/market"
              element={
                <MarketPage
                  role={role}
                  offers={visibleOffers}
                  filters={filters}
                  options={filterOptions}
                  error={filterError}
                  cartIds={cartIds}
                  responses={responses}
                  notice={marketNotice}
                  onFilterChange={handleMarketFilter}
                  onReset={handleMarketReset}
                  onDetails={handleOfferDetails}
                  onAction={handleOfferAction}
                  onOpenCart={() => setPanel("cart")}
                />
              }
            />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/chats" element={<ChatsPage />} />
            <Route
              path="/profile"
              element={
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
                  onCancelEdit={() => {
                    setProductEditor(null);
                    setProfileNotice("");
                  }}
                />
              }
            />
          </Routes>
        </main>
      </div>
      {panel && (
        <Dialog
          panel={panel}
          title={panel === "offer" ? selectedOffer?.name : undefined}
          onClose={() => setPanel(null)}
        >
          {panel === "offer" && selectedOffer ? (
            <OfferDetails
              offer={selectedOffer}
              response={responses[selectedOffer.id]}
              draft={responseDraft}
              products={responseProducts}
              error={responseError}
              selected={cartIds.includes(selectedOffer.id)}
              onAction={
                selectedOffer.kind === "placement"
                  ? handleCartToggle
                  : () => setPanel(null)
              }
              onChange={handleResponseChange}
              onSubmit={handleResponseSubmit}
            />
          ) : panel === "cart" && cartOffers.length > 0 ? (
            <MarketCart
              offers={cartOffers}
              total={cartTotal}
              onRemove={handleCartToggle}
            />
          ) : undefined}
        </Dialog>
      )}
    </div>
  );
};
export default Kontur;
