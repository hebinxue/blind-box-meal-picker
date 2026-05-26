const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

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
  dishes: [
    // 中餐
    { name: '宫保鸡丁', emoji: '🐔', category: '中餐' },
    { name: '麻婆豆腐', emoji: '🫘', category: '中餐' },
    { name: '红烧肉', emoji: '🥩', category: '中餐' },
    { name: '糖醋里脊', emoji: '🍖', category: '中餐' },
    { name: '鱼香肉丝', emoji: '🥢', category: '中餐' },
    { name: '回锅肉', emoji: '🥓', category: '中餐' },
    { name: '小炒肉', emoji: '🌶️', category: '中餐' },
    { name: '西红柿炒蛋', emoji: '🍅', category: '中餐' },
    { name: '酸辣土豆丝', emoji: '🥔', category: '中餐' },
    { name: '红烧排骨', emoji: '🦴', category: '中餐' },
    { name: '水煮鱼', emoji: '🐟', category: '中餐' },
    { name: '干煸豆角', emoji: '🫛', category: '中餐' },
    { name: '黄焖鸡', emoji: '🍗', category: '中餐' },
    { name: '地三鲜', emoji: '🍆', category: '中餐' },
    { name: '蛋炒饭', emoji: '🍚', category: '中餐' },
    { name: '木须肉', emoji: '🥒', category: '中餐' },
    { name: '糖醋排骨', emoji: '🍖', category: '中餐' },
    { name: '蒜蓉西兰花', emoji: '🥦', category: '中餐' },
    { name: '京酱肉丝', emoji: '🥩', category: '中餐' },
    { name: '葱爆羊肉', emoji: '🐑', category: '中餐' },
    // 日料
    { name: '寿司拼盘', emoji: '🍣', category: '日料' },
    { name: '豚骨拉面', emoji: '🍜', category: '日料' },
    { name: '天妇罗定食', emoji: '🍤', category: '日料' },
    { name: '照烧鸡腿饭', emoji: '🍗', category: '日料' },
    { name: '咖喱猪排饭', emoji: '🍛', category: '日料' },
    { name: '乌冬面', emoji: '🍜', category: '日料' },
    { name: '鳗鱼饭', emoji: '🐟', category: '日料' },
    { name: '章鱼小丸子', emoji: '🐙', category: '日料' },
    { name: '日式肥牛饭', emoji: '🥩', category: '日料' },
    { name: '三文鱼刺身', emoji: '🐠', category: '日料' },
    // 韩餐
    { name: '石锅拌饭', emoji: '🍲', category: '韩餐' },
    { name: '韩式炸鸡', emoji: '🍗', category: '韩餐' },
    { name: '部队火锅', emoji: '🪖', category: '韩餐' },
    { name: '泡菜豆腐汤', emoji: '🥘', category: '韩餐' },
    { name: '韩式烤肉', emoji: '🥩', category: '韩餐' },
    { name: '冷面', emoji: '🍜', category: '韩餐' },
    { name: '辣炒年糕', emoji: '🌶️', category: '韩餐' },
    { name: '大酱汤', emoji: '🥣', category: '韩餐' },
    { name: '紫菜包饭', emoji: '🍙', category: '韩餐' },
    { name: '韩式炸酱面', emoji: '🍝', category: '韩餐' },
    // 西餐
    { name: '黑椒牛排', emoji: '🥩', category: '西餐' },
    { name: '番茄意面', emoji: '🍝', category: '西餐' },
    { name: '夏威夷披萨', emoji: '🍕', category: '西餐' },
    { name: '牛肉汉堡', emoji: '🍔', category: '西餐' },
    { name: '凯撒沙拉', emoji: '🥗', category: '西餐' },
    { name: '奶油蘑菇汤', emoji: '🍄', category: '西餐' },
    { name: '烤鸡翅', emoji: '🍗', category: '西餐' },
    { name: '芝士焗饭', emoji: '🧀', category: '西餐' },
    { name: '薯条', emoji: '🍟', category: '西餐' },
    { name: '三明治', emoji: '🥪', category: '西餐' },
    // 小吃
    { name: '麻辣烫', emoji: '🍢', category: '小吃' },
    { name: '煎饼果子', emoji: '🥞', category: '小吃' },
    { name: '烤冷面', emoji: '🍜', category: '小吃' },
    { name: '热干面', emoji: '🍜', category: '小吃' },
    { name: '肠粉', emoji: '🫔', category: '小吃' },
    { name: '小笼包', emoji: '🥟', category: '小吃' },
    { name: '生煎包', emoji: '🥟', category: '小吃' },
    { name: '凉皮', emoji: '🍝', category: '小吃' },
    { name: '肉夹馍', emoji: '🥙', category: '小吃' },
    { name: '螺蛳粉', emoji: '🐌', category: '小吃' },
    { name: '关东煮', emoji: '🍢', category: '小吃' },
    { name: '炸鸡排', emoji: '🍗', category: '小吃' },
    { name: '煎饺', emoji: '🥟', category: '小吃' },
    { name: '烤串', emoji: '🍖', category: '小吃' },
    { name: '臭豆腐', emoji: '🫘', category: '小吃' },
    // 快餐简餐
    { name: '麦当劳套餐', emoji: '🍔', category: '快餐简餐' },
    { name: '肯德基套餐', emoji: '🍗', category: '快餐简餐' },
    { name: '黄焖鸡米饭', emoji: '🍚', category: '快餐简餐' },
    { name: '沙县小吃', emoji: '🥟', category: '快餐简餐' },
    { name: '兰州拉面', emoji: '🍜', category: '快餐简餐' },
    { name: '盖浇饭', emoji: '🍛', category: '快餐简餐' },
    { name: '过桥米线', emoji: '🍜', category: '快餐简餐' },
    { name: '炒河粉', emoji: '🍝', category: '快餐简餐' },
    { name: '馄饨', emoji: '🥟', category: '快餐简餐' },
    { name: '隆江猪脚饭', emoji: '🐷', category: '快餐简餐' },
    // 火锅烧烤
    { name: '重庆火锅', emoji: '🍲', category: '火锅烧烤' },
    { name: '串串香', emoji: '🍢', category: '火锅烧烤' },
    { name: '麻辣香锅', emoji: '🌶️', category: '火锅烧烤' },
    { name: '干锅', emoji: '🍳', category: '火锅烧烤' },
    { name: '烤肉', emoji: '🥩', category: '火锅烧烤' },
    { name: '铁板烧', emoji: '🫓', category: '火锅烧烤' },
    { name: '酸菜鱼火锅', emoji: '🐟', category: '火锅烧烤' },
    { name: '清汤牛肉锅', emoji: '🥩', category: '火锅烧烤' },
    { name: '烤鱼', emoji: '🐠', category: '火锅烧烤' },
    { name: '潮汕牛肉火锅', emoji: '🐂', category: '火锅烧烤' },
    // 甜品饮品
    { name: '珍珠奶茶', emoji: '🧋', category: '甜品饮品' },
    { name: '杨枝甘露', emoji: '🥭', category: '甜品饮品' },
    { name: '冰淇淋', emoji: '🍦', category: '甜品饮品' },
    { name: '提拉米苏', emoji: '🍰', category: '甜品饮品' },
    { name: '双皮奶', emoji: '🥛', category: '甜品饮品' },
    { name: '水果捞', emoji: '🍓', category: '甜品饮品' },
    { name: '芋圆', emoji: '🟣', category: '甜品饮品' },
    { name: '烧仙草', emoji: '🪴', category: '甜品饮品' },
    { name: '奶盖茶', emoji: '🍵', category: '甜品饮品' },
    { name: '鲜榨果汁', emoji: '🧃', category: '甜品饮品' },
  ]
};

exports.main = async () => {
  try {
    // 检查是否已有数据
    const catCount = await db.collection('categories').count();
    if (catCount.total > 0) {
      return { success: true, message: '数据库已初始化', categoriesCount: catCount.total };
    }

    // 插入分类
    const catRes = await Promise.all(
      PRESET_DATA.categories.map(cat => db.collection('categories').add({ data: cat }))
    );

    // 建立分类名 -> _id 映射
    const catMap = {};
    PRESET_DATA.categories.forEach((cat, i) => {
      catMap[cat.name] = catRes[i]._id;
    });

    // 插入菜品（分批，每批 20 个）
    const dishDocs = PRESET_DATA.dishes.map(dish => ({
      name: dish.name,
      emoji: dish.emoji,
      categoryId: catMap[dish.category],
      categoryName: dish.category,
      isActive: true,
      createTime: db.serverDate(),
      updateTime: db.serverDate(),
    }));

    const batchSize = 20;
    for (let i = 0; i < dishDocs.length; i += batchSize) {
      const batch = dishDocs.slice(i, i + batchSize);
      await Promise.all(batch.map(doc => db.collection('dishes').add({ data: doc })));
    }

    return {
      success: true,
      categoriesCount: catRes.length,
      dishesCount: dishDocs.length,
      message: '数据库初始化成功！',
    };
  } catch (err) {
    console.error('初始化失败:', err);
    return { success: false, error: err.message };
  }
};
