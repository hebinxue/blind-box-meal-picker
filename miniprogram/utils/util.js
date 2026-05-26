const formatRelativeTime = (dateStr) => {
  const now = Date.now();
  const date = new Date(dateStr).getTime();
  const diff = now - date;
  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;

  if (diff < minute) return '刚刚';
  if (diff < hour) return Math.floor(diff / minute) + '分钟前';
  if (diff < day) return Math.floor(diff / hour) + '小时前';
  if (diff < 2 * day) {
    const d = new Date(dateStr);
    return '昨天 ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  if (diff < 7 * day) return Math.floor(diff / day) + '天前';

  const d = new Date(dateStr);
  return (d.getMonth() + 1) + '月' + d.getDate() + '日';
};

const groupByDate = (array, dateKey) => {
  const groups = {};
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterday = today - 24 * 60 * 60 * 1000;

  array.forEach(item => {
    const itemDate = new Date(item[dateKey]);
    const itemDay = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate()).getTime();
    let label;
    if (itemDay === today) {
      label = '今天';
    } else if (itemDay === yesterday) {
      label = '昨天';
    } else {
      label = (itemDate.getMonth() + 1) + '月' + itemDate.getDate() + '日';
    }
    if (!groups[label]) groups[label] = [];
    groups[label].push(item);
  });
  return Object.entries(groups).map(([label, items]) => ({ label, items }));
};

const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const k = item[key];
    if (!result[k]) result[k] = [];
    result[k].push(item);
    return result;
  }, {});
};

const pad = (n) => n < 10 ? '0' + n : '' + n;

module.exports = {
  formatRelativeTime,
  groupByDate,
  groupBy,
};
