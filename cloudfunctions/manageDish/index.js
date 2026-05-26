const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const { action } = event;

  try {
    switch (action) {
      case 'list':
        return await listDishes(event);
      case 'add':
        return await addDish(event.data);
      case 'update':
        return await updateDish(event.id, event.data);
      case 'delete':
        return await deleteDish(event.id);
      default:
        return { success: false, error: '未知操作' };
    }
  } catch (err) {
    return { success: false, error: err.message };
  }
};

async function listDishes(event) {
  const { searchKeyword } = event;
  let query = db.collection('dishes').where({ isActive: true });

  if (searchKeyword) {
    query = db.collection('dishes').where({
      isActive: true,
      name: db.RegExp({ regexp: searchKeyword, options: 'i' })
    });
  }

  const res = await query.orderBy('categoryId', 'asc').orderBy('name', 'asc').limit(200).get();
  return { success: true, data: res.data };
}

async function addDish(data) {
  if (!data.name || !data.emoji || !data.categoryId) {
    return { success: false, error: '请填写完整信息' };
  }
  const res = await db.collection('dishes').add({
    data: {
      ...data,
      isActive: true,
      createTime: db.serverDate(),
      updateTime: db.serverDate(),
    }
  });
  return { success: true, data: { _id: res._id, ...data } };
}

async function updateDish(id, data) {
  if (!id) return { success: false, error: '缺少菜品ID' };
  await db.collection('dishes').doc(id).update({
    data: { ...data, updateTime: db.serverDate() }
  });
  return { success: true };
}

async function deleteDish(id) {
  if (!id) return { success: false, error: '缺少菜品ID' };
  await db.collection('dishes').doc(id).update({
    data: { isActive: false, updateTime: db.serverDate() }
  });
  return { success: true };
}
