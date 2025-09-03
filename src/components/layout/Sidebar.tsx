import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { 
  Home, 
  Gavel, 
  Users, 
  BarChart3, 
  Settings, 
  X, 
  Book,
  ShoppingCart
} from 'lucide-react';
import { LogOut } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'الرئيسية', href: '/dashboard', icon: Home },
  { name: 'المزادات', href: '/auctions', icon: Gavel },
  { name: 'المستخدمون', href: '/users', icon: Users },
  // { name: 'التحليلات', href: '/analytics', icon: BarChart3 },

  { name:'المدونات', href: '/blogs', icon: Book },
  { name:'الطلبات', href: '/orders', icon: ShoppingCart },  
  { name: 'الإعدادات', href: '/settings', icon: Settings },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <div className={`
        fixed top-0 right-0 z-50 h-full w-64 bg-real-background dark:bg-dark-real-background shadow-xl
        transform transition-transform duration-300 ease-in-out lg:translate-x-0
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
         lg:inset-auto lg:shadow-none pt-[50px] lg:pt-0 
      `}>
        <div className="flex items-center justify-between p-6 border-b border-foreground dark:border-dark-foreground">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              <img src={logo} alt="TimedBid Logo" className="w-6 h-6"/>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text dark:text-dark-text">TimedBid</h2>
              <p className="text-sm text-text-secondary dark:text-dark-text-secondary">لوحة التحكم</p>
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-text-secondary dark:text-dark-text-secondary  hover:text-primary hover:bg-background dark:hover:bg-dark-background"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="mt-6 px-3">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    onClick={onClose}
                    className={`
                      group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                      ${isActive 
                        ? 'bg-primary/10 text-primary dark:bg-primary/20' 
                        : 'text-text-secondary dark:text-dark-text-secondary  hover:bg-foreground hover:text-text dark:hover:bg-dark-foreground'
                      }
                    `}
                  >
                    <item.icon className={`
                      ml-3 h-5 w-5 flex-shrink-0
                      ${isActive ? 'text-primary' : 'text-icon dark:text-dark-icon group-hover:text-text-secondary dark:group-hover:text-dark-text-secondary'}
                    `} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-foreground dark:border-dark-foreground">
          <button
            onClick={() => {
              onClose();
              navigate('/login');
            }}
            className="w-full flex items-center justify-center gap-2 rounded-md bg-foreground hover:bg-foreground/80 dark:bg-dark-foreground dark:hover:bg-dark-foreground/80 text-text dark:text-dark-text py-2 mb-3"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm font-medium">تسجيل الخروج</span>
          </button>
          <div className="text-center">
            <p className="text-xs text-text-secondary dark:text-dark-text-secondary">
              © 2025 TimedBid. جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
