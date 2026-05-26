const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { recordId, feedback } = event;

  if (!recordId) return { success: false, error: '缺少记录ID' };
  if (!['like', 'dislike', 'none'].includes(feedback)) {
    return { success: false, error: '无效的反馈类型' };
  }

  try {
    await db.collection('draw_history').doc(recordId).update({
      data: { feedback }
    });
    return { success: true };
  } catch (err) {
    console.error('更新反馈失败:', err);
    return { success: false, error: err.message };
  }
};
