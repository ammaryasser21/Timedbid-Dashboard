// TODO: Replace with real API calls to backend
// const auctions = await fetch('/api/auctions').then(res => res.json());

export const auctionsData = [
  {
    id: 1,
    title: 'آيفون 15 برو ماكس 256 جيجا',
    description: 'جهاز جديد بالكرتون، لون تيتانيوم طبيعي',
    category: 'electronics',
    status: 'active',
    startPrice: 3500,
    currentPrice: 4200,
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), 
    gregorianStartDate: '15/01/2025',
    hijriStartDate: '15/07/1446',
    images: [
      'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=300',
      'https://images.pexels.com/photos/4316236/pexels-photo-4316236.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    showCountdown: true,
    bidders: [
      { name: 'محمد أحمد', amount: 4200, isHighest: true },
      { name: 'سارة خالد', amount: 4000, isHighest: false },
      { name: 'علي محمود', amount: 3800, isHighest: false },
    ]
  },
  {
    id: 2,
    title: 'ساعة رولكس سابمارينر أصلية',
    description: 'ساعة رولكس سابمارينر بحالة ممتازة مع الضمان',
    category: 'jewelry',
    status: 'active',
    startPrice: 12000,
    currentPrice: 15500,
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    gregorianStartDate: '12/01/2025',
    hijriStartDate: '12/07/1446',
    images: [
      'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    showCountdown: true,
    bidders: [
      { name: 'خالد العتيبي', amount: 15500, isHighest: true },
      { name: 'فيصل القحطاني', amount: 14000, isHighest: false },
    ]
  },
  {
    id: 3,
    title: 'BMW X5 2023',
    description: 'سيارة BMW X5 موديل 2023، فل كامل، حالة ممتازة',
    category: 'cars',
    status: 'upcoming',
    startPrice: 180000,
    currentPrice: null,
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    gregorianStartDate: '20/01/2025',
    hijriStartDate: '20/07/1446',
    images: [
      'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    showCountdown: false,
    bidders: []
  },
  {
    id: 4,
    title: 'لابتوب MacBook Pro M3',
    description: 'لابتوب ماك بوك برو بمعالج M3، 16 جيجا رام، 512 جيجا تخزين',
    category: 'electronics',
    status: 'ended',
    startPrice: 6000,
    currentPrice: 7800,
    endDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    gregorianStartDate: '08/01/2025',
    hijriStartDate: '08/07/1446',
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300'
    ],
    showCountdown: false,
    bidders: [
      { name: 'نورا السالم', amount: 7800, isHighest: true },
      { name: 'عبدالله الزهراني', amount: 7200, isHighest: false },
    ]
  },
  {
    id: 5,
    title: 'طقم مجوهرات ذهبي',
    description: 'طقم مجوهرات ذهبي عيار 21، تصميم فريد ومميز',
    category: 'jewelry',
    status: 'active',
    startPrice: 5500,
    currentPrice: 6800,
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    gregorianStartDate: '13/01/2025',
    hijriStartDate: '13/07/1446',
    images: [
      'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=300'
    ],
    showCountdown: true,
    bidders: [
      { name: 'فاطمة الشمري', amount: 6800, isHighest: true },
      { name: 'ريم العنزي', amount: 6200, isHighest: false },
      { name: 'منال الحربي', amount: 5800, isHighest: false },
    ]
  }
];