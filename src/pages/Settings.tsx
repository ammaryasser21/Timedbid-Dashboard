import React, { useState } from 'react';
import { Save, Globe, DollarSign, Clock, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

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
  });

  const handleInputChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    console.log('Saving settings:', settings);
    toast.success('تم حفظ الإعدادات بنجاح');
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
              <input type="text" value={settings.siteName} onChange={(e) => handleInputChange('siteName', e.target.value)} className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">وصف الموقع</label>
              <textarea value={settings.siteDescription} onChange={(e) => handleInputChange('siteDescription', e.target.value)} rows={3}  className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">المنطقة الزمنية</label>
              <select value={settings.timezone} onChange={(e) => handleInputChange('timezone', e.target.value)}  className="input-field  border-secondary/50 pr-[10px] py-[5px] dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary">
                <option value="Asia/Riyadh">الرياض (GMT+3)</option>
                <option value="Asia/Dubai">دبي (GMT+4)</option>
                <option value="Asia/Kuwait">الكويت (GMT+3)</option>
              </select>
            </div>
          </div>
        </div>

        
        <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
          <div className="flex items-center mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
            <Clock className="w-5 h-5 text-primary ml-3" />
            <h3 className="text-lg font-medium text-text dark:text-dark-text ">إعدادات المزادات</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">مدة المزاد الافتراضية (بالأيام)</label>
              <input type="number" value={settings.defaultAuctionDuration} onChange={(e) => handleInputChange('defaultAuctionDuration', parseInt(e.target.value))}  className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">الحد الأدنى لزيادة المزايدة (ر.س)</label>
              <input type="number" value={settings.minimumBidIncrement} onChange={(e) => handleInputChange('minimumBidIncrement', parseInt(e.target.value))}  className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">نسبة العمولة (%)</label>
              <input type="number" value={settings.commissionRate} onChange={(e) => handleInputChange('commissionRate', parseInt(e.target.value))}  className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary" />
            </div>
          </div>
        </div>
        

        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-real-background dark:bg-dark-real-background shadow-sm rounded-lg border border-foreground dark:border-dark-foreground p-6">
              <div className="flex items-center mb-6 pb-4 border-b border-foreground dark:border-dark-foreground">
                <DollarSign className="w-5 h-5 text-primary ml-3" />
                <h3 className="text-lg font-medium text-text dark:text-dark-text ">الإعدادات المالية</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium  text-text-secondary dark:text-dark-text-secondary  mb-1">العملة الافتراضية</label>
                  <select value={settings.currency} onChange={(e) => handleInputChange('currency', e.target.value)}  className="input-field pr-[10px] py-[5px]  border-secondary/50 dark:border-dark-secondary/50 rounded-md bg-background dark:bg-dark-background text-text dark:text-dark-text placeholder: text-text-secondary dark:text-dark-text-secondary  focus:ring-primary focus:border-primary">
                    <option value="SAR">ريال سعودي (ر.س)</option>
                    <option value="AED">درهم إماراتي (د.إ)</option>
                    <option value="KWD">دينار كويتي (د.ك)</option>
                  </select>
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
        </div>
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