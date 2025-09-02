import React from 'react';
import { Menu, Moon, Sun, Bell, User } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="bg-real-background dark:bg-dark-real-background shadow-sm border-b border-foreground dark:border-dark-foreground w-[fill-available] fixed z-[100]">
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

          <div className="flex items-center space-x-4 space-x-reverse">
            <button className="relative p-2 text-text-secondary dark:text-dark-text-secondary  hover:text-primary">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -left-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-white">3</span>
              </span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 text-text-secondary dark:text-dark-text-secondary  hover:text-primary rounded-md hover:bg-background dark:hover:bg-dark-background"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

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