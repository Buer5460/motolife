
# MotoLife - 二手摩托与生活服务平台 (Demo)

这是一个仿闲鱼与本地生活平台的单页面应用 (SPA)，专为摩托车爱好者和海外/本地生活服务设计。

## 🌟 核心功能
- **极客风格 UI**: 深蓝色科技感配色，适配 PC 与移动端。
- **用户体系**: 支持模拟登录、注册、个人资料展示及余额/积分管理。
- **交易市场**: 模拟闲鱼功能，支持商品浏览、关键词搜索、分类筛选、浏览量统计。
- **消息中心 (NEW)**: 安全的站内私信系统。
  - 从商品详情页点击“我想要”直接发起咨询。
  - 从论坛帖子点击用户头像旁的消息图标发起私信。
  - 独立的收件箱视图，支持按会话管理聊天。
  - 模拟实时通讯：系统每 3 秒自动轮询 LocalStorage 同步最新消息。
- **商品发布**: 完善的发布流程，支持图片上传预览、定价、详细描述及联系方式。
- **社区交流**: 模块化论坛（签证、导游、租车等），支持发帖回帖及“申请新板块”审核流。
- **后台管理**: 管理员专区，可查看全站统计、删除违规商品、审批用户提交的论坛板块。

## 🚀 部署步骤 (GitHub 部署指南)

本项目采用纯前端架构，无需服务器即可直接部署至 GitHub Pages。

### 第一步：准备代码
1. 确保您的项目根目录下包含：`index.html`, `App.tsx`, `types.ts`, `services/`, `views/`, `metadata.json` 等。
2. 确保 `index.html` 中的 `importmap` 指向正确的 ESM 地址（已配置好）。

### 第二步：创建 GitHub 仓库
1. 登录 [GitHub](https://github.com/)。
2. 点击 `New repository`。
3. 仓库名填 `motolife`，设为 `Public`。

### 第三步：上传并上线 (小白极简法)
1. 在仓库页面点击 `uploading an existing file`。
2. 将本地所有文件和文件夹拖入浏览器。
3. 点击 `Commit changes`。
4. 进入仓库的 `Settings` -> `Pages`。
5. 在 `Build and deployment` 下选择 `main` 分支和 `/(root)` 目录，点击 `Save`。
6. 等待 1-2 分钟，访问 `https://<您的用户名>.github.io/motolife/`。

### 第四步：进阶自动化 (推荐)
如果您熟悉 Git，可以使用以下命令加速更新：
```bash
git init
git add .
git commit -m "feat: add messaging system"
git remote add origin https://github.com/<您的用户名>/motolife.git
git push -u origin main
```

## 🛠️ 技术选型
- **前端框架**: React 18+ (ESM 动态加载)
- **样式方案**: Tailwind CSS
- **即时通讯模拟**: LocalStorage Polling (3s 间隔)
- **持久化**: 浏览器本地存储
- **图标**: FontAwesome 6

## 💡 使用说明
- **测试账号**: 用户名输入 `admin` 拥有管理员权限。
- **实时性说明**: 在两个不同的浏览器窗口（或隐私模式）登录两个不同的账号，消息可以在窗口间几乎同步显示（3秒内延迟）。
