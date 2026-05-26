// 给预设分类加上本地 ID
const LOCAL_CATEGORIES = [
  { _id: 'local_cat_00', name: '中餐', emoji: '🥢', sort: 0 },
  { _id: 'local_cat_01', name: '日料', emoji: '🍣', sort: 1 },
  { _id: 'local_cat_02', name: '韩餐', emoji: '🇰🇷', sort: 2 },
  { _id: 'local_cat_03', name: '西餐', emoji: '🍝', sort: 3 },
  { _id: 'local_cat_04', name: '小吃', emoji: '🍢', sort: 4 },
  { _id: 'local_cat_05', name: '快餐简餐', emoji: '🍔', sort: 5 },
  { _id: 'local_cat_06', name: '火锅烧烤', emoji: '🍲', sort: 6 },
  { _id: 'local_cat_07', name: '甜品饮品', emoji: '🧋', sort: 7 },
];

// 预设菜品（含本地 categoryId）
const LOCAL_DISHES = [
  // 中餐
  { name: '宫保鸡丁', emoji: '🐔', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '麻婆豆腐', emoji: '🫘', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '红烧肉', emoji: '🥩', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '糖醋里脊', emoji: '🍖', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '鱼香肉丝', emoji: '🥢', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '回锅肉', emoji: '🥓', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '小炒肉', emoji: '🌶️', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '西红柿炒蛋', emoji: '🍅', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '酸辣土豆丝', emoji: '🥔', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '红烧排骨', emoji: '🦴', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '水煮鱼', emoji: '🐟', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '干煸豆角', emoji: '🫛', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '黄焖鸡', emoji: '🍗', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '地三鲜', emoji: '🍆', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '蛋炒饭', emoji: '🍚', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '木须肉', emoji: '🥒', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '糖醋排骨', emoji: '🍖', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '蒜蓉西兰花', emoji: '🥦', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '京酱肉丝', emoji: '🥩', categoryId: 'local_cat_00', categoryName: '中餐' },
  { name: '葱爆羊肉', emoji: '🐑', categoryId: 'local_cat_00', categoryName: '中餐' },
  // 日料
  { name: '寿司拼盘', emoji: '🍣', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '豚骨拉面', emoji: '🍜', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '天妇罗定食', emoji: '🍤', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '照烧鸡腿饭', emoji: '🍗', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '咖喱猪排饭', emoji: '🍛', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '乌冬面', emoji: '🍜', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '鳗鱼饭', emoji: '🐟', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '章鱼小丸子', emoji: '🐙', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '日式肥牛饭', emoji: '🥩', categoryId: 'local_cat_01', categoryName: '日料' },
  { name: '三文鱼刺身', emoji: '🐠', categoryId: 'local_cat_01', categoryName: '日料' },
  // 韩餐
  { name: '石锅拌饭', emoji: '🍲', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '韩式炸鸡', emoji: '🍗', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '部队火锅', emoji: '🪖', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '泡菜豆腐汤', emoji: '🥘', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '韩式烤肉', emoji: '🥩', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '冷面', emoji: '🍜', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '辣炒年糕', emoji: '🌶️', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '大酱汤', emoji: '🥣', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '紫菜包饭', emoji: '🍙', categoryId: 'local_cat_02', categoryName: '韩餐' },
  { name: '韩式炸酱面', emoji: '🍝', categoryId: 'local_cat_02', categoryName: '韩餐' },
  // 西餐
  { name: '黑椒牛排', emoji: '🥩', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '番茄意面', emoji: '🍝', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '夏威夷披萨', emoji: '🍕', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '牛肉汉堡', emoji: '🍔', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '凯撒沙拉', emoji: '🥗', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '奶油蘑菇汤', emoji: '🍄', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '烤鸡翅', emoji: '🍗', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '芝士焗饭', emoji: '🧀', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '薯条', emoji: '🍟', categoryId: 'local_cat_03', categoryName: '西餐' },
  { name: '三明治', emoji: '🥪', categoryId: 'local_cat_03', categoryName: '西餐' },
  // 小吃
  { name: '麻辣烫', emoji: '🍢', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '煎饼果子', emoji: '🥞', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '烤冷面', emoji: '🍜', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '热干面', emoji: '🍜', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '肠粉', emoji: '🫔', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '小笼包', emoji: '🥟', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '生煎包', emoji: '🥟', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '凉皮', emoji: '🍝', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '肉夹馍', emoji: '🥙', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '螺蛳粉', emoji: '🐌', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '关东煮', emoji: '🍢', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '炸鸡排', emoji: '🍗', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '煎饺', emoji: '🥟', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '烤串', emoji: '🍖', categoryId: 'local_cat_04', categoryName: '小吃' },
  { name: '臭豆腐', emoji: '🫘', categoryId: 'local_cat_04', categoryName: '小吃' },
  // 快餐简餐
  { name: '麦当劳套餐', emoji: '🍔', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '肯德基套餐', emoji: '🍗', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '黄焖鸡米饭', emoji: '🍚', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '沙县小吃', emoji: '🥟', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '兰州拉面', emoji: '🍜', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '盖浇饭', emoji: '🍛', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '过桥米线', emoji: '🍜', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '炒河粉', emoji: '🍝', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '馄饨', emoji: '🥟', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  { name: '隆江猪脚饭', emoji: '🐷', categoryId: 'local_cat_05', categoryName: '快餐简餐' },
  // 火锅烧烤
  { name: '重庆火锅', emoji: '🍲', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '串串香', emoji: '🍢', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '麻辣香锅', emoji: '🌶️', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '干锅', emoji: '🍳', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '烤肉', emoji: '🥩', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '铁板烧', emoji: '🫓', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '酸菜鱼火锅', emoji: '🐟', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '清汤牛肉锅', emoji: '🥩', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '烤鱼', emoji: '🐠', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  { name: '潮汕牛肉火锅', emoji: '🐂', categoryId: 'local_cat_06', categoryName: '火锅烧烤' },
  // 甜品饮品
  { name: '珍珠奶茶', emoji: '🧋', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '杨枝甘露', emoji: '🥭', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '冰淇淋', emoji: '🍦', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '提拉米苏', emoji: '🍰', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '双皮奶', emoji: '🥛', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '水果捞', emoji: '🍓', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '芋圆', emoji: '🟣', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '烧仙草', emoji: '🪴', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '奶盖茶', emoji: '🍵', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
  { name: '鲜榨果汁', emoji: '🧃', categoryId: 'local_cat_07', categoryName: '甜品饮品' },
];

const FOOD_EMOJIS = [
  '🍚', '🍜', '🍝', '🍛', '🍲', '🍣', '🍤', '🍔', '🍕', '🥪',
  '🥗', '🥘', '🥙', '🥟', '🍱', '🥩', '🍗', '🍖', '🥓', '🐔',
  '🐟', '🐠', '🐷', '🐂', '🐑', '🧀', '🍄', '🍅', '🥦', '🥒',
  '🌶️', '🫑', '🥔', '🍆', '🥚', '🫘', '🥜', '🌽', '🥕', '🧅',
  '🍞', '🥐', '🥖', '🥨', '🥞', '🧇', '🍩', '🍪', '🎂', '🍰',
  '🧋', '🥤', '🧃', '🥛', '☕', '🍵', '🍺', '🥭', '🍓', '🍌',
  '🍎', '🍊', '🍑', '🍈', '🥝', '🍇', '🫐', '🍒', '🧊', '🍿',
  '🦴', '🐙', '🦐', '🦀', '🦪', '🐌',
];

const LOADING_TEXTS = [
  '缤雪正在帮你挑选...',
  '问问美食之神...',
  '掐指一算，今天适合吃...',
  '周旺别急，马上揭晓...',
  '翻找美食宝典中...',
  '周旺的口水要流出来了...',
  '缤雪在犹豫选哪个...',
  '召唤美食精灵中...',
];

const GREETINGS = {
  morning: ['早上好，周旺！今天想吃点啥？', '早安周旺，缤雪帮你选早餐~'],
  noon: ['午安周旺，午饭时间到！', '中午好，缤雪帮你挑午饭~'],
  afternoon: ['下午茶时间！周旺来一份？', '下午好呀，缤雪给你选个下午茶~'],
  evening: ['晚餐吃什么好呢周旺？', '晚上好！缤雪帮你决定今晚吃啥~'],
  night: ['夜深了周旺，来份夜宵吧！', '周旺饿了没？缤雪帮你选夜宵~'],
};

function getGreeting() {
  const hour = new Date().getHours();
  let pool;
  if (hour < 10) pool = GREETINGS.morning;
  else if (hour < 14) pool = GREETINGS.noon;
  else if (hour < 17) pool = GREETINGS.afternoon;
  else if (hour < 21) pool = GREETINGS.evening;
  else pool = GREETINGS.night;
  return pool[Math.floor(Math.random() * pool.length)];
}

// 本地随机抽取（云端不可用时兜底）
function localDraw(categoryIds) {
  let pool = LOCAL_DISHES;
  if (categoryIds && categoryIds.length > 0) {
    pool = LOCAL_DISHES.filter(d => categoryIds.includes(d.categoryId));
  }
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// 兼容旧的 PRESET_DATA 引用（initDatabase 云函数使用）
const PRESET_DATA = {
  categories: [
    { name: '中餐', emoji: '🥢', sort: 0 },
    { name: '日料', emoji: '🍣', sort: 1 },
    { name: '韩餐', emoji: '🇰🇷', sort: 2 },
    { name: '西餐', emoji: '🍝', sort: 3 },
    { name: '小吃', emoji: '🍢', sort: 4 },
    { name: '快餐简餐', emoji: '🍔', sort: 5 },
    { name: '火锅烧烤', emoji: '🍲', sort: 6 },
    { name: '甜品饮品', emoji: '🧋', sort: 7 },
  ],
  dishes: null, // 不再需要
};

module.exports = {
  LOCAL_CATEGORIES,
  LOCAL_DISHES,
  PRESET_DATA,
  FOOD_EMOJIS,
  LOADING_TEXTS,
  getGreeting,
  localDraw,
};
