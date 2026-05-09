import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  ShoppingBag,
  UtensilsCrossed,
  Layers,
  ChevronLeft,
  Flame,
} from 'lucide-react';

const navItems = [
  { path: '/orders', label: 'Orders', icon: ShoppingBag },
  { path: '/foods', label: 'Foods', icon: UtensilsCrossed },
  { path: '/categories', label: 'Categories', icon: Layers },
];

const pageTitles: Record<string, string> = {
  '/orders': 'Orders Management',
  '/foods': 'Food Items',
  '/categories': 'Categories',
};

export function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || 'Admin Panel';

  return (
    <div className="admin-layout">
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Flame />
          </div>
          <span className="logo-text">
            <span className="brand-crave">Crave</span>
            <span className="brand-bite">Bite</span>
            <span className="admin-tag">-admin</span>
          </span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-toggle">
          <button onClick={() => setCollapsed(c => !c)}>
            <ChevronLeft />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="admin-header">
          <h1>{pageTitle}</h1>
          <div className="header-actions">
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
