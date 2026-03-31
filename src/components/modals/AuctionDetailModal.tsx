import React from 'react';
import { X } from 'lucide-react';
import type { Auction } from '../../types';
import CountdownTimer from '../ui/CountdownTimer';

const formatCurrency = (value: number | null) => {
  if (value === null) return '—';
  return new Intl.NumberFormat('ar-SA', { style: 'currency', currency: 'SAR', minimumFractionDigits: 0 }).format(value);
};

const categoryLabels: Record<string, string> = {
  electronics: 'إلكترونيات',
  cars: 'سيارات',
  jewelry: 'مجوهرات',
  art: 'فنون',
  other: 'أخرى',
};

const statusLabels: Record<Auction['status'], string> = {
  active: 'جاري الآن',
  upcoming: 'قريباً',
  ended: 'انتهى',
};

interface AuctionDetailModalProps {
  isOpen: boolean;
  auction: Auction | null;
  onClose: () => void;
}

const AuctionDetailModal: React.FC<AuctionDetailModalProps> = ({ isOpen, auction, onClose }) => {
  if (!isOpen || !auction) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        aria-label="إغلاق"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auction-detail-title"
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg border border-foreground dark:border-dark-foreground bg-real-background dark:bg-dark-real-background shadow-xl text-right"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-foreground dark:border-dark-foreground bg-real-background dark:bg-dark-real-background px-4 py-3">
          <h2 id="auction-detail-title" className="text-lg font-semibold text-text dark:text-dark-text truncate pr-2">
            تفاصيل المزاد
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex-shrink-0 rounded-full p-1.5 text-text-secondary hover:bg-background dark:hover:bg-dark-background hover:text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {auction.images[0] && (
            <img
              src={auction.images[0]}
              alt=""
              className="w-full max-h-56 rounded-lg object-cover border border-foreground/50 dark:border-dark-foreground/50"
            />
          )}

          <div>
            <h3 className="text-xl font-bold text-text dark:text-dark-text">{auction.title}</h3>
            <p className="mt-2 text-sm text-text-secondary dark:text-dark-text-secondary whitespace-pre-wrap">
              {auction.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 text-sm">
            <div>
              <span className="text-text-secondary dark:text-dark-text-secondary">الفئة</span>
              <p className="font-medium text-text dark:text-dark-text">{categoryLabels[auction.category] ?? auction.category}</p>
            </div>
            <div>
              <span className="text-text-secondary dark:text-dark-text-secondary">الحالة</span>
              <p className="font-medium text-text dark:text-dark-text">{statusLabels[auction.status]}</p>
            </div>
            <div className="sm:col-span-2">
              <span className="text-text-secondary dark:text-dark-text-secondary">الوقت المتبقي</span>
              <div className="mt-1 font-medium text-text dark:text-dark-text">
                {auction.status === 'active' ? <CountdownTimer endDate={auction.endDate} /> : <span>—</span>}
              </div>
            </div>
            <div>
              <span className="text-text-secondary dark:text-dark-text-secondary">السعر الابتدائي</span>
              <p className="font-medium text-text dark:text-dark-text">{formatCurrency(auction.startPrice)}</p>
            </div>
            <div>
              <span className="text-text-secondary dark:text-dark-text-secondary">السعر الحالي</span>
              <p className="font-medium text-primary">{formatCurrency(auction.currentPrice ?? auction.startPrice)}</p>
            </div>
            <div>
              <span className="text-text-secondary dark:text-dark-text-secondary">ينتهي في</span>
              <p className="font-medium text-text dark:text-dark-text">
                {new Date(auction.endDate).toLocaleString('ar-SA', { dateStyle: 'medium', timeStyle: 'short' })}
              </p>
            </div>
          </div>

          {auction.bidders.length > 0 && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-text dark:text-dark-text">المزايدون</h4>
              <ul className="divide-y divide-foreground/30 dark:divide-dark-foreground/30 rounded-md border border-foreground/50 dark:border-dark-foreground/50">
                {auction.bidders.map((b, i) => (
                  <li key={`${b.name}-${i}`} className="flex items-center justify-between gap-2 px-3 py-2 text-sm">
                    <span className={b.isHighest ? 'font-semibold text-primary' : 'text-text dark:text-dark-text'}>
                      {b.name}
                      {b.isHighest ? ' (الأعلى)' : ''}
                    </span>
                    <span className="font-medium tabular-nums">{formatCurrency(b.amount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionDetailModal;
