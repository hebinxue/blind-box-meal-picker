const { FOOD_EMOJIS, LOCAL_CATEGORIES } = require('../../utils/constants');
const app = getApp();

function saveUserDishLocally(dish) {
  const userDishes = wx.getStorageSync('user_dishes') || [];
  const idx = userDishes.findIndex(d => d.name === dish.name && d.categoryId === dish.categoryId);
  if (idx >= 0) {
    userDishes[idx] = dish;
  } else {
    userDishes.push(dish);
  }
  wx.setStorageSync('user_dishes', userDishes);
}

Page({
  data: {
    mode: 'add',
    dishId: '',
    name: '',
    emoji: '',
    categoryId: '',
    categoryNames: [],
    categoryEmojis: [],
    categoryIds: [],
    categoryIndex: 0,
    emojiList: FOOD_EMOJIS,
    saving: false,
  },

  onLoad(options) {
    const mode = options.mode || 'add';
    this.setData({ mode });

    const categories = app.globalData.categories || [];
    this.setData({
      categoryNames: categories.map(c => c.name),
      categoryEmojis: categories.map(c => c.emoji),
      categoryIds: categories.map(c => c._id),
    });

    if (mode === 'add') {
      wx.setNavigationBarTitle({ title: '添加菜品' });
    } else if (mode === 'edit' && options.id) {
      wx.setNavigationBarTitle({ title: '编辑菜品' });
      this.setData({ dishId: options.id });
      this.loadDish(options.id);
    }
  },

  async loadDish(id) {
    try {
      const res = await wx.cloud.callFunction({
        name: 'manageDish',
        data: { action: 'list' }
      });
      if (res.result.success) {
        const dish = res.result.data.find(d => d._id === id);
        if (dish) {
          const idx = this.data.categoryIds.indexOf(dish.categoryId);
          this.setData({
            name: dish.name,
            emoji: dish.emoji,
            categoryId: dish.categoryId,
            categoryIndex: idx >= 0 ? idx : 0,
          });
        }
      }
    } catch (err) {
      console.error('加载菜品失败:', err);
    }
  },

  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },

  onEmojiSelect(e) {
    this.setData({ emoji: e.currentTarget.dataset.emoji });
    wx.vibrateShort({ type: 'light' });
  },

  onCategoryChange(e) {
    const idx = Number(e.detail.value);
    this.setData({
      categoryIndex: idx,
      categoryId: this.data.categoryIds[idx],
    });
  },

  async onSave() {
    const { name, emoji, categoryId, categoryIndex, categoryNames } = this.data;
    if (!name.trim()) {
      wx.showToast({ title: '请输入菜品名称', icon: 'none' });
      return;
    }
    if (!emoji) {
      wx.showToast({ title: '请选择一个图标', icon: 'none' });
      return;
    }
    if (!categoryId) {
      wx.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }

    this.setData({ saving: true });

    try {
      const dishData = {
        name: name.trim(),
        emoji,
        categoryId,
        categoryName: categoryNames[categoryIndex],
      };

      if (this.data.mode === 'add') {
        const res = await wx.cloud.callFunction({
          name: 'manageDish',
          data: { action: 'add', data: dishData }
        });
        if (res.result && res.result.success) {
          dishData._id = res.result.data._id;
        }
        // 同步到本地
        saveUserDishLocally(dishData);
        wx.showToast({ title: '添加成功!', icon: 'success' });
      } else {
        await wx.cloud.callFunction({
          name: 'manageDish',
          data: { action: 'update', id: this.data.dishId, data: dishData }
        });
        dishData._id = this.data.dishId;
        // 同步到本地
        saveUserDishLocally(dishData);
        wx.showToast({ title: '已更新!', icon: 'success' });
      }

      setTimeout(() => wx.navigateBack(), 800);
    } catch (err) {
      console.error('保存失败:', err);
      wx.showToast({ title: '保存失败', icon: 'none' });
    } finally {
      this.setData({ saving: false });
    }
  },
});
