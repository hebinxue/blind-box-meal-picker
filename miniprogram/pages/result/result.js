const { LOCAL_DISHES } = require('../../utils/constants');
const app = getApp();

function getDrawPool() {
  const userDishes = wx.getStorageSync('user_dishes') || [];
  return [...LOCAL_DISHES, ...userDishes];
}

function localDraw(categoryIds) {
  let pool = getDrawPool();
  if (categoryIds && categoryIds.length > 0) {
    pool = pool.filter(d => categoryIds.includes(d.categoryId));
  }
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

Page({
  data: {
    dish: null,
    recordId: '',
    categoryIds: [],
    confetti: [],
  },

  onLoad() {
    const result = app.globalData.drawResult;
    if (!result || !result.dish) {
      wx.showToast({ title: '没有数据', icon: 'none' });
      setTimeout(() => wx.navigateBack(), 800);
      return;
    }

    this.setData({
      dish: result.dish,
      recordId: result.recordId,
      categoryIds: result.categoryIds,
    });

    this.generateConfetti();
  },

  generateConfetti() {
    const colors = ['#FF6B6B', '#FFB347', '#FF8E8E', '#FFD700', '#FF69B4', '#FFA07A'];
    const confetti = [];
    for (let i = 0; i < 30; i++) {
      confetti.push({
        x: Math.random() * 100,
        delay: Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 6 + Math.random() * 10,
      });
    }
    this.setData({ confetti });
  },

  onAccept() {
    wx.vibrateShort({ type: 'medium' });
    wx.showToast({ title: '已记录! 周旺开吃~', icon: 'success', duration: 1500 });
    app.globalData.drawResult = null;
    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' });
    }, 1000);
  },

  async onRedraw() {
    wx.vibrateShort({ type: 'light' });

    const dish = localDraw(this.data.categoryIds);
    if (!dish) {
      wx.showToast({ title: '该分类下暂无菜品哦~', icon: 'none' });
      return;
    }

    // 存本地历史
    const records = wx.getStorageSync('local_history') || [];
    records.unshift({
      _id: 'local_' + Date.now(),
      dishId: dish.categoryId + '_' + dish.name,
      dishName: dish.name,
      dishEmoji: dish.emoji,
      categoryName: dish.categoryName,
      feedback: 'none',
      drawTime: new Date().toISOString(),
    });
    wx.setStorageSync('local_history', records);

    this.setData({ dish });
    this.generateConfetti();

    // 同步到云端（不阻塞，不影响结果）
    wx.cloud.callFunction({
      name: 'drawDish',
      data: { categoryIds: this.data.categoryIds }
    }).then(res => {
      if (res.result && res.result.success) {
        this.setData({ recordId: res.result.data.recordId });
      }
    }).catch(() => {});
  },

  onBack() {
    app.globalData.drawResult = null;
    wx.switchTab({ url: '/pages/index/index' });
  },
});
