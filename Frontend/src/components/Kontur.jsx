import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import MarketPage from "./Pages/MarketPage";
import DealsPage from "./Pages/DealsPage";
import ChatsPage from "./Pages/ChatsPage";
import ProfilePage from "./Pages/ProfilePage";
import styles from "./Kontur.module.css";
import Button from "./Button/Button";
import Icon from "./Icon/Icon";
import Sidebar from "./Navigation/Sidebar";
import Topbar from "./Navigation/Topbar";
import { sections } from "./Navigation/sections";


const Kontur = () => {
  const [role, setRole] = useState("buyer");
  const [panel, setPanel] = useState(null);

  return (
    <div className={styles.layout}>
      <Sidebar role={role} onRoleChange={(value) => {
        setRole(value);
        setPanel(null);
      }} />
      <div className={styles.shell}>
        <Topbar
          role={role}
          onOpenCart={() => setPanel("cart")}
          onOpenMap={() => setPanel("map")}
        />
        <main className={styles.content}>
          <Routes>
            <Route path="/" element={<Navigate to="/market" replace />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/chats" element={<ChatsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
      </div>
      {panel && (
        <dialog
          open
          className={styles.dialog}
          aria-labelledby="panel-title"
          ref={(node) => {
            if (node && !node.matches(":modal")) {
              node.close();
              node.showModal();
            }
          }}
          onCancel={() => setPanel(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setPanel(null);
          }}
        >
          <div className={styles.dialogBody}>
            <div className={styles.dialogHead}>
              <h2 id="panel-title">
                {panel === "cart" ? "Корзина" : "Карта разделов"}
              </h2>
              <Button
                variant="close"
                onClick={() => setPanel(null)}
                aria-label="Закрыть"
              >
                ×
              </Button>
            </div>
            {panel === "cart" ? (
              <>
                <p>В корзине пока нет размещений.</p>
                <Button
                  variant="link"
                  to="/market"
                  onClick={() => setPanel(null)}
                >
                  Перейти на биржу →
                </Button>
              </>
            ) : (
              <nav aria-label="Карта разделов">
                {sections.map(({ path, label, icon }) => (
                  <Button
                    variant="link"
                    key={path}
                    to={path}
                    onClick={() => setPanel(null)}
                  >
                    <Icon name={icon} />
                    {label}
                  </Button>
                ))}
              </nav>
            )}
          </div>
        </dialog>
      )}
    </div>
  );
};
export default Kontur;
