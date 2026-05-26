const { LOADING_TEXTS, LOCAL_DISHES } = require('../../utils/constants');
const app = getApp();

// 合并预设菜品 + 用户自建菜品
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
    boxState: 'idle',
    dish: null,
    recordId: '',
    categoryIds: [],
    stars: [],
    loadingText: '准备中...',
    showStageText: false,
    showDishName: false,
    showActions: false,
    animationDone: false,
  },

  onLoad(options) {
    const categoryIds = options.categoryIds ? options.categoryIds.split(',') : [];
    this.setData({ categoryIds });
    this.generateStars();
    this.startDraw();
  },

  generateStars() {
    const stars = [];
    for (let i = 0; i < 40; i++) {
      stars.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 1.5 + Math.random() * 2,
      });
    }
    this.setData({ stars });
  },

  async startDraw() {
    const dish = localDraw(this.data.categoryIds);
    if (!dish) {
      wx.showToast({ title: '该分类下暂无菜品哦~', icon: 'none' });
      setTimeout(() => wx.navigateBack(), 800);
      return;
    }

    // 总是先存本地历史（保证记录不丢）
    this.saveLocalHistory(dish);

    // 后台同步到云端（不阻塞）
    this.syncToCloud(dish);

    this.runAnimationSequence(dish);
  },

  syncToCloud(dish) {
    wx.cloud.callFunction({
      name: 'drawDish',
      data: { categoryIds: this.data.categoryIds }
    }).then(res => {
      if (res.result && res.result.success) {
        this.setData({ recordId: res.result.data.recordId });
      }
    }).catch(() => {});
  },

  saveLocalHistory(dish) {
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
  },

  async runAnimationSequence(dish) {
    this.setData({ showStageText: true, boxState: 'shaking', dish });
    this.cycleLoadingText();

    await this.sleep(800);
    this.setData({ boxState: 'glowing' });

    await this.sleep(700);
    this.setData({ boxState: 'opening' });

    this.updateStreak();

    await this.sleep(300);
    this.setData({ boxState: 'revealed' });
  },

  cycleLoadingText() {
    let idx = 0;
    this.loadingTimer = setInterval(() => {
      idx = (idx + 1) % LOADING_TEXTS.length;
      this.setData({ loadingText: LOADING_TEXTS[idx] });
    }, 1200);
  },

  onRevealComplete() {
    this.setData({ showDishName: true });
    setTimeout(() => {
      this.setData({ showActions: true, animationDone: true, showStageText: false });
      if (this.loadingTimer) clearInterval(this.loadingTimer);
      wx.vibrateShort({ type: 'heavy' });
    }, 400);
  },

  onViewResult() {
    if (!this.data.animationDone) return;
    app.globalData.drawResult = {
      dish: this.data.dish,
      recordId: this.data.recordId,
      categoryIds: this.data.categoryIds,
    };
    wx.navigateTo({ url: '/pages/result/result' });
  },

  updateStreak() {
    const today = new Date();
    const todayStr = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    const lastDate = wx.getStorageSync('last_draw_date');
    let streak = wx.getStorageSync('draw_streak') || 0;

    if (lastDate !== todayStr) {
      if (lastDate) {
        const last = new Date(lastDate);
        const diff = Math.floor((new Date() - last) / (1000 * 60 * 60 * 24));
        streak = (diff === 1) ? streak + 1 : 1;
      } else {
        streak = 1;
      }
      wx.setStorageSync('last_draw_date', todayStr);
      wx.setStorageSync('draw_streak', streak);
    }
  },

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  onUnload() {
    if (this.loadingTimer) clearInterval(this.loadingTimer);
  },
});
