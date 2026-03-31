import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../ui/CustomSelect';
import FieldError from '../ui/FieldError';
import { inputErrorClass } from '../../lib/validation';
import type { Auction } from '../../types';

const PLACEHOLDER_IMAGE =
  'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300';

function daysUntilEnd(endDateIso: string): number {
  const ms = new Date(endDateIso).getTime() - Date.now();
  return Math.max(1, Math.ceil(ms / 86400000));
}

interface AuctionModalProps {
  isOpen: boolean;
  onClose: () => void;
  auction?: Auction | null;
  onSave: (auction: Auction) => void;
}

const AuctionModal: React.FC<AuctionModalProps> = ({ isOpen, onClose, auction, onSave }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'electronics',
    startPrice: 0,
    duration: 7,
    minimumBidIncrement: 10,
    commissionRate: 5,
    images: [''],
  });

  const [fieldErrors, setFieldErrors] = useState<{
    title?: string;
    description?: string;
    startPrice?: string;
    duration?: string;
    minimumBidIncrement?: string;
    commissionRate?: string;
  }>({});

  useEffect(() => {
    setFieldErrors({});
    if (auction) {
      setFormData({
        title: auction.title,
        description: auction.description,
        category: auction.category,
        startPrice: auction.startPrice,
        duration: daysUntilEnd(auction.endDate),
        minimumBidIncrement: 10,
        commissionRate: 5,
        images: auction.images?.length ? [...auction.images] : [''],
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'electronics',
        startPrice: 0,
        duration: 7,
        minimumBidIncrement: 10,
        commissionRate: 5,
        images: [''],
      });
    }
  }, [auction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof fieldErrors = {};
    if (!formData.title.trim()) next.title = 'يرجى إدخال عنوان المزاد';
    if (!formData.description.trim()) next.description = 'يرجى إدخال وصف المزاد';
    if (formData.startPrice < 0 || Number.isNaN(formData.startPrice)) {
      next.startPrice = 'يرجى إدخال سعر ابتدائي صحيح (0 أو أكثر)';
    }
    if (formData.duration < 1 || Number.isNaN(formData.duration)) {
      next.duration = 'المدة يجب أن تكون يوماً واحداً على الأقل';
    }
    if (formData.minimumBidIncrement < 1 || Number.isNaN(formData.minimumBidIncrement)) {
      next.minimumBidIncrement = 'الحد الأدنى للزيادة يجب أن يكون 1 ر.س على الأقل';
    }
    if (formData.commissionRate < 0 || formData.commissionRate > 100 || Number.isNaN(formData.commissionRate)) {
      next.commissionRate = 'نسبة العمولة يجب أن تكون بين 0 و 100';
    }
    setFieldErrors(next);
    if (Object.keys(next).length) return;

    const durationDays = Math.max(1, formData.duration);
    const endDate = new Date(Date.now() + durationDays * 86400000).toISOString();
    const imageList = formData.images.map(s => s.trim()).filter(Boolean);
    const images = imageList.length > 0 ? imageList : auction?.images?.length ? auction.images : [PLACEHOLDER_IMAGE];

    const saved: Auction = {
      id: auction?.id ?? Date.now(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      category: formData.category as Auction['category'],
      status: auction?.status ?? 'upcoming',
      startPrice: formData.startPrice,
      currentPrice: auction ? auction.currentPrice : null,
      endDate,
      gregorianStartDate: auction?.gregorianStartDate ?? new Date().toLocaleDateString('en-GB'),
      hijriStartDate: auction?.hijriStartDate ?? '',
      images,
      showCountdown: auction?.showCountdown ?? true,
      bidders: auction?.bidders ?? [],
    };

    onSave(saved);
    toast.success(auction ? 'تم تحديث المزاد بنجاح' : 'تم إنشاء المزاد بنجاح');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-fade-in">
      <div className="flex items-center justify-center min-h-screen p-2 sm:p-4 text-center">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" onClick={onClose} />
        
        <div className="inline-block align-middle bg-real-background dark:bg-dark-real-background rounded-lg text-right overflow-hidden shadow-xl transform transition-all w-full max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-2 sm:mx-4 my-4 sm:my-8 max-h-[90vh] flex flex-col">
          <div className="px-4 sm:px-6 pt-4 sm:pt-5 pb-4 sm:pb-6 flex-1 overflow-y-auto">
            <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-foreground dark:border-dark-foreground mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg font-bold text-text dark:text-dark-text">
                {auction ? 'تعديل المزاد' : 'إضافة مزاد جديد'}
              </h3>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-text-secondary dark:text-dark-text-secondary hover:bg-background dark:hover:bg-dark-background hover:text-primary transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4" noValidate>
              {/* Title Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عنوان المزاد
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, title: e.target.value }));
                    setFieldErrors(prev => ({ ...prev, title: undefined }));
                  }}
                  placeholder="أدخل عنوان المزاد"
                  className={`mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base ${inputErrorClass(!!fieldErrors.title)}`}
                  aria-invalid={!!fieldErrors.title}
                  aria-describedby={fieldErrors.title ? 'auction-title-error' : undefined}
                />
                <FieldError id="auction-title-error" message={fieldErrors.title} />
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  الوصف
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, description: e.target.value }));
                    setFieldErrors(prev => ({ ...prev, description: undefined }));
                  }}
                  rows={3}
                  placeholder="أدخل وصف المزاد"
                  className={`mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base resize-none ${inputErrorClass(!!fieldErrors.description)}`}
                  aria-invalid={!!fieldErrors.description}
                  aria-describedby={fieldErrors.description ? 'auction-desc-error' : undefined}
                />
                <FieldError id="auction-desc-error" message={fieldErrors.description} />
              </div>

              {/* Category and Start Price Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    الفئة
                  </label>
                  <CustomSelect
                    value={formData.category}
                    onChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
                    options={[
                      { value: 'electronics', label: 'إلكترونيات' },
                      { value: 'cars', label: 'سيارات' },
                      { value: 'jewelry', label: 'مجوهرات' },
                      { value: 'art', label: 'فنون' },
                      { value: 'other', label: 'أخرى' },
                    ]}
                    className="mt-1 block w-full"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    السعر الابتدائي (ر.س)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.startPrice}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, startPrice: parseInt(e.target.value, 10) || 0 }));
                      setFieldErrors(prev => ({ ...prev, startPrice: undefined }));
                    }}
                    placeholder="0"
                    className={`mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base ${inputErrorClass(!!fieldErrors.startPrice)}`}
                    aria-invalid={!!fieldErrors.startPrice}
                    aria-describedby={fieldErrors.startPrice ? 'auction-price-error' : undefined}
                  />
                  <FieldError id="auction-price-error" message={fieldErrors.startPrice} />
                </div>
              </div>

              {/* Images Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  الصور
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary text-xs sm:text-sm file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:bg-primary file:text-white file:text-xs sm:file:text-sm"
                />
              </div>

              {/* Settings Fields */}
              <div className="border-t border-secondary/20 dark:border-dark-secondary/20 pt-3 sm:pt-4 space-y-3 sm:space-y-4">
                <h4 className="text-sm sm:text-base font-semibold text-text dark:text-dark-text">
                  إعدادات المزاد
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      مدة المزاد (بالأيام)
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={formData.duration} 
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, duration: parseInt(e.target.value, 10) || 1 }));
                        setFieldErrors(prev => ({ ...prev, duration: undefined }));
                      }}
                      placeholder="7"
                      className={`py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base ${inputErrorClass(!!fieldErrors.duration)}`}
                      aria-invalid={!!fieldErrors.duration}
                      aria-describedby={fieldErrors.duration ? 'auction-duration-error' : undefined}
                    />
                    <FieldError id="auction-duration-error" message={fieldErrors.duration} />
                  </div>
                  
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      الحد الأدنى للزيادة (ر.س)
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={formData.minimumBidIncrement} 
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, minimumBidIncrement: parseInt(e.target.value, 10) || 1 }));
                        setFieldErrors(prev => ({ ...prev, minimumBidIncrement: undefined }));
                      }}
                      placeholder="10"
                      className={`py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base ${inputErrorClass(!!fieldErrors.minimumBidIncrement)}`}
                      aria-invalid={!!fieldErrors.minimumBidIncrement}
                      aria-describedby={fieldErrors.minimumBidIncrement ? 'auction-min-bid-error' : undefined}
                    />
                    <FieldError id="auction-min-bid-error" message={fieldErrors.minimumBidIncrement} />
                  </div>
                  
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      نسبة العمولة (%)
                    </label>
                    <input 
                      type="number" 
                      min="0" 
                      max="100"
                      value={formData.commissionRate} 
                      onChange={(e) => {
                        setFormData(prev => ({ ...prev, commissionRate: parseInt(e.target.value, 10) || 0 }));
                        setFieldErrors(prev => ({ ...prev, commissionRate: undefined }));
                      }}
                      placeholder="5"
                      className={`py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base ${inputErrorClass(!!fieldErrors.commissionRate)}`}
                      aria-invalid={!!fieldErrors.commissionRate}
                      aria-describedby={fieldErrors.commissionRate ? 'auction-commission-error' : undefined}
                    />
                    <FieldError id="auction-commission-error" message={fieldErrors.commissionRate} />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 sm:pt-4 flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 sm:space-x-reverse border-t border-secondary/20 dark:border-dark-secondary/20">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md text-text-secondary dark:text-dark-text-secondary bg-foreground dark:bg-dark-foreground hover:bg-foreground/80 dark:hover:bg-dark-foreground/80 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 dark:bg-dark-primary dark:hover:bg-dark-primary/90 transition-colors"
                >
                  {auction ? 'حفظ التعديلات' : 'إنشاء المزاد'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionModal;