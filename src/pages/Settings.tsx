import React, { useState } from 'react';
import { Save, Globe, DollarSign, Shield, CreditCard, Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../components/ui/CustomSelect';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState({
    siteName: 'TimedBid',
    siteDescription: 'منصة المزادات الموقوتة الرائدة',
    defaultAuctionDuration: 7,
    minimumBidIncrement: 50,
    commissionRate: 10,
    currency: 'SAR',
    timezone: 'Asia/Riyadh',
    enableNotifications: true,
    requireEmailVerification: true,
    allowGuestBrowsing: true,
    paymentMethods: {
      mada: true,
      sadad: true,
      stcPay: true,
      masterCard: true,
      paypal: false,
      applePay: false,
      visaCard: true,
      tabby: true,
    },
  });

  const [coupons, setCoupons] = useState([
    { id: 1, code: 'WELCOME10', days: 30, users: 100, isActive: true },
    { id: 2, code: 'SUMMER20', days: 15, users: 50, isActive: false },
  ]);

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<any>(null);
  const [couponForm, setCouponForm] = useState({
    code: '',
    days: '',
    users: '',
  });

  const handleInputChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handlePaymentMethodChange = (method: string, enabled: boolean) => {
    setSettings(prev => ({
      ...prev,
      paymentMethods: {
        ...prev.paymentMethods,
        [method]: enabled,
      },
    }));
  };

  const handleSave = async () => {
    console.log('Saving settings:', settings);
    toast.success('تم حفظ الإعدادات بنجاح');
  };

  const handleAddCoupon = () => {
    setEditingCoupon(null);
    setCouponForm({ code: '', days: '', users: '' });
    setShowCouponModal(true);
  };

  const handleEditCoupon = (coupon: any) => {
    setEditingCoupon(coupon);
    setCouponForm({
      code: coupon.code,
      days: coupon.days.toString(),
      users: coupon.users.toString(),
    });
    setShowCouponModal(true);
  };

  const handleSaveCoupon = () => {
    if (!couponForm.code || !couponForm.days || !couponForm.users) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }

    if (editingCoupon) {
      setCoupons(prev => prev.map(coupon => 
        coupon.id === editingCoupon.id 
          ? { ...coupon, code: couponForm.code, days: parseInt(couponForm.days), users: parseInt(couponForm.users) }
          : coupon
      ));
      toast.success('تم تحديث الكوبون بنجاح');
    } else {
      const newCoupon = {
        id: Date.now(),
        code: couponForm.code,
        days: parseInt(couponForm.days),
        users: parseInt(couponForm.users),
        isActive: true,
      };
      setCoupons(prev => [...prev, newCoupon]);
      toast.success('تم إضافة الكوبون بنجاح');
    }

    setShowCouponModal(false);
    setCouponForm({ code: '', days: '', users: '' });
  };

  const handleDeleteCoupon = (id: number) => {
    setCoupons(prev => prev.filter(coupon => coupon.id !== id));
    toast.success('تم حذف الكوبون بنجاح');
  };

  const handleToggleCoupon = (id: number) => {
    setCoupons(prev => prev.map(coupon => 
      coupon.id === id ? { ...coupon, isActive: !coupon.isActive } : coupon
    ));
  };

  return (
    <div className="space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold text-text dark:text-dark-text ">إعدادات النظام</h1>
        <p className="mt-1 text-sm  text-text-secondary dark:text-dark-text-secondary ">
          إدارة إعدادات الموقع والنظام العامة.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <div className="flex items-center mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
            <Globe className="w-5 h-5 text-primary ml-3" />
            <h3 className="text-lg font-medium text-text dark:text-dark-text ">الإعدادات العامة</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">اسم الموقع</label>
              <input type="text" value={settings.siteName} onChange={(e) => handleInputChange('siteName', e.target.value)} className="input-field pr-[10px] py-[5px] w-full  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">وصف الموقع</label>
              <textarea value={settings.siteDescription} onChange={(e) => handleInputChange('siteDescription', e.target.value)} rows={3}  className="input-field pr-[10px] py-[5px] w-full  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">المنطقة الزمنية</label>
              <CustomSelect
                value={settings.timezone}
                onChange={(val) => handleInputChange('timezone', val)}
                options={[
                  { value: 'Asia/Riyadh', label: 'الرياض (GMT+3)' },
                  { value: 'Asia/Dubai', label: 'دبي (GMT+4)' },
                  { value: 'Asia/Kuwait', label: 'الكويت (GMT+3)' },
                ]}
                className="input-field"
              />
            </div>
          </div>
        </div>

        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
              <div className="flex items-center mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
                <Shield className="w-5 h-5 text-primary ml-3" />
                <h3 className="text-lg font-medium text-text dark:text-dark-text ">إعدادات الأمان</h3>
              </div>
              <div className="space-y-4">
                <SwitchControl label="تفعيل الإشعارات" description="إرسال إشعارات للمستخدمين" checked={settings.enableNotifications} onChange={(e) => handleInputChange('enableNotifications', e.target.checked)} />
                <SwitchControl label="التحقق من البريد الإلكتروني" description="يتطلب تأكيد البريد الإلكتروني" checked={settings.requireEmailVerification} onChange={(e) => handleInputChange('requireEmailVerification', e.target.checked)} />
                <SwitchControl label="السماح للزوار" description="عرض المزادات بدون تسجيل" checked={settings.allowGuestBrowsing} onChange={(e) => handleInputChange('allowGuestBrowsing', e.target.checked)} />
              </div>
            </div>
        

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            
            
            <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
              <div className="flex items-center mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
                <CreditCard className="w-5 h-5 text-primary ml-3" />
                <h3 className="text-lg font-medium text-text dark:text-dark-text ">طرق الدفع</h3>
              </div>
              <div className="space-y-4">
                <SwitchControl 
                  label="مدى" 
                  description="بطاقة مدى للدفع" 
                  checked={settings.paymentMethods.mada} 
                  onChange={(e) => handlePaymentMethodChange('mada', e.target.checked)} 
                />
                <SwitchControl 
                  label="سداد" 
                  description="خدمة سداد للدفع" 
                  checked={settings.paymentMethods.sadad} 
                  onChange={(e) => handlePaymentMethodChange('sadad', e.target.checked)} 
                />
                <SwitchControl 
                  label="STC Pay" 
                  description="محفظة STC Pay" 
                  checked={settings.paymentMethods.stcPay} 
                  onChange={(e) => handlePaymentMethodChange('stcPay', e.target.checked)} 
                />
                <SwitchControl 
                  label="Master Card" 
                  description="بطاقة ماستركارد" 
                  checked={settings.paymentMethods.masterCard} 
                  onChange={(e) => handlePaymentMethodChange('masterCard', e.target.checked)} 
                />
                <SwitchControl 
                  label="PayPal" 
                  description="خدمة PayPal" 
                  checked={settings.paymentMethods.paypal} 
                  onChange={(e) => handlePaymentMethodChange('paypal', e.target.checked)} 
                />
                <SwitchControl 
                  label="Apple Pay" 
                  description="خدمة Apple Pay" 
                  checked={settings.paymentMethods.applePay} 
                  onChange={(e) => handlePaymentMethodChange('applePay', e.target.checked)} 
                />
                <SwitchControl 
                  label="Visa Card" 
                  description="بطاقة فيزا" 
                  checked={settings.paymentMethods.visaCard} 
                  onChange={(e) => handlePaymentMethodChange('visaCard', e.target.checked)} 
                />
                <SwitchControl 
                  label="Tabby" 
                  description="خدمة Tabby للدفع الآجل" 
                  checked={settings.paymentMethods.tabby} 
                  onChange={(e) => handlePaymentMethodChange('tabby', e.target.checked)} 
                />
              </div>
            </div><div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
            <div className="flex items-center">
              <DollarSign className="w-5 h-5 text-primary ml-3" />
              <h3 className="text-lg font-medium text-text dark:text-dark-text ">إدارة الكوبونات</h3>
            </div>
            <button
              onClick={handleAddCoupon}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة كوبون</span>
            </button>
            </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-foreground dark:border-dark-foreground">
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">كود الكوبون</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">عدد الأيام</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">عدد المستخدمين</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">الحالة</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon.id} className="border-b border-foreground/20 dark:border-dark-foreground/20">
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">{coupon.code}</td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">{coupon.days} يوم</td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">{coupon.users}</td>
                    <td className="py-3 px-4">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={coupon.isActive} 
                          onChange={() => handleToggleCoupon(coupon.id)} 
                          className="sr-only peer" 
                        />
                        <div className="w-11 h-6 bg-gray-200 dark:bg-dark-foreground peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                      </label>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditCoupon(coupon)}
                          className="p-1 text-primary hover:bg-primary/10 rounded"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCoupon(coupon.id)}
                          className="p-1 text-red-500 hover:bg-red-500/10 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
              </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
              </div>
            </div>
        </div>

        {/* Coupon Management Section */}
        
      </div>

      
      <div className="flex justify-end pt-4 border-t border-foreground dark:border-dark-foreground">
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
        >
          <Save className="w-4 h-4" />
          <span>حفظ الإعدادات</span>
        </button>
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-real-background dark:bg-dark-real-background rounded-lg shadow-xl border border-foreground dark:border-dark-foreground p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-medium text-text dark:text-dark-text mb-4">
              {editingCoupon ? 'تعديل الكوبون' : 'إضافة كوبون جديد'}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  كود الكوبون
                </label>
                <input
                  type="text"
                  value={couponForm.code}
                  onChange={(e) => setCouponForm(prev => ({ ...prev, code: e.target.value }))}
                  className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                  placeholder="مثال: WELCOME10"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عدد الأيام
                </label>
                <input
                  type="number"
                  value={couponForm.days}
                  onChange={(e) => setCouponForm(prev => ({ ...prev, days: e.target.value }))}
                  className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                  placeholder="30"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                  عدد المستخدمين
                </label>
                <input
                  type="number"
                  value={couponForm.users}
                  onChange={(e) => setCouponForm(prev => ({ ...prev, users: e.target.value }))}
                  className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                  placeholder="100"
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowCouponModal(false)}
                className="px-4 py-2 text-sm font-medium text-text-secondary dark:text-dark-text-secondary hover:text-text dark:hover:text-dark-text"
              >
                إلغاء
              </button>
              <button
                onClick={handleSaveCoupon}
                className="px-4 py-2 rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                {editingCoupon ? 'تحديث' : 'إضافة'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

  
const SwitchControl: React.FC<{ label: string; description: string; checked: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between">
    <div>
      <label className="text-sm font-medium text-text dark:text-dark-text ">{label}</label>
      <p className="text-xs  text-text-secondary dark:text-dark-text-secondary ">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
        <div className="w-11 h-6 bg-gray-200 dark:bg-dark-foreground peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
    </label>
  </div>
);

export default Settings;