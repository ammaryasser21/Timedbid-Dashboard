// const data = await fetch('/api/dashboard').then(res => res.json());

export const dashboardData = {
  stats: [
    { name: 'إجمالي المزادات', value: 156, change: 12.5 },
    { name: 'المستخدمين النشطين', value: 2847, change: 8.3 },
    { name: 'الإيرادات (رس)', value: 847350, change: 15.2 },
    { name: 'معدل النمو', value: 18.5, change: -2.1 },
  ],
  
  revenueData: [
    { month: 'يناير', revenue: 125000 },
    { month: 'فبراير', revenue: 138000 },
    { month: 'مارس', revenue: 156000 },
    { month: 'أبريل', revenue: 142000 },
    { month: 'مايو', revenue: 165000 },
    { month: 'يونيو', revenue: 178000 },
  ],
  
  auctionStatusData: [
    { name: 'جاري الآن', value: 45 },
    { name: 'قريباً', value: 28 },
    { name: 'انتهى', value: 83 },
    { name: 'مُلغى', value: 12 },
  ],
  
  recentActivities: [
    {
      type: 'bid',
      description: 'مزايدة جديدة على آيفون 15 برو ماكس',
      time: 'منذ 5 دقائق',
      amount: 4500,
    },
    {
      type: 'user',
      description: 'تسجيل مستخدم جديد: أحمد محمد',
      time: 'منذ 12 دقيقة',
    },
    {
      type: 'auction',
      description: 'انتهاء مزاد ساعة رولكس',
      time: 'منذ 25 دقيقة',
      amount: 15000,
    },
    {
      type: 'bid',
      description: 'مزايدة جديدة على سيارة BMW',
      time: 'منذ 35 دقيقة',
      amount: 125000,
    },
  ],
};