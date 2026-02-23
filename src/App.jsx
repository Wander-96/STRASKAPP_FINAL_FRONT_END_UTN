import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route, Link } from 'react-router';
import { InventoryContext, InventoryProvider } from './context/InventoryContext';

// Pantallas
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import AddProductScreen from './screens/AddProductScreen';
import EditProductScreen from './screens/EditProductScreen';
import InventoriesScreen from './screens/InventoriesScreen';
import ProfileScreen from './screens/ProfileScreen';
import SupportScreen from './screens/SupportScreen';

import './App.css';

// ÍCONOS MINIMALISTAS (SVG)
const IconMenu = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const IconBell = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>;
const IconSearch = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;

function AppContent() {
  const { searchTerm, setSearchTerm, profile } = useContext(InventoryContext);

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

  return (
    <div className="app-wrapper">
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
          <button className="theme-toggle" onClick={() => setIsDarkMode(!isDarkMode)} aria-label="Alternar tema">
            <span className="theme-icon">{isDarkMode ? '🌙' : '☀️'}</span>
            <div className={`toggle-track ${isDarkMode ? 'dark' : ''}`}>
              <div className={`toggle-thumb ${isDarkMode ? 'active' : ''}`}></div>
            </div>
          </button>

          <div className="nav-icons">
            <Link to="/profile" className="profile-circle clean-link">
              <img src={profile.photo} alt="Mi Perfil" className="nav-profile-img" />
            </Link>

            <div className="notification-wrapper">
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

      <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)}>
        <aside className="sidebar" onClick={(e) => e.stopPropagation()}>
          <div className="sidebar-header">
            <h3 className="sidebar-title">STRASKAPP</h3>
            <button className="icon-btn" onClick={() => setIsSidebarOpen(false)}>✕</button>
          </div>
          <ul className="sidebar-links">
            <li><Link to="/inventories" onClick={() => setIsSidebarOpen(false)}>📦 Inventarios</Link></li>
            <li><Link to="/profile" onClick={() => setIsSidebarOpen(false)}>👤 Perfil</Link></li>
            <li><Link to="/support" onClick={() => setIsSidebarOpen(false)}>🎧 Contacto y Soporte</Link></li>
          </ul>
        </aside>
      </div>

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