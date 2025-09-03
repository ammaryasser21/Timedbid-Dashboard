import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../ui/CustomSelect';

interface AuctionModalProps {
  isOpen: boolean;
  onClose: () => void;
  auction?: any;
}

const AuctionModal: React.FC<AuctionModalProps> = ({ isOpen, onClose, auction }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'electronics',
    startPrice: 0,
    duration: 7,
    images: [''],
  });

  // Settings state for the embedded settings fields
  const [settings, setSettings] = useState({
    defaultAuctionDuration: 7,
    minimumBidIncrement: 10,
    commissionRate: 5,
  });

  useEffect(() => {
    if (auction) {
      setFormData({
        title: auction.title,
        description: auction.description,
        category: auction.category,
        startPrice: auction.startPrice,
        duration: auction.duration || 7,
        images: auction.images || [''],
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'electronics',
        startPrice: 0,
        duration: 7,
        images: [''],
      });
    }
  }, [auction]);

  const handleInputChange = (field: string, value: number) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (auction) {
        console.log('Updating auction:', auction.id, formData);
        toast.success('تم تحديث المزاد بنجاح');
      } else {
        console.log('Creating new auction:', formData);
        toast.success('تم إنشاء المزاد بنجاح');
      }
      onClose();
    } catch (error) {
      toast.error('حدث خطأ في حفظ المزاد');
    }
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

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {/* Title Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عنوان المزاد
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="أدخل عنوان المزاد"
                  className="mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base"
                />
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  الوصف
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  placeholder="أدخل وصف المزاد"
                  className="mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base resize-none"
                />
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
                    required
                    min="0"
                    value={formData.startPrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, startPrice: parseInt(e.target.value) || 0 }))}
                    placeholder="0"
                    className="mt-1 py-2 sm:py-[5px] pr-2 sm:pr-[10px] block w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base"
                  />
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
                      value={settings.defaultAuctionDuration} 
                      onChange={(e) => handleInputChange('defaultAuctionDuration', parseInt(e.target.value) || 1)}
                      placeholder="7"
                      className="py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base" 
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      الحد الأدنى للزيادة (ر.س)
                    </label>
                    <input 
                      type="number" 
                      min="1"
                      value={settings.minimumBidIncrement} 
                      onChange={(e) => handleInputChange('minimumBidIncrement', parseInt(e.target.value) || 1)}
                      placeholder="10"
                      className="py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base" 
                    />
                  </div>
                  
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block text-xs sm:text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      نسبة العمولة (%)
                    </label>
                    <input 
                      type="number" 
                      min="0" 
                      max="100"
                      value={settings.commissionRate} 
                      onChange={(e) => handleInputChange('commissionRate', parseInt(e.target.value) || 0)}
                      placeholder="5"
                      className="py-2 sm:py-[5px] pr-2 sm:pr-[10px] w-full border border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:placeholder:text-dark-text-secondary focus:ring-primary focus:border-primary text-sm sm:text-base" 
                    />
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