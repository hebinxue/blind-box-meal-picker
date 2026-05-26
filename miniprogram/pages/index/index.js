const { getGreeting, LOCAL_CATEGORIES } = require('../../utils/constants');
const app = getApp();

Page({
  data: {
    greeting: '',
    categoriesWithCount: [],
    selectedIds: [],
    selectAll: true,
    streak: 0,
    dbReady: wx.getStorageSync('db_initialized') || false,
  },

  onLoad() {
    this.setData({ greeting: getGreeting() });
    this.updateStreak();
    this.buildLocalCategories();
  },

  onShow() {
    // 不再自动请求云端，只在初始化成功后刷新
    if (this.data.dbReady) {
      this.loadCloudDishCounts();
    }
  },

  // 用本地数据构建分类列表（不碰云端）
  buildLocalCategories() {
    const categories = app.globalData.categories || LOCAL_CATEGORIES;
    const categoriesWithCount = categories.map(c => ({
      ...c,
      dishCount: 0,
      selected: true,
    }));
    this.setData({ categoriesWithCount });
  },

  // 异步加载云端菜品数量（不阻塞，失败了也没事）
  async loadCloudDishCounts() {
    try {
      const res = await wx.cloud.callFunction({
        name: 'manageDish',
        data: { action: 'list' }
      });

      if (res.result && res.result.success) {
        const dishes = res.result.data;
        const countMap = {};
        dishes.forEach(d => {
          countMap[d.categoryId] = (countMap[d.categoryId] || 0) + 1;
        });

        const categories = app.globalData.categories || LOCAL_CATEGORIES;
        const categoriesWithCount = categories.map(c => ({
          ...c,
          dishCount: countMap[c._id] || 0,
          selected: true,
        }));

        this.setData({ categoriesWithCount });
        app.globalData.categories = categories;
      }
    } catch (err) {
      // 云端不可用，继续使用本地数据
      console.log('云端菜品加载失败，使用本地数据');
    }
  },

  onFilterChange(e) {
    const { selectedIds, selectAll } = e.detail;
    this.setData({ selectedIds, selectAll });
    wx.setStorageSync('last_filter', { selectedIds, selectAll });
  },

  onOpenBox() {
    const { categoriesWithCount, selectedIds } = this.data;

    // "全部"选中时允许开盒（哪怕还没连上云端）
    const availableIds = selectedIds.length > 0 ? selectedIds : categoriesWithCount.map(c => c._id);

    if (availableIds.length === 0) {
      wx.showToast({ title: '还没有菜品哦~', icon: 'none' });
      return;
    }

    wx.vibrateShort({ type: 'medium' });
    wx.navigateTo({
      url: '/pages/draw/draw?categoryIds=' + availableIds.join(',')
    });
  },

  async onInitDb() {
    const success = await app.initDatabase();
    if (success) {
      this.setData({ dbReady: true });
      this.loadCloudDishCounts();
    }
  },

  updateStreak() {
    const today = new Date();
    const todayStr = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    const lastDate = wx.getStorageSync('last_draw_date');
    let streak = wx.getStorageSync('draw_streak') || 0;

    if (lastDate && lastDate !== todayStr) {
      const last = new Date(lastDate);
      const diff = Math.floor((today - last) / (1000 * 60 * 60 * 24));
      streak = (diff === 1) ? streak + 1 : 0;
    }

    this.setData({ streak });
  },
});
