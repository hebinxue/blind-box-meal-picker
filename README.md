# 盲盒点餐 🎁 — 何缤雪 ❤️ 周旺的专属小程序

> **本项目 100% 由 Claude Code AI Agent 构建，零手写代码。**
> 
> 从需求分析、架构设计、代码编写、云函数部署到微信审核提交，全程由 AI Agent 驱动完成。共计 66 个文件、3200+ 行代码，涵盖 6 个页面、3 个组件、5 个云函数。

让周旺告别吃饭选择困难症的微信小程序。

## 功能

- **开盒**：选择菜系分类，一键随机抽取菜品
- **动画**：摇晃 → 发光 → 开盖 → 揭晓的完整盲盒体验
- **记录**：历史开盒记录，支持喜欢/不喜欢标记
- **管理**：自定义菜谱，增删改菜品

## 技术栈

- 微信小程序
- 微信云开发（云数据库 + 云函数）

## 使用前配置

1. **注册微信小程序**：在 [微信公众平台](https://mp.weixin.qq.com/) 注册小程序，获取 AppID
2. **开通云开发**：在小程序后台开通云开发，获取环境 ID
3. **配置项目**：
   - 将 `project.config.json` 中的 `appid` 改为你的 AppID
   - 将 `miniprogram/app.js` 中的 `env: 'your-cloud-env-id'` 改为你的云环境 ID
4. **创建云数据库集合**：在云开发控制台创建以下集合：
   - `categories`
   - `dishes`
   - `draw_history`
5. **上传云函数**：在微信开发者工具中，右键每个云函数文件夹 → 上传并部署
6. **准备 Tab 图标**：在 `miniprogram/images/icons/` 下放置以下图标文件（40x40 像素 PNG）：
   - `tab-home.png` / `tab-home-active.png` — 开盒图标
   - `tab-history.png` / `tab-history-active.png` — 记录图标
   - `tab-manage.png` / `tab-manage-active.png` — 菜谱图标

## 首次运行

启动小程序后会自动调用 `initDatabase` 云函数，种入 8 大菜系约 100 道预设菜品。

## 项目结构

```
miniprogram/         # 小程序前端
├── pages/           # 页面
│   ├── index/       # 首页 — 开盒
│   ├── draw/        # 开盒动画
│   ├── result/      # 结果页
│   ├── history/     # 历史记录
│   ├── manage/      # 菜品管理
│   └── dish-form/   # 菜品表单
├── components/      # 组件
│   ├── blind-box/   # 盲盒
│   ├── category-filter/  # 分类筛选
│   └── feedback-bar/     # 喜欢/不喜欢
└── utils/           # 工具函数

cloudfunctions/      # 云函数
├── initDatabase/    # 数据库初始化
├── drawDish/        # 随机抽取
├── manageDish/      # 菜品 CRUD
├── getHistory/      # 历史查询
└── updateFeedback/  # 反馈更新
```
