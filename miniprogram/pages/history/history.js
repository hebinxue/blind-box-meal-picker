const util = require('../../utils/util');

Page({
  data: {
    currentFilter: 'all',
    filters: [
      { label: '全部', value: 'all' },
      { label: '😍 喜欢', value: 'like' },
      { label: '😞 不喜欢', value: 'dislike' },
    ],
    dateGroups: [],
    total: 0,
    loading: true,
  },

  onShow() {
    this.loadHistory();
  },

  onPullDownRefresh() {
    this.loadHistory().then(() => wx.stopPullDownRefresh());
  },

  async loadHistory() {
    this.setData({ loading: true });
    const { currentFilter } = this.data;

    // 加载本地记录
    const localRecords = wx.getStorageSync('local_history') || [];
    const filteredLocal = currentFilter === 'all'
      ? localRecords
      : localRecords.filter(r => r.feedback === currentFilter);

    // 尝试加载云端记录
    let cloudRecords = [];
    try {
      const res = await wx.cloud.callFunction({
        name: 'getHistory',
        data: { feedback: currentFilter, pageSize: 50 }
      });
      if (res.result && res.result.success) {
        cloudRecords = res.result.data.list || [];
      }
    } catch (err) {
      // 云端不可用，只用本地
    }

    // 合并去重
    const cloudIds = new Set(cloudRecords.map(r => r.dishName + '_' + r.drawTime));
    const uniqueLocal = filteredLocal.filter(r => !cloudIds.has(r.dishName + '_' + r.drawTime));

    const allRecords = [...cloudRecords, ...uniqueLocal].map(r => ({
      ...r,
      drawTimeText: util.formatRelativeTime(r.drawTime),
    }));

    allRecords.sort((a, b) => new Date(b.drawTime) - new Date(a.drawTime));

    const dateGroups = util.groupByDate(allRecords, 'drawTime');
    const total = allRecords.length;

    this.setData({ dateGroups, total, loading: false });
  },

  onFilterTap(e) {
    const value = e.currentTarget.dataset.value;
    if (value === this.data.currentFilter) return;
    this.setData({ currentFilter: value });
    this.loadHistory();
  },

  async onFeedbackChange(e) {
    const { recordId, feedback } = e.detail;

    // 更新本地记录（如果是本地ID）
    if (recordId && recordId.startsWith('local_')) {
      const localRecords = wx.getStorageSync('local_history') || [];
      const idx = localRecords.findIndex(r => r._id === recordId);
      if (idx >= 0) {
        localRecords[idx].feedback = feedback;
        wx.setStorageSync('local_history', localRecords);
        this.loadHistory(); // 立即刷新
      }
      return;
    }

    // 云端记录，尝试更新云端
    try {
      await wx.cloud.callFunction({
        name: 'updateFeedback',
        data: { recordId, feedback }
      });
    } catch (err) {
      // 失败就算了
    }
  },

  onDeleteRecord(e) {
    const record = e.currentTarget.dataset.record;
    wx.showModal({
      title: '删除记录',
      content: '确定要删除「' + record.dishName + '」这条记录吗？',
      confirmColor: '#FF4D4F',
      success: (res) => {
        if (!res.confirm) return;
        this.deleteRecord(record);
      }
    });
  },

  deleteRecord(record) {
    const localRecords = wx.getStorageSync('local_history') || [];
    const filtered = localRecords.filter(r => r._id !== record._id);
    wx.setStorageSync('local_history', filtered);
    this.loadHistory();
    wx.showToast({ title: '已删除', icon: 'success' });
  },

  goOpenBox() {
    wx.switchTab({ url: '/pages/index/index' });
  },
});
