# Wiki 文档目录

站点 Wiki 按「项目 ID / 文章 ID」拆分存放在本目录中，避免全部堆在一个 `content.js` 文件里：

```text
wiki/
├── register.js                              # 将单篇文章注册到 window.SITE_CONTENT 对应项目
├── site-archive/                            # 个人档案站
│   ├── overview.js
│   ├── structure.js
│   ├── maintenance.js
│   └── deploy.js
├── diamond-continent-plus/                  # 钻石大陆加豪版
│   ├── translation-method.js
│   ├── superflatcore.js
│   └── workflow.js
└── choco-mocha/                             # Choco Mocha 通用文档
    └── multi-license.js
```

## 为什么使用 `.js` 而不是 `.json` / `.md`

站点是纯静态、无构建步骤的网页，支持直接双击打开 `index.html`（`file://` 协议）、本地预览服务器和 GitHub Pages。使用 `registerWikiPage()` 的 `.js` 脚本可以在所有环境下按顺序同步加载，不会受 `file://` 的 CORS 限制。

## 新增或修改文章

1. 在 `wiki/<projectId>/` 下新建或编辑 `<pageId>.js`：

```js
window.registerWikiPage("your-project-id", {
  id: "your-page-id",
  title: "文章标题",
  section: "01",
  description: "可选的文章摘要",
  body: ["第一段正文", "第二段正文"]
});
```

2. 若是新增文章，在根目录 `index.html` 中 `wiki/register.js` 之后、`app.js` 之前按期望的目录顺序添加对应的 `<script src="wiki/<projectId>/<pageId>.js" defer></script>`。
3. 运行 `node --test tests/*.test.cjs` 校验所有 Wiki 脚本是否完整加载且 ID 唯一。
