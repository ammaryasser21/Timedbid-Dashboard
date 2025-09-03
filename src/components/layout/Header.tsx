import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, Bell, User, CheckCircle2, X } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: number; title: string; time: string; read: boolean }>>([
    { id: 1, title: 'تم إضافة مزاد جديد: كاميرا كانون', time: 'قبل دقيقة', read: false },
    { id: 2, title: 'مزايدة جديدة بقيمة 500 ر.س', time: 'قبل 10 دقائق', read: false },
    { id: 3, title: 'تم تسليم الطلب ORD-2025-001', time: 'قبل ساعة', read: true },
  ]);
  const unreadCount = notifications.filter(n => !n.read).length;

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(e.target as Node)) setIsNotifOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsNotifOpen(false); };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const clearAll = () => setNotifications([]);

  return (
    <header className="bg-real-background dark:bg-dark-real-background shadow-sm border-b border-foreground dark:border-dark-foreground w-[fill-available] fixed z-[50]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md text-text-secondary dark:text-dark-text-secondary  hover:text-primary hover:bg-background dark:hover:bg-dark-background"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 lg:flex-none">
            <h1 className="text-xl font-semibold text-text dark:text-dark-text">
              لوحة التحكم الرئيسية
            </h1>
          </div>

          <div className="relative flex items-center space-x-4 space-x-reverse">
            {/* Notifications */}
            <button
              onClick={() => setIsNotifOpen(o => !o)}
              className="relative p-2 text-text-secondary dark:text-dark-text-secondary hover:text-primary rounded-md hover:bg-background dark:hover:bg-dark-background"
              aria-haspopup="true"
              aria-expanded={isNotifOpen}
              aria-label="الإشعارات"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -left-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-white">{unreadCount}</span>
                </span>
              )}
            </button>

            {isNotifOpen && (
              <div ref={dropdownRef} className="absolute top-12 right-[-100%] w-80 sm:w-96 bg-real-background dark:bg-dark-real-background border border-foreground dark:border-dark-foreground rounded-lg shadow-overlay overflow-hidden">
                <div className="flex items-center justify-between px-3 py-2 border-b border-foreground dark:border-dark-foreground">
                  <div className="text-sm font-semibold text-text dark:text-dark-text">الإشعارات</div>
                  <div className="flex items-center gap-1">
                    <button onClick={markAllRead} className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md hover:bg-foreground dark:hover:bg-dark-foreground text-text-secondary dark:text-dark-text-secondary">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      قراءة الكل
                    </button>
                    <button onClick={clearAll} className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-md hover:bg-foreground dark:hover:bg-dark-foreground text-text-secondary dark:text-dark-text-secondary">
                      <X className="w-3.5 h-3.5" />
                      مسح
                    </button>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-3 py-6 text-center text-sm text-text-secondary dark:text-dark-text-secondary">لا توجد إشعارات</div>
                  ) : (
                    <ul className="divide-y divide-foreground dark:divide-dark-foreground">
                      {notifications.map(n => (
                        <li key={n.id} className={`px-3 py-3 ${!n.read ? 'bg-badge-color dark:bg-dark-badge-color' : ''}`}>
                          <div className="flex items-start justify-between">
                            <p className={`text-sm ${!n.read ? 'font-semibold text-text dark:text-dark-text' : 'text-text dark:text-dark-text'}`}>{n.title}</p>
                            <span className="text-xs text-text-secondary dark:text-dark-text-secondary whitespace-nowrap ml-3">{n.time}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-text-secondary dark:text-dark-text-secondary  hover:text-primary rounded-md hover:bg-background dark:hover:bg-dark-background"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* User avatar */}
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="text-right">
                <p className="text-sm font-medium text-text dark:text-dark-text">أحمد محمد</p>
                <p className="text-xs text-text-secondary dark:text-dark-text-secondary">مدير النظام</p>
              </div>
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;