import React, { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { auctionsData } from '../data/auctionsData';
import AuctionModal from '../components/modals/AuctionModal';
import CountdownTimer from '../components/ui/CountdownTimer';
import { Auction } from '../types'; // Import the Auction type

const formatCurrency = (value: number | null) => {
    if (value === null) return 'N/A';
    return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
};

const Auctions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);

  // Filter auctions based on search and status
  const filteredAuctions = auctionsData.filter(auction => {
    const matchesSearch = auction.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || auction.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEdit = (auction: Auction) => {
    setSelectedAuction(auction);
    setIsModalOpen(true);
  };

  const handleCreate = () => {
    setSelectedAuction(null);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    console.log('Delete auction:', id);
    // Here you would typically call an API and then refetch or update state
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

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text dark:text-dark-text ">إدارة المزادات</h1>
          <p className="mt-1 text-sm  text-text-secondary dark:text-dark-text-secondary ">
            إدارة جميع المزادات والمنتجات في النظام.
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={handleCreate}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            <Plus className="w-4 h-4" />
            <span>مزاد جديد</span>
          </button>
        </div>
      </div>

      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5  text-text-secondary dark:text-dark-text-secondary " />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pr-10 py-[5px] pr-[35px] border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary"
              placeholder="البحث في المزادات..."
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="block w-full border-secondary/50 dark:border-dark-secondary/50 pr-[10px] py-[5px] rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
          >
            <option value="all">جميع الحالات</option>
            <option value="active">جاري الآن</option>
            <option value="upcoming">قريباً</option>
            <option value="ended">انتهى</option>
          </select>
          <select className="block w-full border-secondary/50 pr-[10px] py-[5px] dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary">
            <option value="all">جميع الفئات</option>
            <option value="electronics">إلكترونيات</option>
            <option value="cars">سيارات</option>
            <option value="jewelry">مجوهرات</option>
          </select>
        </div>
      </div>

      <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-foreground dark:divide-dark-foreground">
            <thead className="bg-background dark:bg-dark-background">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">المنتج</th>
                <th className="px-6 py-3 text-right text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">الحالة</th>
                <th className="px-6 py-3 text-right text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">السعر الحالي</th>
                <th className="px-6 py-3 text-right text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">المشاركات</th>
                <th className="px-6 py-3 text-right text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">الوقت المتبقي</th>
                <th className="px-6 py-3 text-center text-xs font-medium  text-text-secondary dark:text-dark-text-secondary  uppercase tracking-wider">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground dark:divide-dark-foreground">
              {filteredAuctions.map((auction) => (
                <tr key={auction.id} className="hover:bg-foreground dark:hover:bg-dark-foreground/50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-12 w-12 rounded-lg object-cover flex-shrink-0" src={auction.images[0]} alt={auction.title} />
                      <div className="mr-4">
                        <div className="text-sm font-medium text-text dark:text-dark-text ">{auction.title}</div>
                        <div className="text-xs  text-text-secondary dark:text-dark-text-secondary  truncate max-w-xs">{auction.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(auction.status as 'active' | 'upcoming' | 'ended')}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text dark:text-dark-text font-semibold">{formatCurrency(auction.currentPrice ?? auction.startPrice)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text dark:text-dark-text ">{auction.bidders.length}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {auction.status === 'active' ? <CountdownTimer endDate={auction.endDate} /> : <span className=" text-text-secondary dark:text-dark-text-secondary  text-xs">--</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex justify-center items-center space-x-2 space-x-reverse">
                      <button className="p-2  text-text-secondary dark:text-dark-text-secondary  hover:text-primary transition-colors"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => handleEdit(auction as Auction)} className="p-2  text-text-secondary dark:text-dark-text-secondary  hover:text-primary transition-colors"><Edit className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(auction.id)} className="p-2  text-text-secondary dark:text-dark-text-secondary  hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AuctionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} auction={selectedAuction} />
    </div>
  );
};

export default Auctions;