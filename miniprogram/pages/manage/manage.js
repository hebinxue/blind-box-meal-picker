const util = require('../../utils/util');
const app = getApp();

Page({
  data: {
    searchKeyword: '',
    categoryGroups: [],
    allDishes: [],
    loading: true,
  },

  onShow() {
    this.loadDishes();
  },

  async loadDishes() {
    this.setData({ loading: true });
    try {
      const res = await wx.cloud.callFunction({
        name: 'manageDish',
        data: { action: 'list', searchKeyword: this.data.searchKeyword }
      });
      if (res.result.success) {
        const dishes = res.result.data;
        const grouped = util.groupBy(dishes, 'categoryName');
        const categories = app.globalData.categories || [];

        // 获取 emoji
        const catEmojis = {};
        categories.forEach(c => { catEmojis[c.name] = c.emoji; });

        const categoryGroups = Object.entries(grouped).map(([name, dishes]) => ({
          categoryName: name,
          emoji: catEmojis[name] || '🍽️',
          dishes,
          collapsed: false,
        }));
        this.setData({ categoryGroups, allDishes: dishes, loading: false });
      }
    } catch (err) {
      console.error('加载菜品失败:', err);
      this.setData({ loading: false });
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
  },

  onSearchInput(e) {
    this.setData({ searchKeyword: e.detail.value });
  },

  onConfirmSearch() {
    this.loadDishes();
  },

  onSectionToggle(e) {
    const name = e.currentTarget.dataset.name;
    const groups = this.data.categoryGroups.map(g => {
      if (g.categoryName === name) g.collapsed = !g.collapsed;
      return g;
    });
    this.setData({ categoryGroups: groups });
  },

  onAddTap() {
    wx.navigateTo({ url: '/pages/dish-form/dish-form?mode=add' });
  },

  onEditTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/dish-form/dish-form?mode=edit&id=' + id });
  },

  onDeleteTap(e) {
    const { id, name } = e.currentTarget.dataset;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除「' + name + '」吗？',
      confirmColor: '#FF4D4F',
      success: async (res) => {
        if (!res.confirm) return;
        try {
          await wx.cloud.callFunction({
            name: 'manageDish',
            data: { action: 'delete', id }
          });
          // 同步删除本地
          const userDishes = wx.getStorageSync('user_dishes') || [];
          wx.setStorageSync('user_dishes', userDishes.filter(d => d._id !== id));
          wx.showToast({ title: '已删除', icon: 'success' });
          this.loadDishes();
        } catch (err) {
          wx.showToast({ title: '删除失败', icon: 'none' });
        }
      }
    });
  },

  onDishLongPress(e) {
    const dish = e.currentTarget.dataset.dish;
    wx.showActionSheet({
      itemList: ['编辑', '删除'],
      itemColor: '#333',
      success: (res) => {
        if (res.tapIndex === 0) {
          wx.navigateTo({ url: '/pages/dish-form/dish-form?mode=edit&id=' + dish._id });
        } else if (res.tapIndex === 1) {
          this.onDeleteTap({ currentTarget: { dataset: { id: dish._id, name: dish.name } } });
        }
      }
    });
  },
});
