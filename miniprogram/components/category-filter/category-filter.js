Component({
  properties: {
    categories: {
      type: Array,
      value: [],
    },
  },

  data: {
    selectAll: true,
    selectedIds: [],
  },

  lifetimes: {
    attached() {
      this.updateSelection();
    }
  },

  observers: {
    'categories'() {
      this.updateSelection();
    }
  },

  methods: {
    updateSelection() {
      const categories = this.data.categories || [];
      const allSelected = categories.every(c => c.selected);
      this.setData({
        selectAll: allSelected,
        selectedIds: categories.filter(c => c.selected).map(c => c._id),
      });
    },

    onSelectAll() {
      const categories = this.data.categories.map(c => ({ ...c, selected: true }));
      this.setData({ selectAll: true, categories });
      this.emitChange();
    },

    onToggle(e) {
      const id = e.currentTarget.dataset.id;
      const categories = this.data.categories.map(c => {
        if (c._id === id) c.selected = !c.selected;
        return c;
      });
      const selectedCount = categories.filter(c => c.selected).length;
      const selectAll = selectedCount === categories.length;
      this.setData({ categories, selectAll });
      this.emitChange();
    },

    emitChange() {
      const selectedIds = this.data.categories.filter(c => c.selected).map(c => c._id);
      const selectAll = this.data.selectAll;
      this.triggerEvent('change', { selectedIds, selectAll });
    },
  }
});
