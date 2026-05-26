Component({
  properties: {
    state: {
      type: String,
      value: 'idle', // idle | shaking | glowing | opening | revealed
    },
    dish: {
      type: Object,
      value: null,
    },
    size: {
      type: Number,
      value: 400,
    },
  },

  data: {},

  methods: {},

  observers: {
    'state'(newState) {
      if (newState === 'revealed') {
        setTimeout(() => {
          this.triggerEvent('complete');
        }, 600);
      }
    }
  }
});
