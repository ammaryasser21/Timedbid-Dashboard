import React, { useState, useEffect } from 'react';
import { Search, Eye, Package, Truck, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../components/ui/CustomSelect';
import { TableCard, TableContainer, Table, THead, TBody, TR, TH, TD, EmptyState } from '../components/ui/Table';
import DensityToggle from '../components/ui/DensityToggle';

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderDate: string;
  shippingAddress: string;
  trackingNumber?: string;
}

const Orders: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 1,
      orderNumber: 'ORD-2025-001',
      customerName: 'أحمد محمد السعد',
      customerEmail: 'ahmed@example.com',
      items: [
        { name: 'ساعة ذهبية أنيقة', quantity: 1, price: 2500 },
        { name: 'خاتم ماسي', quantity: 1, price: 1800 }
      ],
      totalAmount: 4300,
      status: 'delivered',
      paymentStatus: 'paid',
      orderDate: '2025-01-15',
      shippingAddress: 'الرياض، حي النخيل، شارع الملك فهد',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 2,
      orderNumber: 'ORD-2025-002',
      customerName: 'فاطمة علي الأحمد',
      customerEmail: 'fatima@example.com',
      items: [
        { name: 'لوحة فنية قديمة', quantity: 1, price: 3200 }
      ],
      totalAmount: 3200,
      status: 'shipped',
      paymentStatus: 'paid',
      orderDate: '2025-01-14',
      shippingAddress: 'جدة، حي الزهراء، شارع التحلية',
      trackingNumber: 'TRK987654321'
    },
    {
      id: 3,
      orderNumber: 'ORD-2025-003',
      customerName: 'محمد عبدالله القحطاني',
      customerEmail: 'mohammed@example.com',
      items: [
        { name: 'مجموعة عملات نادرة', quantity: 1, price: 1500 },
        { name: 'كتاب تاريخي', quantity: 2, price: 300 }
      ],
      totalAmount: 2100,
      status: 'processing',
      paymentStatus: 'paid',
      orderDate: '2025-01-13',
      shippingAddress: 'الدمام، حي الفيصلية، شارع الملك عبدالعزيز'
    },
    {
      id: 4,
      orderNumber: 'ORD-2025-004',
      customerName: 'نورا سعد المطيري',
      customerEmail: 'nora@example.com',
      items: [
        { name: 'إبريق فخاري تراثي', quantity: 1, price: 800 }
      ],
      totalAmount: 800,
      status: 'pending',
      paymentStatus: 'pending',
      orderDate: '2025-01-12',
      shippingAddress: 'الطائف، حي الشهداء، شارع الملك خالد'
    },
    {
      id: 5,
      orderNumber: 'ORD-2025-005',
      customerName: 'خالد إبراهيم الشمري',
      customerEmail: 'khalid@example.com',
      items: [
        { name: 'سيف عتيق', quantity: 1, price: 5000 }
      ],
      totalAmount: 5000,
      status: 'cancelled',
      paymentStatus: 'refunded',
      orderDate: '2025-01-11',
      shippingAddress: 'الرياض، حي الملز، شارع العليا'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<{ key: 'orderNumber' | 'totalAmount' | 'status' | 'paymentStatus' | 'orderDate' | null; dir: 'asc' | 'desc' } | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    setSelectedOrder(prev => {
      if (!prev) return null;
      const fresh = orders.find(o => o.id === prev.id);
      return fresh ?? prev;
    });
  }, [orders]);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400', text: 'في الانتظار' },
      processing: { bg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400', text: 'قيد المعالجة' },
      shipped: { bg: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400', text: 'تم الشحن' },
      delivered: { bg: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400', text: 'تم التسليم' },
      cancelled: { bg: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400', text: 'ملغي' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const getPaymentStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400', text: 'في الانتظار' },
      paid: { bg: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400', text: 'مدفوع' },
      failed: { bg: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400', text: 'فشل' },
      refunded: { bg: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400', text: 'مسترد' }
    };
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sorted = [...filteredOrders].sort((a, b) => {
    if (!sort || !sort.key) return 0;
    const mul = sort.dir === 'asc' ? 1 : -1;
    if (sort.key === 'totalAmount') return mul * (a.totalAmount - b.totalAmount);
    if (sort.key === 'orderDate') return mul * (new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime());
    // string keys
    // @ts-ignore
    return mul * String(a[sort.key]).localeCompare(String(b[sort.key]), 'ar');
  });

  const toggleSort = (key: NonNullable<typeof sort>['key']) => {
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' } as any;
      if (prev.dir === 'asc') return { key, dir: 'desc' } as any;
      return null;
    });
  };

  const handleStatusUpdate = (orderId: number, newStatus: Order['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId 
        ? { 
            ...order, 
            status: newStatus,
            trackingNumber: newStatus === 'shipped' && !order.trackingNumber 
              ? `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}` 
              : order.trackingNumber
          }
        : order
    ));
    toast.success('تم تحديث حالة الطلب بنجاح');
  };

  const getTotalStats = () => {
    const totalOrders = orders.length;
    const totalRevenue = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.totalAmount, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    
    return { totalOrders, totalRevenue, pendingOrders, deliveredOrders };
  };

  const stats = getTotalStats();

  return (
    <div className="space-y-6">
      <div>
        <div className="sm:flex sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text dark:text-dark-text">الطلبات</h1>
            <p className="mt-1 text-sm text-text-secondary dark:text-dark-text-secondary">إدارة طلبات العملاء ومتابعة حالة الشحن.</p>
          </div>
         
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
          <div className="flex items-center">
            <Package className="w-8 h-8 text-primary" />
            <div className="mr-3">
              <div className="text-2xl font-bold text-text dark:text-dark-text">{stats.totalOrders}</div>
              <div className="text-sm text-text-secondary dark:text-dark-text-secondary">إجمالي الطلبات</div>
            </div>
          </div>
        </div>
        
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
          <div className="flex items-center">
            <CheckCircle className="w-8 h-8 text-primary" />
            <div className="mr-3">
              <div className="text-2xl font-bold text-text dark:text-dark-text">{stats.deliveredOrders}</div>
              <div className="text-sm text-text-secondary dark:text-dark-text-secondary">طلبات مسلمة</div>
            </div>
          </div>
        </div>
        
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
          <div className="flex items-center">
            <Clock className="w-8 h-8  text-primary" />
            <div className="mr-3">
              <div className="text-2xl font-bold text-text dark:text-dark-text">{stats.pendingOrders}</div>
              <div className="text-sm text-text-secondary dark:text-dark-text-secondary">طلبات معلقة</div>
            </div>
          </div>
        </div>
        
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
          <div className="flex items-center">
            <Truck className="w-8 h-8 text-primary" />
            <div className="mr-3">
              <div className="text-2xl font-bold text-text dark:text-dark-text">{stats.totalRevenue.toLocaleString()}</div>
              <div className="text-sm text-text-secondary dark:text-dark-text-secondary">إجمالي المبيعات (ر.س)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="sm:col-span-2">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary dark:text-dark-text-secondary w-4 h-4" />
              <input type="text" placeholder="البحث في الطلبات..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field pr-10 py-2 w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary" />
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <CustomSelect value={statusFilter} onChange={(val) => setStatusFilter(val)} options={[{ value: 'all', label: 'جميع الحالات' }, { value: 'pending', label: 'في الانتظار' }, { value: 'processing', label: 'قيد المعالجة' }, { value: 'shipped', label: 'تم الشحن' }, { value: 'delivered', label: 'تم التسليم' }, { value: 'cancelled', label: 'ملغي' }]} className="input-field" />
            <DensityToggle compact={compact} onChange={setCompact} className="hidden sm:inline-flex" />
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <TableCard>
        <TableContainer>
          <Table compact={compact}>
            <THead>
              <TR>
                <TH sortable sortDirection={sort?.key === 'orderNumber' ? sort.dir : null} onSort={() => toggleSort('orderNumber')}>رقم الطلب</TH>
                <TH>العميل</TH>
                <TH sortable sortDirection={sort?.key === 'totalAmount' ? sort.dir : null} onSort={() => toggleSort('totalAmount')}>المبلغ</TH>
                <TH sortable sortDirection={sort?.key === 'status' ? sort.dir : null} onSort={() => toggleSort('status')}>حالة الطلب</TH>
                <TH sortable sortDirection={sort?.key === 'paymentStatus' ? sort.dir : null} onSort={() => toggleSort('paymentStatus')}>حالة الدفع</TH>
                <TH sortable sortDirection={sort?.key === 'orderDate' ? sort.dir : null} onSort={() => toggleSort('orderDate')}>التاريخ</TH>
                <TH>الإجراءات</TH>
              </TR>
            </THead>
            <TBody>
              {sorted.length === 0 ? (
                <TR>
                  <TD colSpan={7} className="!px-0"><EmptyState title="لا توجد طلبات" subtitle="جرّب تغيير البحث أو الحالة" /></TD>
                </TR>
              ) : (
                sorted.map((order) => {
                  const statusConfig = getStatusBadge(order.status);
                  const paymentConfig = getPaymentStatusBadge(order.paymentStatus);
                  
                  return (
                    <TR key={order.id}>
                      <TD className="font-medium">{order.orderNumber}</TD>
                      <TD>
                        <div>
                          <div className="text-sm font-medium text-text dark:text-dark-text">{order.customerName}</div>
                          <div className="text-xs text-text-secondary dark:text-dark-text-secondary">{order.customerEmail}</div>
                        </div>
                      </TD>
                      <TD>{order.totalAmount.toLocaleString()} ر.س</TD>
                      <TD>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.bg}`}>
                          {statusConfig.text}
                        </span>
                      </TD>
                      <TD>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${paymentConfig.bg}`}>
                          {paymentConfig.text}
                        </span>
                      </TD>
                      <TD>{order.orderDate}</TD>
                      <TD>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-1 text-primary hover:bg-primary/10 rounded"
                            title="عرض التفاصيل"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          
                          {order.status === 'pending' && (
                            <CustomSelect
                              value=""
                              onChange={(val) => val && handleStatusUpdate(order.id, val as Order['status'])}
                              options={[
                                { value: '', label: 'تحديث الحالة', disabled: true },
                                { value: 'processing', label: 'قيد المعالجة' },
                                { value: 'cancelled', label: 'إلغاء' }
                              ]}
                              className="text-xs min-w-[120px]"
                              menuClassName="text-xs"
                            />
                          )}
                          
                          {order.status === 'processing' && (
                            <CustomSelect
                              value=""
                              onChange={(val) => val && handleStatusUpdate(order.id, val as Order['status'])}
                              options={[
                                { value: '', label: 'تحديث الحالة', disabled: true },
                                { value: 'shipped', label: 'شحن' },
                                { value: 'cancelled', label: 'إلغاء' }
                              ]}
                              className="text-xs min-w-[120px]"
                              menuClassName="text-xs"
                            />
                          )}
                          
                          {order.status === 'shipped' && (
                            <button
                              onClick={() => handleStatusUpdate(order.id, 'delivered')}
                              className="text-xs bg-primary text-white px-2 py-1 rounded hover:bg-primary/90"
                            >
                              تسليم
                            </button>
                          )}
                        </div>
                      </TD>
                    </TR>
                  );
                })
              )}
            </TBody>
          </Table>
        </TableContainer>
      </TableCard>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-real-background dark:bg-dark-real-background rounded-lg shadow-xl border border-foreground dark:border-dark-foreground p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">
              تفاصيل الطلب - {selectedOrder.orderNumber}
            </h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    اسم العميل
                  </label>
                  <p className="text-sm text-text dark:text-dark-text">{selectedOrder.customerName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    البريد الإلكتروني
                  </label>
                  <p className="text-sm text-text dark:text-dark-text">{selectedOrder.customerEmail}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عنوان الشحن
                </label>
                <p className="text-sm text-text dark:text-dark-text">{selectedOrder.shippingAddress}</p>
              </div>
              
              {selectedOrder.trackingNumber && (
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    رقم التتبع
                  </label>
                  <p className="text-sm text-text dark:text-dark-text font-mono">{selectedOrder.trackingNumber}</p>
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-2">
                  العناصر المطلوبة
                </label>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-background dark:bg-dark-background rounded-md">
                      <div>
                        <p className="text-sm font-medium text-text dark:text-dark-text">{item.name}</p>
                        <p className="text-xs text-text-secondary dark:text-dark-text-secondary">الكمية: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium text-text dark:text-dark-text">{item.price.toLocaleString()} ر.س</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="border-t border-foreground dark:border-dark-foreground pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-text dark:text-dark-text">المجموع:</span>
                  <span className="text-lg font-bold text-primary">{selectedOrder.totalAmount.toLocaleString()} ر.س</span>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 text-sm font-medium text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;
