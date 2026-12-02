# 人教版小学数学视频课索引

一个面向小学教师、家长和学生的静态课程导航页，按人教版小学数学 1—6 年级教材册次、单元和课时整理视频课程。

## 在线页面

GitHub Pages：<https://severus24.github.io/pep-primary-math-video-index/>

## 功能

- 覆盖 12 册教材、599 个课程包
- 按年级、上下册、单元和课时浏览
- 展示封面、课程类型、时长、文件大小和授课教师
- 当前册搜索、关键词高亮和课程类型筛选
- 单元展开、收起与全部展开
- 直接跳转到国家中小学智慧教育平台播放页
- 完整支持桌面、平板和移动端
- 四至六年级使用平台现有旧版课程，并显式标记“旧版”
- 为部分新版缺失内容提供第三方 B 站免费补充入口

## 数据说明

- 一至三年级：国家中小学智慧教育平台新版课程资源。
- 四至六年级：国家中小学智慧教育平台现有官方旧版课程。
- 页面中的 B 站补充链接均为第三方资源，是否持续可用以原平台为准。
- 课程视频本身不存储在本仓库中，本仓库仅保存索引和官方播放页链接。

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript
- Node.js 18+（仅用于本地服务、检查和构建，无运行时依赖）
- GitHub Pages

## 本地运行

```bash
npm install
npm run dev
```

打开 <http://127.0.0.1:4174/>。

## 检查与测试

```bash
npm run check
npm test
```

## 生产构建

```bash
npm run build
```

构建产物输出到 `dist/`，包含：

- `index.html`
- `styles.css`
- `app.js`
- `data.json`
- `assets/`
- `.nojekyll`

## 部署

本项目是纯静态前端，使用 GitHub Pages 的 `gh-pages` 分支发布：

1. `main` 分支保存源码。
2. `npm run build` 生成 `dist/`。
3. 将 `dist/` 内容发布到 `gh-pages` 分支根目录。
4. GitHub Pages 从 `gh-pages` 分支构建并启用 HTTPS。

## 项目结构

```text
.
├── index.html
├── styles.css
├── app.js
├── data.json
├── assets/
├── scripts/
│   ├── add_official_legacy_books.mjs
│   ├── build.mjs
│   ├── serve.mjs
│   └── test.mjs
├── package.json
└── README.md
```

## 更新旧版课程数据

```bash
node scripts/add_official_legacy_books.mjs
```

该脚本会从国家中小学智慧教育平台公开资源接口重新读取四至六年级旧版课程，并更新 `data.json`。

## 隐私与版权

- 仓库不包含 API Key、访问令牌、密码或私有证书。
- 外部课程、封面和视频版权归原作者及原平台所有。
- 本项目仅提供公开资源的检索与跳转。

