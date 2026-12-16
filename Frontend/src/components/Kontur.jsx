import { Routes, Route, NavLink } from 'react-router-dom';

import MarketPage from './Pages/MarketPage';
import DealsPage from './Pages/DealsPage';
import ChatsPage from './Pages/ChatsPage';
import ProfilePage from './Pages/ProfilePage';

import styles from './Kontur.module.css';

const Kontur = () => {
    return (
        <div className={styles.layout}>
            <nav className={styles.navigation}>

                <ul className={styles.navList}>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    } to="/market">Market</NavLink></li>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    } to="/deals">Deals</NavLink></li>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    } to="/chats">Chats</NavLink></li>
                    <li><NavLink className={({ isActive }) =>
                        isActive ? `${styles.link} ${styles.active}` : styles.link
                    } to="/profile">Profile</NavLink></li>
                </ul>
            </nav>
            <main className={styles.content}>
                <Routes>
                    <Route path="/market" element={<MarketPage />} />
                    <Route path="/deals" element={<DealsPage />} />
                    <Route path="/chats" element={<ChatsPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                </Routes>
            </main>
        </div>
    );
};
export default Kontur;