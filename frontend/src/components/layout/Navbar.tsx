import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ClipboardList, ShoppingBasket, User, Utensils } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Menu', path: '/menu', icon: Utensils },
    { name: 'Cart', path: '/cart', icon: ShoppingBasket },
    { name: 'Orders', path: '/orders', icon: ClipboardList },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="bg-[#1A1A24]/80 backdrop-blur-md rounded-[2rem] p-2 flex items-center gap-1 shadow-2xl">
        {navItems.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-center rounded-full transition-all duration-300 ease-in-out ${active
                  ? 'bg-white text-black px-5 py-2.5'
                  : 'text-gray-400 hover:text-white px-3 py-2.5'
                }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out flex items-center ${active ? 'max-w-[100px] ml-2 opacity-100' : 'max-w-0 ml-0 opacity-0'
                  }`}
              >
                <span className="text-sm font-semibold whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};
