const { LOCAL_CATEGORIES } = require('./utils/constants');

App({
  onLaunch() {
    wx.cloud.init({
      env: 'cloudbase-d4gmdqzj272a29c07',
    });

    this.globalData.categories = LOCAL_CATEGORIES;
  },

  async initDatabase() {
    try {
      wx.showLoading({ title: '缤雪正在准备美食...' });
      const res = await wx.cloud.callFunction({ name: 'initDatabase' });
      wx.hideLoading();
      if (res.result && res.result.success) {
        wx.setStorageSync('db_initialized', true);
        wx.showToast({ title: '准备好了!', icon: 'success', duration: 1500 });
        return true;
      }
      return false;
    } catch (err) {
      wx.hideLoading();
      wx.showToast({ title: '初始化失败，请检查网络', icon: 'none' });
      return false;
    }
  },

  globalData: {
    categories: [],
    lastCategoryFilter: [],
    drawResult: null,
  }
});
