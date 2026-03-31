import React, { useState } from 'react';
import { Save, Globe, DollarSign, Shield, CreditCard, Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import CustomSelect from '../components/ui/CustomSelect';
import CustomCheckbox from '../components/ui/CustomCheckbox';
import CustomDatePicker from '../components/ui/CustomDatePicker';
import FieldError from '../components/ui/FieldError';
import { inputErrorClass } from '../lib/validation';

type CouponFieldErrors = {
  code?: string;
  discountValue?: string;
  expiryDate?: string;
  minAmount?: string;
  maxAmount?: string;
  usageCount?: string;
  maxProducts?: string;
  maxUsers?: string;
};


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
    { 
      id: 1, 
      code: 'WELCOME10', 
      discountType: 'percentage',
      discountValue: 10,
      freeShipping: false,
      expiryDate: '2024-12-31',
      minAmount: 100,
      maxAmount: 1000,
      canCombine: false,
      includedProducts: [] as string[],
      excludedProducts: [] as string[],
      includedCategories: [] as string[],
      excludedCategories: [] as string[],
      usageCount: 1,
      maxProducts: 5,
      maxUsers: 100,
      isActive: true 
    },
    { 
      id: 2, 
      code: 'SUMMER20', 
      discountType: 'fixed_product',
      discountValue: 50,
      freeShipping: true,
      expiryDate: '2024-08-31',
      minAmount: 200,
      maxAmount: 2000,
      canCombine: true,
      includedProducts: [] as string[],
      excludedProducts: [] as string[],
      includedCategories: [] as string[],
      excludedCategories: [] as string[],
      usageCount: 1,
      maxProducts: 3,
      maxUsers: 50,
      isActive: false 
    },
  ]);

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<any>(null);
  const [settingsFieldErrors, setSettingsFieldErrors] = useState<{ siteName?: string; siteDescription?: string }>({});
  const [couponFieldErrors, setCouponFieldErrors] = useState<CouponFieldErrors>({});
  const [couponForm, setCouponForm] = useState({
    code: '',
    discountType: 'percentage',
    discountValue: '',
    freeShipping: false,
    expiryDate: '',
    minAmount: '',
    maxAmount: '',
    canCombine: false,
    includedProducts: [] as string[],
    excludedProducts: [] as string[],
    includedCategories: [] as string[],
    excludedCategories: [] as string[],
    usageCount: '',
    maxProducts: '',
    maxUsers: '',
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
    const se: typeof settingsFieldErrors = {};
    if (!settings.siteName.trim()) se.siteName = 'يرجى إدخال اسم الموقع';
    if (!settings.siteDescription.trim()) se.siteDescription = 'يرجى إدخال وصف الموقع';
    setSettingsFieldErrors(se);
    if (Object.keys(se).length) return;
    console.log('Saving settings:', settings);
    toast.success('تم حفظ الإعدادات بنجاح');
  };

  const handleAddCoupon = () => {
    setEditingCoupon(null);
    setCouponFieldErrors({});
    setCouponForm({
      code: '',
      discountType: 'percentage',
      discountValue: '',
      freeShipping: false,
      expiryDate: '',
      minAmount: '',
      maxAmount: '',
      canCombine: false,
      includedProducts: [],
      excludedProducts: [],
      includedCategories: [],
      excludedCategories: [],
      usageCount: '',
      maxProducts: '',
      maxUsers: '',
    });
    setShowCouponModal(true);
  };

  const handleEditCoupon = (coupon: any) => {
    setEditingCoupon(coupon);
    setCouponFieldErrors({});
    setCouponForm({
      code: coupon.code,
      discountType: coupon.discountType || 'percentage',
      discountValue: coupon.discountValue?.toString() || '',
      freeShipping: coupon.freeShipping || false,
      expiryDate: coupon.expiryDate || '',
      minAmount: coupon.minAmount?.toString() || '',
      maxAmount: coupon.maxAmount?.toString() || '',
      canCombine: coupon.canCombine || false,
      includedProducts: coupon.includedProducts || [],
      excludedProducts: coupon.excludedProducts || [],
      includedCategories: coupon.includedCategories || [],
      excludedCategories: coupon.excludedCategories || [],
      usageCount: coupon.usageCount?.toString() || '',
      maxProducts: coupon.maxProducts?.toString() || '',
      maxUsers: coupon.maxUsers?.toString() || '',
    });
    setShowCouponModal(true);
  };

  const handleSaveCoupon = () => {
    const e: CouponFieldErrors = {};
    if (!couponForm.code.trim()) e.code = 'يرجى إدخال كود الكوبون';
    const dv = parseFloat(couponForm.discountValue);
    if (couponForm.discountValue === '' || Number.isNaN(dv)) {
      e.discountValue = 'يرجى إدخال قيمة خصم صحيحة';
    } else if (couponForm.discountType === 'percentage' && (dv < 0 || dv > 100)) {
      e.discountValue = 'النسبة المئوية يجب أن تكون بين 0 و 100';
    } else if (couponForm.discountType !== 'percentage' && dv < 0) {
      e.discountValue = 'قيمة الخصم يجب أن تكون صفراً أو أكثر';
    }
    if (!couponForm.expiryDate) e.expiryDate = 'يرجى اختيار تاريخ انتهاء الكوبون';

    const minA = couponForm.minAmount === '' ? undefined : parseFloat(couponForm.minAmount);
    const maxA = couponForm.maxAmount === '' ? undefined : parseFloat(couponForm.maxAmount);
    if (minA !== undefined && Number.isNaN(minA)) e.minAmount = 'يرجى إدخال رقم صحيح';
    if (maxA !== undefined && Number.isNaN(maxA)) e.maxAmount = 'يرجى إدخال رقم صحيح';
    if (
      minA !== undefined && maxA !== undefined && !Number.isNaN(minA) && !Number.isNaN(maxA) &&
      minA > maxA
    ) {
      e.minAmount = 'الحد الأدنى لا يجوز أن يتجاوز الحد الأعلى';
      e.maxAmount = 'الحد الأعلى يجب أن يكون أكبر من أو يساوي الحد الأدنى';
    }

    if (!couponForm.usageCount.trim()) e.usageCount = 'يرجى إدخال عدد مرات الاستخدام';
    else {
      const u = parseInt(couponForm.usageCount, 10);
      if (Number.isNaN(u) || u < 1 || u > 1000) e.usageCount = 'عدد مرات الاستخدام يجب أن يكون بين 1 و 1000';
    }

    if (couponForm.maxProducts !== '') {
      const mp = parseInt(couponForm.maxProducts, 10);
      if (Number.isNaN(mp) || mp < 1) e.maxProducts = 'يرجى إدخال عدد منتجات صحيح (1 أو أكثر)';
    }

    if (!couponForm.maxUsers.trim()) e.maxUsers = 'يرجى إدخال الحد الأقصى للمستخدمين';
    else {
      const mu = parseInt(couponForm.maxUsers, 10);
      if (Number.isNaN(mu) || mu < 1) e.maxUsers = 'يرجى إدخال رقم موجب صحيح';
    }

    setCouponFieldErrors(e);
    if (Object.keys(e).length) return;

    const couponData = {
      code: couponForm.code,
      discountType: couponForm.discountType,
      discountValue: parseFloat(couponForm.discountValue),
      freeShipping: couponForm.freeShipping,
      expiryDate: couponForm.expiryDate,
      minAmount: parseFloat(couponForm.minAmount) || 0,
      maxAmount: parseFloat(couponForm.maxAmount) || 999999,
      canCombine: couponForm.canCombine,
      includedProducts: couponForm.includedProducts,
      excludedProducts: couponForm.excludedProducts,
      includedCategories: couponForm.includedCategories,
      excludedCategories: couponForm.excludedCategories,
      usageCount: parseInt(couponForm.usageCount),
      maxProducts: parseInt(couponForm.maxProducts) || 999,
      maxUsers: parseInt(couponForm.maxUsers),
      isActive: true,
    };

    if (editingCoupon) {
      setCoupons(prev => prev.map(coupon => 
        coupon.id === editingCoupon.id 
          ? { ...coupon, ...couponData }
          : coupon
      ));
      toast.success('تم تحديث الكوبون بنجاح');
    } else {
      const newCoupon = {
        id: Date.now(),
        ...couponData,
      };
      setCoupons(prev => [...prev, newCoupon]);
      toast.success('تم إضافة الكوبون بنجاح');
    }

    setShowCouponModal(false);
    setCouponFieldErrors({});
    setCouponForm({
      code: '',
      discountType: 'percentage',
      discountValue: '',
      freeShipping: false,
      expiryDate: '',
      minAmount: '',
      maxAmount: '',
      canCombine: false,
      includedProducts: [],
      excludedProducts: [],
      includedCategories: [],
      excludedCategories: [],
      usageCount: '',
      maxProducts: '',
      maxUsers: '',
    });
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
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => {
                  handleInputChange('siteName', e.target.value);
                  setSettingsFieldErrors((prev) => ({ ...prev, siteName: undefined }));
                }}
                className={`input-field pr-[10px] py-[5px] w-full  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary ${inputErrorClass(!!settingsFieldErrors.siteName)}`}
                aria-invalid={!!settingsFieldErrors.siteName}
                aria-describedby={settingsFieldErrors.siteName ? 'settings-site-name-error' : undefined}
              />
              <FieldError id="settings-site-name-error" message={settingsFieldErrors.siteName} />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">وصف الموقع</label>
              <textarea
                value={settings.siteDescription}
                onChange={(e) => {
                  handleInputChange('siteDescription', e.target.value);
                  setSettingsFieldErrors((prev) => ({ ...prev, siteDescription: undefined }));
                }}
                rows={3}
                className={`input-field pr-[10px] py-[5px] w-full  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary ${inputErrorClass(!!settingsFieldErrors.siteDescription)}`}
                aria-invalid={!!settingsFieldErrors.siteDescription}
                aria-describedby={settingsFieldErrors.siteDescription ? 'settings-site-desc-error' : undefined}
              />
              <FieldError id="settings-site-desc-error" message={settingsFieldErrors.siteDescription} />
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
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">نوع الخصم</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">قيمة الخصم</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">شحن مجاني</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">تاريخ الانتهاء</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">الحالة</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-text dark:text-dark-text ">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => (
                  <tr key={coupon.id} className="border-b border-foreground/20 dark:border-dark-foreground/20">
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text font-medium">{coupon.code}</td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">
                      {coupon.discountType === 'percentage' ? 'نسبة مئوية' : 
                       coupon.discountType === 'fixed_product' ? 'مبلغ ثابت (منتج)' : 
                       'مبلغ ثابت (سلة)'}
                    </td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">
                      {coupon.discountValue}{coupon.discountType === 'percentage' ? '%' : ' ريال'}
                    </td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">
                      {coupon.freeShipping ? 'نعم' : 'لا'}
                    </td>
                    <td className="py-3 px-4 text-sm text-text dark:text-dark-text ">
                      {new Date(coupon.expiryDate).toLocaleDateString('ar-SA')}
                    </td>
                    <td className="py-3 px-4">
                      <CustomCheckbox
                          checked={coupon.isActive} 
                          onChange={() => handleToggleCoupon(coupon.id)} 
                        size="md"
                        variant="primary"
                        />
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-real-background dark:bg-dark-real-background rounded-lg shadow-xl border border-foreground dark:border-dark-foreground p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-medium text-text dark:text-dark-text mb-6">
              {editingCoupon ? 'تعديل الكوبون' : 'إضافة كوبون جديد'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
            <div className="space-y-4">
                <h4 className="text-md font-medium text-text dark:text-dark-text border-b border-foreground dark:border-dark-foreground pb-2">
                  المعلومات الأساسية
                </h4>
                
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    كود الكوبون *
                </label>
                <input
                  type="text"
                  value={couponForm.code}
                  onChange={(e) => {
                    setCouponForm(prev => ({ ...prev, code: e.target.value }));
                    setCouponFieldErrors(prev => ({ ...prev, code: undefined }));
                  }}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.code)}`}
                  placeholder="مثال: WELCOME10"
                  aria-invalid={!!couponFieldErrors.code}
                  aria-describedby={couponFieldErrors.code ? 'coupon-code-error' : undefined}
                />
                <FieldError id="coupon-code-error" message={couponFieldErrors.code} />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    نوع الخصم *
                  </label>
                  <CustomSelect
                    value={couponForm.discountType}
                    onChange={(val) => {
                      setCouponForm(prev => ({ ...prev, discountType: val }));
                      setCouponFieldErrors(prev => ({ ...prev, discountValue: undefined }));
                    }}
                    options={[
                      { value: 'percentage', label: 'نسبة مئوية من السعر' },
                      { value: 'fixed_product', label: 'مبلغ ثابت من سعر المنتج' },
                      { value: 'fixed_cart', label: 'مبلغ ثابت من سعر السلة' },
                    ]}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    قيمة الخصم *
                </label>
                <input
                  type="number"
                    value={couponForm.discountValue}
                    onChange={(e) => {
                      setCouponForm(prev => ({ ...prev, discountValue: e.target.value }));
                      setCouponFieldErrors(prev => ({ ...prev, discountValue: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.discountValue)}`}
                    placeholder={couponForm.discountType === 'percentage' ? '10' : '50'}
                    aria-invalid={!!couponFieldErrors.discountValue}
                    aria-describedby={couponFieldErrors.discountValue ? 'coupon-dv-error' : undefined}
                  />
                  <FieldError id="coupon-dv-error" message={couponFieldErrors.discountValue} />
                </div>

                <CustomCheckbox
                  id="freeShipping"
                  checked={couponForm.freeShipping}
                  onChange={(checked) => setCouponForm(prev => ({ ...prev, freeShipping: checked }))}
                  label="شحن مجاني"
                  variant="primary"
                />

                <CustomDatePicker
                  value={couponForm.expiryDate}
                  onChange={(date) => {
                    setCouponForm(prev => ({ ...prev, expiryDate: date }));
                    setCouponFieldErrors(prev => ({ ...prev, expiryDate: undefined }));
                  }}
                  label="تاريخ انتهاء الكوبون"
                  placeholder="اختر تاريخ الانتهاء"
                  required
                  variant={couponFieldErrors.expiryDate ? 'error' : 'primary'}
                  error={couponFieldErrors.expiryDate}
                  minDate={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Usage Limits */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-text dark:text-dark-text border-b border-foreground dark:border-dark-foreground pb-2">
                  حدود الاستخدام
                </h4>

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    الحد الأدنى للاستخدام (ريال)
                  </label>
                  <input
                    type="number"
                    value={couponForm.minAmount}
                    onChange={(e) => {
                      setCouponForm(prev => ({ ...prev, minAmount: e.target.value }));
                      setCouponFieldErrors(prev => ({ ...prev, minAmount: undefined, maxAmount: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.minAmount)}`}
                    placeholder="300"
                    aria-invalid={!!couponFieldErrors.minAmount}
                    aria-describedby={couponFieldErrors.minAmount ? 'coupon-mina-error' : undefined}
                  />
                  <FieldError id="coupon-mina-error" message={couponFieldErrors.minAmount} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    الحد الأعلى للاستخدام (ريال)
                  </label>
                  <input
                    type="number"
                    value={couponForm.maxAmount}
                    onChange={(e) => {
                      setCouponForm(prev => ({ ...prev, maxAmount: e.target.value }));
                      setCouponFieldErrors(prev => ({ ...prev, minAmount: undefined, maxAmount: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.maxAmount)}`}
                    placeholder="1000"
                    aria-invalid={!!couponFieldErrors.maxAmount}
                    aria-describedby={couponFieldErrors.maxAmount ? 'coupon-maxa-error' : undefined}
                  />
                  <FieldError id="coupon-maxa-error" message={couponFieldErrors.maxAmount} />
                </div>

                <CustomCheckbox
                  id="canCombine"
                  checked={couponForm.canCombine}
                  onChange={(checked) => setCouponForm(prev => ({ ...prev, canCombine: checked }))}
                  label="يمكن استخدامه مع كوبونات أخرى"
                  variant="primary"
                />

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    عدد مرات الاستخدام (1-1000) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="1000"
                    value={couponForm.usageCount}
                    onChange={(e) => {
                      setCouponForm(prev => ({ ...prev, usageCount: e.target.value }));
                      setCouponFieldErrors(prev => ({ ...prev, usageCount: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.usageCount)}`}
                    placeholder="1"
                    aria-invalid={!!couponFieldErrors.usageCount}
                    aria-describedby={couponFieldErrors.usageCount ? 'coupon-usage-error' : undefined}
                  />
                  <FieldError id="coupon-usage-error" message={couponFieldErrors.usageCount} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    عدد المنتجات القصوى
                  </label>
                  <input
                    type="number"
                    value={couponForm.maxProducts}
                    onChange={(e) => {
                      setCouponForm(prev => ({ ...prev, maxProducts: e.target.value }));
                      setCouponFieldErrors(prev => ({ ...prev, maxProducts: undefined }));
                    }}
                    className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.maxProducts)}`}
                    placeholder="5"
                    aria-invalid={!!couponFieldErrors.maxProducts}
                    aria-describedby={couponFieldErrors.maxProducts ? 'coupon-maxp-error' : undefined}
                  />
                  <FieldError id="coupon-maxp-error" message={couponFieldErrors.maxProducts} />
                </div>
              
              <div>
                <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                    عدد المستخدمين القصوى *
                </label>
                <input
                  type="number"
                  value={couponForm.maxUsers}
                  onChange={(e) => {
                    setCouponForm(prev => ({ ...prev, maxUsers: e.target.value }));
                    setCouponFieldErrors(prev => ({ ...prev, maxUsers: undefined }));
                  }}
                  className={`input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary ${inputErrorClass(!!couponFieldErrors.maxUsers)}`}
                  placeholder="100"
                  aria-invalid={!!couponFieldErrors.maxUsers}
                  aria-describedby={couponFieldErrors.maxUsers ? 'coupon-maxu-error' : undefined}
                />
                <FieldError id="coupon-maxu-error" message={couponFieldErrors.maxUsers} />
                </div>
              </div>

              {/* Product/Category Restrictions */}
              <div className="space-y-4 md:col-span-2">
                <h4 className="text-md font-medium text-text dark:text-dark-text border-b border-foreground dark:border-dark-foreground pb-2">
                  قيود المنتجات والفئات (اختياري)
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      المنتجات المشمولة
                    </label>
                    <input
                      type="text"
                      value={couponForm.includedProducts.join(', ')}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, includedProducts: e.target.value.split(',').map(s => s.trim()).filter(s => s) }))}
                      className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                      placeholder="أدخل أرقام المنتجات مفصولة بفاصلة"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      المنتجات المستبعدة
                    </label>
                    <input
                      type="text"
                      value={couponForm.excludedProducts.join(', ')}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, excludedProducts: e.target.value.split(',').map(s => s.trim()).filter(s => s) }))}
                      className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                      placeholder="أدخل أرقام المنتجات مفصولة بفاصلة"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      الفئات المشمولة
                    </label>
                    <input
                      type="text"
                      value={couponForm.includedCategories.join(', ')}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, includedCategories: e.target.value.split(',').map(s => s.trim()).filter(s => s) }))}
                      className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                      placeholder="أدخل أرقام الفئات مفصولة بفاصلة"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary dark:text-dark-text-secondary mb-1">
                      الفئات المستبعدة
                    </label>
                    <input
                      type="text"
                      value={couponForm.excludedCategories.join(', ')}
                      onChange={(e) => setCouponForm(prev => ({ ...prev, excludedCategories: e.target.value.split(',').map(s => s.trim()).filter(s => s) }))}
                      className="input-field pr-[10px] py-[5px] w-full border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder:text-text-secondary placeholder:dark:text-dark-text-secondary focus:ring-primary focus:border-primary"
                      placeholder="أدخل أرقام الفئات مفصولة بفاصلة"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-foreground dark:border-dark-foreground">
              <button
                onClick={() => { setShowCouponModal(false); setCouponFieldErrors({}); }}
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
    <div className="flex-1">
      <label className="text-sm font-medium text-text dark:text-dark-text ">{label}</label>
      <p className="text-xs  text-text-secondary dark:text-dark-text-secondary ">{description}</p>
    </div>
    <CustomCheckbox
      checked={checked}
      onChange={(isChecked) => onChange({ target: { checked: isChecked } } as React.ChangeEvent<HTMLInputElement>)}
      size="lg"
      variant="primary"
    />
  </div>
);

export default Settings;