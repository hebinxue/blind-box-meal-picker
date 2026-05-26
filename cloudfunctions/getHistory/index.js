const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event) => {
  const { feedback = 'all', pageSize = 20, lastDrawTime } = event;
  const wxContext = cloud.getWXContext();
  const openid = wxContext.OPENID;

  try {
    let query = db.collection('draw_history').where({ _openid: openid });

    // 筛选反馈
    if (feedback === 'like') {
      query = query.where({ feedback: 'like' });
    } else if (feedback === 'dislike') {
      query = query.where({ feedback: 'dislike' });
    }

    // 游标分页
    if (lastDrawTime) {
      query = query.where({ drawTime: _.lt(new Date(lastDrawTime)) });
    }

    const res = await query
      .orderBy('drawTime', 'desc')
      .limit(pageSize + 1)
      .get();

    const hasMore = res.data.length > pageSize;
    if (hasMore) res.data.pop();

    const totalRes = await db.collection('draw_history').where({ _openid: openid }).count();

    return {
      success: true,
      data: {
        list: res.data,
        hasMore,
        total: totalRes.total,
      }
    };
  } catch (err) {
    console.error('查询历史失败:', err);
    return { success: false, error: err.message };
  }
};
