
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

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

  useEffect(() => {
    if (auction) {
      setFormData({
        title: auction.title,
        description: auction.description,
        category: auction.category,
        startPrice: auction.startPrice,
        duration: 7,
        images: auction.images,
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (auction) {
        // Update existing auction
        // await updateAuction(auction.id, formData)
        console.log('Updating auction:', auction.id, formData);
        toast.success('تم تحديث المزاد بنجاح');
      } else {
        // Create new auction
        // await createAuction(formData)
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
      <div className="flex items-center justify-center min-h-screen p-4 text-center">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity" onClick={onClose} />
        
        <div className="inline-block align-middle bg-real-background dark:bg-dark-real-background rounded-lg text-right overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full">
          <div className="px-6 pt-5 pb-6">
            <div className="flex items-center justify-between pb-4 border-b border-foreground dark:border-dark-foreground mb-6">
              <h3 className="text-lg font-bold text-text dark:text-dark-text">
                {auction ? 'تعديل المزاد' : 'إضافة مزاد جديد'}
              </h3>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-text-secondary dark:text-dark-text-secondary  hover:bg-background dark:hover:bg-dark-background hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Form fields with updated styles */}
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary  mb-1">
                  عنوان المزاد
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="mt-1 block w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary  mb-1">
                  الوصف
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="mt-1 block w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary  mb-1">
                    الفئة
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="mt-1 block w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
                  >
                    <option value="electronics">إلكترونيات</option>
                    <option value="cars">سيارات</option>
                    <option value="jewelry">مجوهرات</option>
                    <option value="art">فنون</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary  mb-1">
                    السعر الابتدائي (ر.س)
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.startPrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, startPrice: parseInt(e.target.value) }))}
                    className="mt-1 block w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text focus:ring-primary focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end space-x-3 space-x-reverse">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium rounded-md text-text-secondary dark:text-dark-text-secondary  bg-foreground dark:bg-dark-foreground hover:bg-foreground/80 dark:hover:bg-dark-foreground/80"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium rounded-md text-white bg-primary hover:bg-primary/90 dark:bg-dark-primary dark:hover:bg-dark-primary/90"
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