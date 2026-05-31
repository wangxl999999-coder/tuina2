var promotions = [
  {
    id: 1,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20tuina%20massage%20spa%20discount%20promotion%20banner%2C%20green%20and%20gold%20theme%2C%20elegant%20design%20with%20bamboo%20elements&image_size=landscape_16_9',
    title: '新店开业全场6折',
    description: '新店开业盛典，全场推拿项目6折优惠，更有满100减30代金券等你领取！',
    storeId: 1,
    vouchers: [
      { id: 1, name: '满100减30', amount: 30, threshold: 100, expireDate: '2026-07-31' },
      { id: 2, name: '满200减60', amount: 60, threshold: 200, expireDate: '2026-07-31' }
    ]
  },
  {
    id: 2,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20massage%20wellness%20membership%20card%20banner%2C%20warm%20tones%2C%20zen%20style&image_size=landscape_16_9',
    title: '充值会员享8折',
    description: '充值500元成为会员，全场项目享受8折优惠，专属会员日更多惊喜！',
    storeId: 2,
    vouchers: [
      { id: 3, name: '会员专属8折券', amount: 0, threshold: 0, expireDate: '2026-12-31' }
    ]
  },
  {
    id: 3,
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20traditional%20cupping%20therapy%20and%20massage%20combo%20deal%20banner%2C%20red%20and%20gold&image_size=landscape_16_9',
    title: '肩颈套餐特价99元',
    description: '肩颈推拿+拔罐组合套餐，原价168元，限时特价99元，数量有限先到先得！',
    storeId: 3,
    vouchers: [
      { id: 4, name: '肩颈套餐优惠券', amount: 69, threshold: 168, expireDate: '2026-06-30' }
    ]
  }
]

var stores = [
  {
    id: 1,
    name: '康泰推拿·朝阳店',
    address: '北京市朝阳区建国路88号',
    phone: '010-88886666',
    distance: 1.2,
    rating: 4.9,
    commentCount: 328,
    openTime: '09:00-22:00',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20traditional%20massage%20spa%20store%20front%2C%20warm%20wooden%20interior%2C%20zen%20atmosphere&image_size=landscape_16_9',
    lat: 39.9087,
    lng: 116.4605,
    tags: ['肩颈调理', '腰椎保养', '全身推拿']
  },
  {
    id: 2,
    name: '养生堂推拿·海淀店',
    address: '北京市海淀区中关村大街66号',
    phone: '010-62228888',
    distance: 2.5,
    rating: 4.8,
    commentCount: 256,
    openTime: '09:00-21:30',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20wellness%20center%20interior%2C%20soft%20lighting%2C%20bamboo%20decor&image_size=landscape_16_9',
    lat: 39.9837,
    lng: 116.3167,
    tags: ['全身推拿', '足底按摩', '艾灸理疗']
  },
  {
    id: 3,
    name: '和合推拿·西城店',
    address: '北京市西城区西单北大街120号',
    phone: '010-66006666',
    distance: 3.8,
    rating: 4.7,
    commentCount: 189,
    openTime: '10:00-22:00',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Elegant%20Chinese%20massage%20therapy%20room%2C%20warm%20ambient%20light%2C%20traditional%20decor&image_size=landscape_16_9',
    lat: 39.9127,
    lng: 116.3727,
    tags: ['肩颈调理', '拔罐刮痧', '经络疏通']
  },
  {
    id: 4,
    name: '御指推拿·东城店',
    address: '北京市东城区东四十条22号',
    phone: '010-65006666',
    distance: 5.1,
    rating: 4.6,
    commentCount: 142,
    openTime: '09:30-21:30',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luxury%20Chinese%20spa%20massage%20suite%2C%20calm%20zen%20design%2C%20natural%20materials&image_size=landscape_16_9',
    lat: 39.9337,
    lng: 116.4247,
    tags: ['全身推拿', '头部理疗', '精油推拿']
  }
]

var symptoms = [
  { id: 1, name: '肩颈不适', icon: '🤷' },
  { id: 2, name: '腰背疼痛', icon: '🧍' },
  { id: 3, name: '全身疲劳', icon: '😮‍💨' },
  { id: 4, name: '腿部酸胀', icon: '🦵' },
  { id: 5, name: '头痛失眠', icon: '😣' },
  { id: 6, name: '关节僵硬', icon: '🦴' },
  { id: 7, name: '足底酸痛', icon: '🦶' },
  { id: 8, name: '脾胃调理', icon: '🤲' }
]

var therapists = [
  {
    id: 1,
    name: '王师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20middle%20aged%20male%20massage%20therapist%20portrait%2C%20professional%20white%20uniform%2C%20warm%20smile&image_size=square',
    title: '高级推拿师',
    experience: 12,
    serviceCount: 8620,
    rating: 4.9,
    introduction: '从事推拿行业12年，擅长肩颈调理、腰椎保养。毕业于北京中医药大学针灸推拿专业，持有高级推拿师职业资格证书。手法刚柔并济，深受客户好评。',
    storeId: 1,
    symptomIds: [1, 2, 3],
    services: [
      { id: 101, name: '肩颈调理推拿', duration: 60, price: 168, originalPrice: 198, isFree: true },
      { id: 102, name: '腰椎保养推拿', duration: 60, price: 188, originalPrice: 228, isFree: true },
      { id: 103, name: '全身推拿放松', duration: 90, price: 258, originalPrice: 298, isFree: false }
    ]
  },
  {
    id: 2,
    name: '李师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20young%20female%20massage%20therapist%20portrait%2C%20professional%20uniform%2C%20gentle%20smile&image_size=square',
    title: '资深推拿师',
    experience: 8,
    serviceCount: 5280,
    rating: 4.8,
    introduction: '从事推拿行业8年，擅长足底按摩、全身推拿。毕业于成都中医药大学，手法细腻温和，特别适合初次体验推拿的客户。',
    storeId: 1,
    symptomIds: [3, 4, 7],
    services: [
      { id: 201, name: '足底反射疗法', duration: 45, price: 128, originalPrice: 158, isFree: true },
      { id: 202, name: '全身精油推拿', duration: 90, price: 298, originalPrice: 358, isFree: false },
      { id: 203, name: '腿部舒缓推拿', duration: 45, price: 138, originalPrice: 168, isFree: true }
    ]
  },
  {
    id: 3,
    name: '张师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20experienced%20male%20massage%20master%20portrait%2C%20calm%20expression%2C%20professional&image_size=square',
    title: '首席推拿师',
    experience: 18,
    serviceCount: 12600,
    rating: 5.0,
    introduction: '从事推拿行业18年，擅长经络疏通、拔罐刮痧。国家级推拿大师，曾多次代表中国参加国际传统医学交流会。对各类慢性疼痛有独到的调理方案。',
    storeId: 1,
    symptomIds: [1, 2, 5, 6],
    services: [
      { id: 301, name: '经络疏通推拿', duration: 60, price: 228, originalPrice: 268, isFree: true },
      { id: 302, name: '拔罐刮痧套餐', duration: 60, price: 198, originalPrice: 238, isFree: true },
      { id: 303, name: '头痛调理推拿', duration: 45, price: 158, originalPrice: 188, isFree: false }
    ]
  },
  {
    id: 4,
    name: '赵师傅',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20middle%20aged%20female%20wellness%20therapist%20portrait%2C%20kind%20smile%2C%20professional&image_size=square',
    title: '高级推拿师',
    experience: 10,
    serviceCount: 7100,
    rating: 4.9,
    introduction: '从事推拿行业10年，擅长艾灸理疗、脾胃调理。师承名门，对人体穴位有精准把握，温和有效的调理方式深受女性客户喜爱。',
    storeId: 1,
    symptomIds: [3, 5, 8],
    services: [
      { id: 401, name: '艾灸温通推拿', duration: 60, price: 198, originalPrice: 238, isFree: true },
      { id: 402, name: '脾胃调理推拿', duration: 45, price: 158, originalPrice: 188, isFree: false },
      { id: 403, name: '全身暖宫调理', duration: 90, price: 328, originalPrice: 388, isFree: false }
    ]
  }
]

var reviews = [
  { id: 1, therapistId: 1, userName: '张**', avatar: '', rating: 5, content: '王师傅手法很专业，按完肩颈舒服多了，强烈推荐！', time: '2026-05-28', serviceName: '肩颈调理推拿' },
  { id: 2, therapistId: 1, userName: '李**', avatar: '', rating: 5, content: '已经是老客户了，每次腰椎不舒服就来找王师傅，效果很好。', time: '2026-05-25', serviceName: '腰椎保养推拿' },
  { id: 3, therapistId: 1, userName: '王**', avatar: '', rating: 4, content: '手法不错，环境也很好，就是周末人比较多需要排队。', time: '2026-05-20', serviceName: '全身推拿放松' },
  { id: 4, therapistId: 2, userName: '陈**', avatar: '', rating: 5, content: '李师傅的足底按摩太舒服了，做完感觉整个人都轻松了。', time: '2026-05-27', serviceName: '足底反射疗法' },
  { id: 5, therapistId: 2, userName: '刘**', avatar: '', rating: 5, content: '精油推拿很享受，李师傅手法温柔，适合女生。', time: '2026-05-22', serviceName: '全身精油推拿' },
  { id: 6, therapistId: 3, userName: '赵**', avatar: '', rating: 5, content: '张大师名不虚传，经络疏通后整个人焕然一新！', time: '2026-05-26', serviceName: '经络疏通推拿' },
  { id: 7, therapistId: 3, userName: '孙**', avatar: '', rating: 5, content: '拔罐刮痧效果很好，湿气排了不少。', time: '2026-05-18', serviceName: '拔罐刮痧套餐' },
  { id: 8, therapistId: 4, userName: '周**', avatar: '', rating: 5, content: '艾灸推拿很温暖舒服，脾胃调理后消化好多了。', time: '2026-05-29', serviceName: '艾灸温通推拿' },
  { id: 9, therapistId: 4, userName: '吴**', avatar: '', rating: 4, content: '赵师傅很细心，会根据身体状况调整手法。', time: '2026-05-23', serviceName: '脾胃调理推拿' }
]

var giftCards = [
  { id: 1, name: '肩颈调理礼卡', price: 168, originalPrice: 198, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Elegant%20Chinese%20gift%20card%20for%20neck%20shoulder%20massage%2C%20green%20gold%20design&image_size=square', description: '肩颈调理推拿一次，60分钟专业服务' },
  { id: 2, name: '全身放松礼卡', price: 258, originalPrice: 298, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Premium%20Chinese%20spa%20gift%20card%2C%20full%20body%20massage%2C%20luxury%20gold%20design&image_size=square', description: '全身推拿放松一次，90分钟深度舒缓' },
  { id: 3, name: '艾灸理疗礼卡', price: 198, originalPrice: 238, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20moxibustion%20therapy%20gift%20card%2C%20warm%20red%20gold%20design&image_size=square', description: '艾灸温通推拿一次，暖身养生' }
]

var eGiftCards = [
  { id: 10, name: '200元电子礼卡', amount: 200, price: 180, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Digital%20e-gift%20card%20200%20yuan%2C%20modern%20minimal%20green%20design&image_size=square' },
  { id: 11, name: '500元电子礼卡', amount: 500, price: 450, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Digital%20e-gift%20card%20500%20yuan%2C%20premium%20gold%20design&image_size=square' },
  { id: 12, name: '1000元电子礼卡', amount: 1000, price: 880, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Digital%20e-gift%20card%201000%20yuan%2C%20luxury%20black%20gold%20design&image_size=square' }
]

var wellnessProducts = [
  { id: 50, name: '养生艾草抱枕', price: 89, originalPrice: 129, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20mugwort%20herbal%20pillow%2C%20natural%20fabric%2C%20wellness%20product%20photo&image_size=square', description: '精选陈年艾草填充，助眠安神，缓解颈肩疲劳', sales: 1256 },
  { id: 51, name: '中药热敷理疗包', price: 59, originalPrice: 89, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20herbal%20hot%20compress%20therapy%20pack%2C%20natural%20cotton%20bag%2C%20product%20photo&image_size=square', description: '多种中草药配方，热敷缓解腰背酸痛', sales: 2380 },
  { id: 52, name: '足浴养生药包', price: 39, originalPrice: 59, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20herbal%20foot%20bath%20pack%2C%20natural%20ingredients%2C%20wellness%20product&image_size=square', description: '艾草红花当归配方，温经散寒，促进循环', sales: 3890 },
  { id: 53, name: '颈椎按摩滚轮', price: 128, originalPrice: 168, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Neck%20massage%20roller%20tool%2C%20wooden%20meridian%20massager%2C%20product%20photo&image_size=square', description: '仿人手推拿设计，随时缓解颈椎不适', sales: 890 },
  { id: 54, name: '牛角刮痧板套装', price: 68, originalPrice: 98, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ox%20horn%20gua%20sha%20board%20set%2C%20traditional%20Chinese%20tool%2C%20product%20photo&image_size=square', description: '天然水牛角材质，刮痧通络必备工具', sales: 1560 },
  { id: 55, name: '精油推拿套装', price: 198, originalPrice: 268, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Essential%20oil%20massage%20set%2C%20aromatherapy%20bottles%2C%20luxury%20wellness%20product&image_size=square', description: '含3款精油+推拿基础油，居家推拿好帮手', sales: 670 }
]

var myVouchers = [
  { id: 1, name: '满100减30', amount: 30, threshold: 100, expireDate: '2026-07-31', status: 'available', type: 'coupon' },
  { id: 2, name: '肩颈套餐优惠券', amount: 69, threshold: 168, expireDate: '2026-06-30', status: 'available', type: 'coupon' },
  { id: 3, name: '新用户首单9折', amount: 0, threshold: 0, expireDate: '2026-08-31', status: 'available', type: 'discount', discount: 0.9 }
]

var projectOrders = [
  { id: 'TN20260528001', storeName: '康泰推拿·朝阳店', serviceName: '肩颈调理推拿', therapistName: '王师傅', price: 168, time: '2026-05-28 14:00', status: 'completed', statusText: '已完成' },
  { id: 'TN20260520002', storeName: '康泰推拿·朝阳店', serviceName: '足底反射疗法', therapistName: '李师傅', price: 128, time: '2026-05-20 10:30', status: 'completed', statusText: '已完成' },
  { id: 'TN20260515003', storeName: '养生堂推拿·海淀店', serviceName: '全身推拿放松', therapistName: '周师傅', price: 258, time: '2026-05-15 16:00', status: 'completed', statusText: '已完成' }
]

var giftOrders = [
  { id: 'GF20260525001', productName: '养生艾草抱枕', price: 89, count: 2, time: '2026-05-25', status: 'shipped', statusText: '已发货' },
  { id: 'GF20260518002', productName: '中药热敷理疗包', price: 59, count: 1, time: '2026-05-18', status: 'completed', statusText: '已完成' }
]

module.exports = {
  promotions: promotions,
  stores: stores,
  symptoms: symptoms,
  therapists: therapists,
  reviews: reviews,
  giftCards: giftCards,
  eGiftCards: eGiftCards,
  wellnessProducts: wellnessProducts,
  myVouchers: myVouchers,
  projectOrders: projectOrders,
  giftOrders: giftOrders
}
