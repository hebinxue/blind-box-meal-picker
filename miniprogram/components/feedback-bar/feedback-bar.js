Component({
  properties: {
    feedback: {
      type: String,
      value: 'none',
    },
    recordId: {
      type: String,
      value: '',
    },
  },

  methods: {
    onLike() {
      const newFeedback = this.data.feedback === 'like' ? 'none' : 'like';
      this.setData({ feedback: newFeedback });
      this.triggerEvent('change', { recordId: this.data.recordId, feedback: newFeedback });
      wx.vibrateShort({ type: 'light' });
    },

    onDislike() {
      const newFeedback = this.data.feedback === 'dislike' ? 'none' : 'dislike';
      this.setData({ feedback: newFeedback });
      this.triggerEvent('change', { recordId: this.data.recordId, feedback: newFeedback });
      wx.vibrateShort({ type: 'light' });
    },
  }
});
