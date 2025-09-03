import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="mx-auto w-24 h-24 rounded-full bg-foreground dark:bg-dark-foreground flex items-center justify-center mb-6">
          <Search className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-text dark:text-dark-text mb-2">الصفحة غير موجودة</h1>
        <p className="text-text-secondary dark:text-dark-text-secondary mb-6">عذراً، الصفحة التي تبحث عنها غير متوفرة أو قد تم نقلها.</p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          <Home className="w-4 h-4" />
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
