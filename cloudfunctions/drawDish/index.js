const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event) => {
  const { categoryIds } = event;

  try {
    // 查询符合条件的菜品
    let query;
    if (!categoryIds || categoryIds.length === 0) {
      query = db.collection('dishes').where({ isActive: true });
    } else {
      query = db.collection('dishes').where({
        isActive: true,
        categoryId: _.in(categoryIds),
      });
    }

    const countRes = await query.count();
    const total = countRes.total;

    if (total === 0) {
      return { success: false, message: '该分类下暂无菜品，先去添加一些吧~' };
    }

    // 随机选一个
    const randomSkip = Math.floor(Math.random() * total);
    const dishRes = await query.skip(randomSkip).limit(1).get();
    const dish = dishRes.data[0];

    // 写入抽奖历史
    const historyRes = await db.collection('draw_history').add({
      data: {
        dishId: dish._id,
        dishName: dish.name,
        dishEmoji: dish.emoji,
        categoryId: dish.categoryId,
        categoryName: dish.categoryName,
        feedback: 'none',
        drawTime: db.serverDate(),
        selectedCategoryIds: categoryIds || [],
      }
    });

    return {
      success: true,
      data: {
        dish: {
          _id: dish._id,
          name: dish.name,
          emoji: dish.emoji,
          categoryId: dish.categoryId,
          categoryName: dish.categoryName,
        },
        recordId: historyRes._id,
      }
    };
  } catch (err) {
    console.error('抽取失败:', err);
    return { success: false, error: err.message };
  }
};
