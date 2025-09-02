// const analytics = await fetch('/api/analytics').then(res => res.json());
// const analytics = await fetch('/api/analytics').then(res => res.json());

export const analyticsData = {
  overview: [
    { title: 'إجمالي المبيعات', value: '847,350 رس', change: '+15.2%' },
    { title: 'متوسط سعر المزاد', value: '5,432 رس', change: '+8.1%' },
    { title: 'معدل التحويل', value: '23.5%', change: '+4.3%' },
    { title: 'المزادات المكتملة', value: '156', change: '+12.5%' },
  ],
  
  bidActivity: [
    { day: 'السبت', bids: 45 },
    { day: 'الأحد', bids: 52 },
    { day: 'الاثنين', bids: 38 },
    { day: 'الثلاثاء', bids: 61 },
    { day: 'الأربعاء', bids: 55 },
    { day: 'الخميس', bids: 48 },
    { day: 'الجمعة', bids: 42 },
  ],
  
  categoryPerformance: [
    { name: 'إلكترونيات', value: 35 },
    { name: 'سيارات', value: 28 },
    { name: 'مجوهرات', value: 22 },
    { name: 'فنون', value: 10 },
    { name: 'أخرى', value: 5 },
  ],
  
  userGrowth: [
    { month: 'أغسطس', users: 280, activeUsers: 210 },
    { month: 'سبتمبر', users: 310, activeUsers: 245 },
    { month: 'أكتوبر', users: 350, activeUsers: 285 },
    { month: 'نوفمبر', users: 420, activeUsers: 340 },
    { month: 'ديسمبر', users: 480, activeUsers: 390 },
    { month: 'يناير', users: 520, activeUsers: 435 },
  ],
};