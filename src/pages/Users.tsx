import  { useState, useMemo } from 'react';
import { Search, UserPlus, Edit, Trash2, ShieldCheck, UserCheck, Briefcase, Users } from 'lucide-react';
import CustomSelect from '../components/ui/CustomSelect';
import ConfirmModal from '../components/ui/ConfirmModal';
import FieldError from '../components/ui/FieldError';
import toast from 'react-hot-toast';
import { inputErrorClass, isValidEmail } from '../lib/validation';
import { TableCard, TableContainer, Table, THead, TBody, TR, TH, TD, EmptyState } from '../components/ui/Table';
import DensityToggle from '../components/ui/DensityToggle';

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

type SortKey = 'name' | 'email' | 'role' | 'status' | 'registrationDate' | 'lastActivity';

type SortState = { key: SortKey; dir: 'asc' | 'desc' } | null;

const UsersPage = () => {
  const [users, setUsers] = useState(usersData);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<SortState>(null);

  // add/edit modal state
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    role: 'bidder',
    status: 'active',
  });
  const [userFieldErrors, setUserFieldErrors] = useState<{ name?: string; email?: string }>({});

  // delete confirm modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);

  // Memoize the filtering logic to prevent re-calculation on every render
  const filteredUsers = useMemo(() => {
    if (!users) return [];
    const base = users.filter(user => {
      if (!user) return false;
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = user.name?.toLowerCase().includes(lowerCaseSearch) || user.email?.toLowerCase().includes(lowerCaseSearch);
      const matchesRole = roleFilter === 'all' || user.role === roleFilter;
      return matchesSearch && matchesRole;
    });

    if (!sort) return base;
    const { key, dir } = sort;
    const mul = dir === 'asc' ? 1 : -1;
    return [...base].sort((a, b) => {
      if (key === 'registrationDate' || key === 'lastActivity') {
        return mul * (new Date(a[key]).getTime() - new Date(b[key]).getTime());
      }
      // @ts-ignore
      return mul * String(a[key] ?? '').localeCompare(String(b[key] ?? ''), 'ar');
    });
  }, [users, searchTerm, roleFilter, sort]);

  const toggleSort = (key: SortKey) => {
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' };
      if (prev.dir === 'asc') return { key, dir: 'desc' };
      return null;
    });
  };

  const openAddUser = () => {
    setEditingUserId(null);
    setUserFieldErrors({});
    setUserForm({ name: '', email: '', role: 'bidder', status: 'active' });
    setShowUserModal(true);
  };

  const openEditUser = (id: number) => {
    const u = users.find(x => x.id === id);
    if (!u) return;
    setEditingUserId(id);
    setUserFieldErrors({});
    setUserForm({ name: u.name, email: u.email, role: u.role as any, status: u.status as any });
    setShowUserModal(true);
  };

  const handleSaveUser = () => {
    const next: { name?: string; email?: string } = {};
    if (!userForm.name.trim()) next.name = 'يرجى إدخال الاسم';
    if (!userForm.email.trim()) next.email = 'يرجى إدخال البريد الإلكتروني';
    else if (!isValidEmail(userForm.email)) next.email = 'صيغة البريد الإلكتروني غير صحيحة';
    setUserFieldErrors(next);
    if (Object.keys(next).length) return;

    if (editingUserId) {
      setUsers(prev => prev.map(u => u.id === editingUserId ? { ...u, ...userForm } : u));
      toast.success('تم تحديث المستخدم بنجاح');
    } else {
      const newUser = {
        id: Date.now(),
        ...userForm,
        registrationDate: new Date().toISOString().slice(0,10),
        lastActivity: new Date().toISOString().slice(0,10),
      } as any;
      setUsers(prev => [newUser, ...prev]);
      toast.success('تم إضافة المستخدم بنجاح');
    }
    setShowUserModal(false);
    setUserFieldErrors({});
  };

  const askDeleteUser = (id: number) => {
    setPendingDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDeleteUser = () => {
    if (pendingDeleteId == null) return;
    setUsers(prev => prev.filter(u => u.id !== pendingDeleteId));
    toast.success('تم حذف المستخدم بنجاح');
    setPendingDeleteId(null);
    setConfirmOpen(false);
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
      value: users?.length || 0, 
      icon: Users, 
      color: 'text-primary' 
    },
    { 
      title: 'المستخدمين النشطين', 
      value: users?.filter(u => u.status === 'active').length || 0, 
      icon: UserCheck, 
      color: 'text-primary' 
    },
    { 
      title: 'البائعين', 
      value: users?.filter(u => u.role === 'seller').length || 0, 
      icon: Briefcase, 
      color: 'text-primary' 
    },
    { 
      title: 'المدراء', 
      value: users?.filter(u => u.role === 'admin').length || 0, 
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
          <div className="mt-4 sm:mt-0 flex items-center gap-3">
           
            <button onClick={openAddUser} className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="relative md:col-span-2">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-text-secondary dark:text-dark-text-secondary" />
              </div>
              <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="block w-full pr-10 py-[5px] pr-[35px] border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary" placeholder="البحث بالاسم أو البريد الإلكتروني..." />
            </div>
            <div className="flex items-center justify-between gap-3">
              <CustomSelect value={roleFilter} onChange={(val) => setRoleFilter(val)} options={[{ value: 'all', label: 'جميع الأدوار' }, { value: 'admin', label: 'مدير' }, { value: 'bidder', label: 'مشارك' }, { value: 'seller', label: 'بائع' }]} />
              <DensityToggle compact={compact} onChange={setCompact} className="hidden md:inline-flex" />
            </div>
          </div>
        </div>

        {/* Users Table */}
        <TableCard>
          <TableContainer>
            <Table compact={compact}>
              <THead>
                <TR>
                  <TH sortable sortDirection={sort?.key === 'name' ? sort.dir : null} onSort={() => toggleSort('name')}>المستخدم</TH>
                  <TH sortable sortDirection={sort?.key === 'role' ? sort.dir : null} onSort={() => toggleSort('role')}>الدور</TH>
                  <TH sortable sortDirection={sort?.key === 'status' ? sort.dir : null} onSort={() => toggleSort('status')}>الحالة</TH>
                  <TH sortable sortDirection={sort?.key === 'registrationDate' ? sort.dir : null} onSort={() => toggleSort('registrationDate')}>تاريخ التسجيل</TH>
                  <TH sortable sortDirection={sort?.key === 'lastActivity' ? sort.dir : null} onSort={() => toggleSort('lastActivity')}>آخر نشاط</TH>
                  <TH className="text-center">الإجراءات</TH>
                </TR>
              </THead>
              <TBody>
                {filteredUsers && filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <TR key={user.id} >
                      <TD>
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-bold text-primary">{user.name?.charAt(0) || '?'}</span>
                          </div>
                          <div className="mr-4">
                            <div className="text-sm font-medium text-text dark:text-dark-text">{user.name || 'غير محدد'}</div>
                            <div className="text-xs text-text-secondary dark:text-dark-text-secondary">{user.email || 'غير محدد'}</div>
                          </div>
                        </div>
                      </TD>
                      <TD>{getRoleBadge(user.role)}</TD>
                      <TD>{getStatusBadge(user.status)}</TD>
                      <TD className="text-text-secondary dark:text-dark-text-secondary text-sm">{formatDate(user.registrationDate)?.toString()}</TD>
                      <TD className="text-text-secondary dark:text-dark-text-secondary text-sm">{formatDate(user.lastActivity)?.toString()}</TD>
                      <TD className="text-center">
                        <div className="flex justify-center items-center gap-2">
                       
                          <button onClick={() => openEditUser(user.id)} className="p-1 text-primary hover:bg-primary/10 rounded" title="تعديل المستخدم">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => askDeleteUser(user.id)} 
                            className="p-1 text-red-500 hover:bg-red-500/10 rounded"
                            title="حذف المستخدم"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </TD>
                    </TR>
                  ))
                ) : (
                  <TR>
                    <TD colSpan={6} className="!px-0">
                      <EmptyState title="لا توجد نتائج" subtitle="حاول تغيير البحث أو إضافة مستخدم جديد" actionLabel="إضافة مستخدم" onAction={openAddUser} />
                    </TD>
                  </TR>
                )}
              </TBody>
            </Table>
          </TableContainer>
        </TableCard>

        {/* Add/Edit User Modal */}
        {showUserModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-real-background dark:bg-dark-real-background rounded-lg shadow-xl border border-foreground dark:border-dark-foreground p-6 w-full max-w-md mx-4">
              <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">
                {editingUserId ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'}
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">الاسم</label>
                  <input
                    type="text"
                    value={userForm.name}
                    onChange={(e) => {
                      setUserForm(prev => ({ ...prev, name: e.target.value }));
                      setUserFieldErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!userFieldErrors.name)}`}
                    placeholder="اسم المستخدم"
                    aria-invalid={!!userFieldErrors.name}
                    aria-describedby={userFieldErrors.name ? 'user-name-error' : undefined}
                  />
                  <FieldError id="user-name-error" message={userFieldErrors.name} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(e) => {
                      setUserForm(prev => ({ ...prev, email: e.target.value }));
                      setUserFieldErrors(prev => ({ ...prev, email: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!userFieldErrors.email)}`}
                    placeholder="example@mail.com"
                    aria-invalid={!!userFieldErrors.email}
                    aria-describedby={userFieldErrors.email ? 'user-email-error' : undefined}
                  />
                  <FieldError id="user-email-error" message={userFieldErrors.email} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">الدور</label>
                    <CustomSelect
                      value={userForm.role}
                      onChange={(val) => setUserForm(prev => ({ ...prev, role: val }))}
                      options={[
                        { value: 'admin', label: 'مدير' },
                        { value: 'seller', label: 'بائع' },
                        { value: 'bidder', label: 'مشارك' },
                      ]}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">الحالة</label>
                    <CustomSelect
                      value={userForm.status}
                      onChange={(val) => setUserForm(prev => ({ ...prev, status: val }))}
                      options={[
                        { value: 'active', label: 'نشط' },
                        { value: 'inactive', label: 'غير نشط' },
                      ]}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">

                <button onClick={() => { setShowUserModal(false); setUserFieldErrors({}); }} className="px-4 py-2 text-sm font-medium text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text">إلغاء</button>
                <button onClick={handleSaveUser} className="px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                  {editingUserId ? 'تحديث' : 'إضافة'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Confirm Delete Modal */}
        <ConfirmModal
          isOpen={confirmOpen}
          title="تأكيد الحذف"
          message={<span>هل أنت متأكد من حذف المستخدم رقم <span className="font-semibold">{pendingDeleteId}</span>؟</span>}
          confirmText="حذف"
          cancelText="إلغاء"
          onConfirm={confirmDeleteUser}
          onCancel={() => { setConfirmOpen(false); setPendingDeleteId(null); }}
        />
    </div>
  );
};

export default UsersPage;