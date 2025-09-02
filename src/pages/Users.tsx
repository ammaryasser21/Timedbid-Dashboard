import React, { useState, useMemo } from 'react';
import { Search, UserPlus, Edit, Trash2, ShieldCheck, UserCheck, Briefcase, Users } from 'lucide-react';

// Mock data - replace with your actual data import
const usersData = [
  {
    id: 1,
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    role: 'admin',
    status: 'active',
    registrationDate: '2024-01-15',
    lastActivity: '2024-12-20'
  },
  {
    id: 2,
    name: 'فاطمة علي',
    email: 'fatima@example.com',
    role: 'seller',
    status: 'active',
    registrationDate: '2024-02-20',
    lastActivity: '2024-12-19'
  },
  {
    id: 3,
    name: 'محمد سالم',
    email: 'mohamed@example.com',
    role: 'bidder',
    status: 'inactive',
    registrationDate: '2024-03-10',
    lastActivity: '2024-11-15'
  },
  {
    id: 4,
    name: 'نورا خالد',
    email: 'noura@example.com',
    role: 'seller',
    status: 'active',
    registrationDate: '2024-04-05',
    lastActivity: '2024-12-21'
  },
  {
    id: 5,
    name: 'عبدالله أحمد',
    email: 'abdullah@example.com',
    role: 'bidder',
    status: 'active',
    registrationDate: '2024-05-12',
    lastActivity: '2024-12-20'
  }
];

const formatNumber = (value: number | bigint) => {
  try {
    return new Intl.NumberFormat('ar-SA').format(value);
  } catch (error) {
    return value.toString();
  }
};

const UsersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  // Memoize the filtering logic to prevent re-calculation on every render
  const filteredUsers = useMemo(() => {
    if (!usersData) return [];
    
    return usersData.filter(user => {
      if (!user) return false;
      
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = user.name?.toLowerCase().includes(lowerCaseSearch) ||
                           user.email?.toLowerCase().includes(lowerCaseSearch);
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [searchTerm, roleFilter]);

  const handleDeleteUser = (id: number) => {
    console.log('Delete user:', id);
  };

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      admin: { classes: 'bg-red-100 text-red-800 dark:bg-red-500/10 dark:text-red-400', label: 'مدير' },
      bidder: { classes: 'bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400', label: 'مشارك' },
      seller: { classes: 'bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-400', label: 'بائع' },
    } as const;
    const config = roleConfig[role as keyof typeof roleConfig] || { classes: 'bg-gray-100 text-gray-800 dark:bg-dark-foreground dark:text-dark-text-secondary', label: 'غير محدد' };
    return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.classes}`}>{config.label}</span>;
  };
  
  const getStatusBadge = (status: string) => {
    const isActive = status === 'active';
    return (
      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ${isActive ? 'bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-400' : 'bg-gray-200 text-gray-800 dark:bg-dark-foreground dark:text-dark-text-secondary'}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-500'}`}></span>
        {isActive ? 'نشط' : 'غير نشط'}
      </span>
    );
  };

  const statCards = [
    { 
      title: 'إجمالي المستخدمين', 
      value: usersData?.length || 0, 
      icon: Users, 
      color: 'text-primary' 
    },
    { 
      title: 'المستخدمين النشطين', 
      value: usersData?.filter(u => u.status === 'active').length || 0, 
      icon: UserCheck, 
      color: 'text-primary' 
    },
    { 
      title: 'البائعين', 
      value: usersData?.filter(u => u.role === 'seller').length || 0, 
      icon: Briefcase, 
      color: 'text-primary' 
    },
    { 
      title: 'المدراء', 
      value: usersData?.filter(u => u.role === 'admin').length || 0, 
      icon: ShieldCheck, 
      color: 'text-primary' 
    },
  ];

  const formatDate = (dateString: string | number | Date) => {
    try {
      return new Date(dateString).toLocaleDateString('ar-SA');
    } catch (error) {
      return dateString;
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
        {/* Header */}
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text dark:text-dark-text">إدارة المستخدمين</h1>
            <p className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary">إدارة حسابات المستخدمين والصلاحيات</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <UserPlus className="w-4 h-4" />
              <span>مستخدم جديد</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div key={index} className="bg-real-background dark:bg-dark-real-background p-6 shadow-sm rounded-lg border border-foreground dark:border-dark-foreground">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                    <IconComponent className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <div className="mr-4 flex-1">
                    <dt className="text-sm font-medium text-text-secondary dark:text-dark-text-secondary">{card.title}</dt>
                    <dd className="text-2xl font-bold text-text dark:text-dark-text mt-1">{formatNumber(card.value)}</dd>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-secondary dark:text-dark-text-secondary" />
              </div>
              <input 
                type="text" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
                className="block w-full pr-10 py-[5px] pr-[35px] border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary"
                placeholder="البحث بالاسم أو البريد الإلكتروني..."
              />
            </div>
            <select 
              value={roleFilter} 
              onChange={(e) => setRoleFilter(e.target.value)}  
              className="block w-full border-secondary/50 dark:border-dark-secondary/50 pr-[10px] py-[5px] rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
            >
              <option value="all">جميع الأدوار</option>
              <option value="admin">مدير</option>
              <option value="bidder">مشارك</option>
              <option value="seller">بائع</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-foreground dark:divide-dark-foreground">
              <thead className="bg-background dark:bg-dark-background">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">المستخدم</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">الدور</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">الحالة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">تاريخ التسجيل</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">آخر نشاط</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-text-secondary dark:text-dark-text-secondary uppercase tracking-wider">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground dark:divide-dark-foreground">
                {filteredUsers && filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-foreground dark:hover:bg-dark-foreground/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">{user.name?.charAt(0) || '?'}</span>
                          </div>
                          <div className="mr-4">
                            <div className="text-sm font-medium text-text dark:text-dark-text">{user.name || 'غير محدد'}</div>
                            <div className="text-xs text-text-secondary dark:text-dark-text-secondary">{user.email || 'غير محدد'}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">{getRoleBadge(user.role)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(user.status)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary dark:text-dark-text-secondary">
                        {formatDate(user.registrationDate)?.toString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary dark:text-dark-text-secondary">
                        {formatDate(user.lastActivity)?.toString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button className="p-2 text-text-secondary dark:text-dark-text-secondary hover:text-primary transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteUser(user.id)} 
                            className="p-2 text-text-secondary dark:text-dark-text-secondary hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-text-secondary dark:text-dark-text-secondary">
                      لا توجد نتائج مطابقة للبحث
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
};

export default UsersPage;