'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: 'dashboard' },
    { name: 'Sales Orders', path: '/sales', icon: 'shopping_cart' },
    { name: 'Purchase Orders', path: '/purchases', icon: 'local_shipping' },
    { name: 'Inventory', path: '/inventory', icon: 'inventory_2' },
    { name: 'Partners', path: '/partners', icon: 'handshake' },
    { name: 'Expenses', path: '/expenses', icon: 'payments' },
    { name: 'Activity Logs', path: '/activity', icon: 'history' },
    { name: 'Settings', path: '/settings', icon: 'settings' },
  ];

  return (
    <aside className="flex flex-col w-[260px] h-screen fixed left-0 top-0 z-40 bg-surface/80 backdrop-blur-xl border-r border-white/10 shadow-2xl">
      <div className="p-8">
        <h1 className="text-3xl font-bold text-primary drop-shadow-[0_0_10px_rgba(73,252,223,0.4)]">Jenika</h1>
        <p className="text-[10px] tracking-widest text-on-surface-variant/60 uppercase mt-1">Electronics Management</p>
      </div>
      <nav className="flex-1 overflow-y-auto mt-4 px-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-6 py-3 transition-all duration-300 rounded-lg group ${
                isActive
                  ? 'border-l-4 border-primary bg-primary/10 text-primary font-bold shadow-[0_0_15px_rgba(73,252,223,0.2)] scale-[0.99]'
                  : 'text-on-surface-variant hover:bg-white/5 hover:text-primary'
              }`}
            >
              <span 
                className="material-symbols-outlined transition-transform group-hover:scale-110"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-4 py-3 glass-card rounded-xl">
          <img
            alt="Admin Avatar"
            className="w-10 h-10 rounded-full object-cover border-2 border-primary/30"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoL6tlE6MoLQvaAoWy4_HpFTUlhb8MDGBDaS9EJuBLj-ljP_XVl9I-6JpkD04QzfaLkAHt1JXjVMCZA6cPjZLgpyJFck595sNJ_hOBjq1-sCamghQRnTHwzHywRo9u0t4zhrkgCKj6DjxmukwPhA2f0F2aMPAQG6bwbzkA42uob0u72jZqyIQyEwkClh35VMwfnBGWVw3HTpQdxS9uM6u1d1ydXCmHzaiCyUvs8TATXVZG3ngvKjuVf7vfi6Q-Mq9jOxbQPAhpGPw"
          />
          <div>
            <p className="text-sm font-semibold text-white">Alex Tran</p>
            <p className="text-[10px] text-on-surface-variant">Store Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
