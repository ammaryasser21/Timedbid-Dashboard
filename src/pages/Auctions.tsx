import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { auctionsData } from '../data/auctionsData';
import AuctionModal from '../components/modals/AuctionModal';
import AuctionDetailModal from '../components/modals/AuctionDetailModal';
import CountdownTimer from '../components/ui/CountdownTimer';
import { Auction } from '../types'; // Import the Auction type
import CustomSelect from '../components/ui/CustomSelect';
import toast from 'react-hot-toast';
import ConfirmModal from '../components/ui/ConfirmModal';
import { TableCard, TableContainer, Table, THead, TBody, TR, TH, TD, EmptyState } from '../components/ui/Table';
import DensityToggle from '../components/ui/DensityToggle';

const formatCurrency = (value: number | null) => {
    if (value === null) return 'N/A';
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
};

type SortKey = 'title' | 'status' | 'currentPrice' | 'bidders';

type SortState = { key: SortKey; dir: 'asc' | 'desc' } | null;

const Auctions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null);
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState<SortState>(null);
  const [auctions, setAuctions] = useState<Auction[]>(() => [...auctionsData] as Auction[]);
  const [viewAuction, setViewAuction] = useState<Auction | null>(null);

  // Filter auctions based on search, status, and category
  const filtered = auctions.filter(auction => {
    const matchesSearch = auction.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || auction.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || auction.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (!sort) return 0;
    const { key, dir } = sort;
    const mul = dir === 'asc' ? 1 : -1;
    if (key === 'title') return mul * a.title.localeCompare(b.title, 'ar');
    if (key === 'status') return mul * a.status.localeCompare(b.status, 'ar');
    if (key === 'currentPrice') {
      const av = (a.currentPrice ?? a.startPrice) ?? 0;
      const bv = (b.currentPrice ?? b.startPrice) ?? 0;
      return mul * (av - bv);
    }
    if (key === 'bidders') return mul * (a.bidders.length - b.bidders.length);
    return 0;
  });

  const toggleSort = (key: SortKey) => {
    setSort(prev => {
      if (!prev || prev.key !== key) return { key, dir: 'asc' };
      if (prev.dir === 'asc') return { key, dir: 'desc' };
      return null;
    });
  };

  const handleEdit = (auction: Auction) => {
    setSelectedAuction(auction);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedAuction(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setPendingDeleteId(id);
    setConfirmOpen(true);
  };

  const confirmDelete = () => {
    if (pendingDeleteId == null) return;
    setAuctions(prev => prev.filter(a => a.id !== pendingDeleteId));
    toast.success('تم حذف المزاد بنجاح');
    setPendingDeleteId(null);
    setConfirmOpen(false);
  };

  const handleSaveAuction = (saved: Auction) => {
    setAuctions(prev => {
      const idx = prev.findIndex(a => a.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [saved, ...prev];
    });
  };

  const handleView = (auction: Auction) => {
    setViewAuction(auction);
  };

  const getStatusBadge = (status: Auction['status']) => {
    const statusConfig = {
      active: { classes: 'bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-400', label: 'جاري الآن' },
      upcoming: { classes: 'bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400', label: 'قريباً' },
      ended: { classes: 'bg-gray-200 text-gray-800 dark:bg-dark-foreground dark: text-text-secondary dark:text-dark-text-secondary ', label: 'انتهى' },
    };
    const config = statusConfig[status];
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.classes}`}>
        {config.label}
      </span>
    );
  };

  const getCategoryLabel = (category: string) => {
    const categoryLabels: Record<string, string> = {
      electronics: 'إلكترونيات',
      cars: 'سيارات',
      jewelry: 'مجوهرات',
      art: 'فنون',
      other: 'أخرى'
    };
    return categoryLabels[category] || category;
  };

  return (
    <div className="">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text dark:text-dark-text ">إدارة المزادات</h1>
          <p className="mt-1 text-sm  text-text-secondary dark:text-dark-text-secondary ">إدارة جميع المزادات والمنتجات في النظام.</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center gap-3">
         
          <button onClick={handleCreate} className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
            <Plus className="w-4 h-4" />
            <span>مزاد جديد</span>
          </button>
        </div>
      </div>

      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          <div className="relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5  text-text-secondary dark:text-dark-text-secondary " />
            </div>
            <input type="text" value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); }} className="block w-full pr-10 py-[5px] pr-[35px] border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" placeholder="البحث في المزادات..." />
          </div>
          <CustomSelect value={statusFilter} onChange={(val) => { setStatusFilter(val); }} options={[{ value: 'all', label: 'جميع الحالات' }, { value: 'active', label: 'جاري الآن' }, { value: 'upcoming', label: 'قريباً' }, { value: 'ended', label: 'انتهى' }]} />
          <div className="flex items-center justify-between gap-3">
            <CustomSelect value={categoryFilter} onChange={(val) => { setCategoryFilter(val); }} options={[{ value: 'all', label: 'جميع الفئات' }, { value: 'electronics', label: 'إلكترونيات' }, { value: 'cars', label: 'سيارات' }, { value: 'jewelry', label: 'مجوهرات' }, { value: 'art', label: 'فنون' }, { value: 'other', label: 'أخرى' }]} />
            <DensityToggle compact={compact} onChange={setCompact} className="hidden md:inline-flex" />
          </div>
        </div>
      </div>

      <TableCard>
        <TableContainer>
          <Table compact={compact}>
            <THead>
              <TR>
                <TH sortable sortDirection={sort?.key === 'title' ? sort.dir : null} onSort={() => toggleSort('title')}>المنتج</TH>
                <TH>الفئة</TH>
                <TH sortable sortDirection={sort?.key === 'status' ? sort.dir : null} onSort={() => toggleSort('status')}>الحالة</TH>
                <TH sortable sortDirection={sort?.key === 'currentPrice' ? sort.dir : null} onSort={() => toggleSort('currentPrice')}>السعر الحالي</TH>
                <TH sortable sortDirection={sort?.key === 'bidders' ? sort.dir : null} onSort={() => toggleSort('bidders')}>المشاركات</TH>
                <TH>الوقت المتبقي</TH>
                <TH className="text-center">الإجراءات</TH>
              </TR>
            </THead>
            <TBody>
              {sorted.length === 0 ? (
                <TR>
                  <TD colSpan={7} className="!px-0">
                    <EmptyState title="لا توجد بيانات" subtitle="حاول تغيير عوامل التصفية أو إضافة عنصر جديد" actionLabel="إضافة مزاد" onAction={handleCreate} />
                  </TD>
                </TR>
              ) : (
                sorted.map((auction) => (
                  <TR key={auction.id} >
                    <TD>
                      <div className="flex items-center">
                        <img className="h-10 w-10 rounded-lg object-cover flex-shrink-0" src={auction.images[0]} alt={auction.title} />
                        <div className="mr-3 min-w-0 flex-1">
                          <div className="text-sm font-medium text-text dark:text-dark-text truncate">{auction.title}</div>
                          <div className="text-xs text-text-secondary dark:text-dark-text-secondary truncate">{auction.description}</div>
                        </div>
                      </div>
                    </TD>
                    <TD>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary">{getCategoryLabel(auction.category)}</span>
                    </TD>
                    <TD>{getStatusBadge(auction.status as 'active' | 'upcoming' | 'ended')}</TD>
                    <TD className="font-semibold">{formatCurrency(auction.currentPrice ?? auction.startPrice)}</TD>
                    <TD className="text-center">{auction.bidders.length}</TD>
                    <TD>{auction.status === 'active' ? <CountdownTimer endDate={auction.endDate} /> : <span className="text-text-secondary dark:text-dark-text-secondary text-xs">--</span>}</TD>
                    <TD className="text-center">
                      <div className="flex justify-center items-center space-x-1 space-x-reverse">
                        <button onClick={() => handleView(auction as Auction)} className="p-2 text-primary dark:text-primary hover:text-primary transition-colors rounded-md hover:bg-primary/10" title="عرض التفاصيل"><Eye className="w-4 h-4" /></button>
                        <button onClick={() => handleEdit(auction as Auction)} className="p-2 text-primary dark:text-primary hover:text-primary transition-colors rounded-md hover:bg-primary/10" title="تعديل المزاد"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(auction.id)} className="p-2 text-red-500 hover:bg-red-500/10 transition-colors rounded-md hover:bg-red-500/10" title="حذف المزاد"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </TD>
                  </TR>
                ))
              )}
            </TBody>
          </Table>
        </TableContainer>
      </TableCard>

      <AuctionDetailModal
        isOpen={viewAuction !== null}
        auction={viewAuction}
        onClose={() => setViewAuction(null)}
      />
      <AuctionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        auction={selectedAuction}
        onSave={handleSaveAuction}
      />
      <ConfirmModal isOpen={confirmOpen} title="تأكيد الحذف" message={<span>هل أنت متأكد من حذف المزاد رقم <span className="font-semibold">{pendingDeleteId}</span>؟ لا يمكن التراجع عن هذه العملية.</span>} confirmText="حذف" cancelText="إلغاء" onConfirm={confirmDelete} onCancel={() => { setConfirmOpen(false); setPendingDeleteId(null); }} />
    </div>
  );
};

export default Auctions;