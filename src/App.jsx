import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router';
import { InventoryContext, InventoryProvider } from './context/InventoryContext';

// Screens
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import AddProductScreen from './screens/AddProductScreen';
import EditProductScreen from './screens/EditProductScreen';
import InventoriesScreen from './screens/InventoriesScreen';
import ProfileScreen from './screens/ProfileScreen';
import SupportScreen from './screens/SupportScreen';

import './App.css';

// ==========================================================================
// Assets: UI Icons (SVG)
// ==========================================================================
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconBell = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const IconSearch = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconSun = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const IconMoon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;
const IconBox = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>;
const IconUserSidebar = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const IconHeadphones = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '10px' }}><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>;

function AppContent() {
  const { searchTerm, setSearchTerm, profile } = useContext(InventoryContext);
  const location = useLocation();

  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const isLoginScreen = location.pathname === '/';

  return (
    <div className="app-wrapper">

      {/* ==========================================================================
          TOP NAVIGATION BAR
          ========================================================================== */}
      {!isLoginScreen && (
        <nav className="navbar">
          <div className="nav-left">
            <button className="icon-btn" onClick={() => setIsSidebarOpen(true)}>
              <IconMenu />
            </button>

            <Link to="/inventories" className="brand-container">
              <img
                src={isDarkMode ? "/logo-straska-negro.png" : "/logo-straska-blanco.png"}
                alt="Straskapp Logo"
                className="nav-logo"
              />
              <span className="brand-name">Straskapp</span>
            </Link>
          </div>

          <div className="nav-right">
            <button className="theme-toggle desktop-only" onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Alternar tema">
              {isDarkMode ? <IconMoon /> : <IconSun />}
              <div className={`toggle-track ${isDarkMode ? 'dark' : ''}`}>
                <div className={`toggle-thumb ${isDarkMode ? 'active' : ''}`}></div>
              </div>
            </button>

            <div className="nav-icons">
              <Link to="/profile" className="profile-circle clean-link desktop-only">
                <img src={profile.photo} alt="Mi Perfil" className="nav-profile-img" />
              </Link>

              <div className="notification-wrapper desktop-only">
                <button className="icon-btn notification-btn" onClick={() => setShowNotifications(!showNotifications)}>
                  <IconBell />
                  <span className="notification-dot"></span>
                </button>

                {showNotifications && (
                  <div className="dropdown-menu">
                    <h4 className="dropdown-header">Notificaciones</h4>
                    <p className="dropdown-text">No tienes nuevas notificaciones.</p>
                  </div>
                )}
              </div>

              <div className="search-container">
                <button className="icon-btn" onClick={() => setShowSearch(!showSearch)}>
                  <IconSearch />
                </button>
                <input
                  type="text"
                  className={`nav-search-input ${showSearch ? 'active' : ''}`}
                  placeholder="Buscar producto..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
        </nav>
      )}

      {/* ==========================================================================
          SIDEBAR NAVIGATION (MOBILE & DESKTOP)
          ========================================================================== */}
      {!isLoginScreen && (
        <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)}>
          <aside className="sidebar" onClick={(e) => e.stopPropagation()}>
            <div className="sidebar-header">
              <h3 className="sidebar-title">STRASKAPP</h3>
              <button className="icon-btn" onClick={() => setIsSidebarOpen(false)}>✕</button>
            </div>

            <div className="sidebar-mobile-extras mobile-only">
              <Link to="/profile" className="sidebar-profile-link" onClick={() => setIsSidebarOpen(false)}>
                <img src={profile.photo} alt="Mi Perfil" className="sidebar-avatar" />
                <span>Mi Perfil</span>
              </Link>

              <div onClick={() => setShowNotifications(!showNotifications)} className="sidebar-profile-link" style={{ cursor: 'pointer' }}>
                <div style={{ position: 'relative', display: 'flex' }}>
                  <IconBell />
                  <span className="notification-dot" style={{ right: '6px', top: '-2px' }}></span>
                </div>
                <span>Notificaciones</span>
              </div>
              {showNotifications && (
                <div style={{ paddingLeft: '44px', fontSize: '0.85rem', color: 'var(--text-dark)', marginTop: '-10px' }}>
                  No tienes nuevas notificaciones.
                </div>
              )}

              <button className="theme-toggle sidebar-theme" onClick={() => setIsDarkMode(!isDarkMode)}>
                {isDarkMode ? <IconMoon /> : <IconSun />}
                <span style={{ marginLeft: '4px', fontSize: '1rem', fontWeight: '500' }}>Modo {isDarkMode ? 'Oscuro' : 'Claro'}</span>
                <div className={`toggle-track ${isDarkMode ? 'dark' : ''}`} style={{ marginLeft: 'auto' }}>
                  <div className={`toggle-thumb ${isDarkMode ? 'active' : ''}`}></div>
                </div>
              </button>
              <hr className="sidebar-divider" />
            </div>

            <ul className="sidebar-links">
              <li>
                <Link to="/inventories" onClick={() => setIsSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
                  <IconBox /> Inventarios
                </Link>
              </li>
              <li>
                <Link to="/profile" onClick={() => setIsSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
                  <IconUserSidebar /> Perfil
                </Link>
              </li>
              <li>
                <Link to="/support" onClick={() => setIsSidebarOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
                  <IconHeadphones /> Contacto y Soporte
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      )}

      {/* ==========================================================================
          MAIN CONTENT / ROUTER
          ========================================================================== */}
      <main className="app-container">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/inventories" element={<InventoriesScreen />} />
          <Route path="/inventory" element={<HomeScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/support" element={<SupportScreen />} />
          <Route path="/add" element={<AddProductScreen />} />
          <Route path="/product/:id" element={<ProductDetailScreen />} />
          <Route path="/edit/:id" element={<EditProductScreen />} />
          <Route path="*" element={<div className="not-found"><h2>404 - No encontrado</h2></div>} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <AppContent />
    </InventoryProvider>
  );
}