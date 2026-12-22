# Oritong · 个人空间

哦里冻的个人网站：个人介绍、项目记录、项目 Wiki、常用资源与个人图库。原生 HTML / CSS / JavaScript，无需安装依赖或构建，可发布到 GitHub Pages。

## 本地预览

直接打开 `index.html` 即可浏览，也可以使用任意静态服务器。安装了 Node.js 时：

```sh
node scripts/serve.cjs
```

默认仅在本机的 4173 端口提供预览。端口被占用时使用 `node scripts/serve.cjs 4174`，或传入 `0` 自动选择空闲端口。终端会输出实际地址。预览服务器不是生产后端。

## 发布到 GitHub Pages

1. 将站点文件推送到 GitHub 仓库。
2. 打开 **Settings → Pages**。
3. 选择 **Deploy from a branch**、发布分支和 `/(root)` 目录。
4. 保存并等待部署，使用 Pages 显示的地址访问。

保留 `.nojekyll`。项目仓库与个人主页仓库都可使用；自定义域名在 Pages 设置中配置。所有内部导航使用 Hash，不依赖服务器 URL 重写。

## 文件职责

- `index.html`：语义化外壳、导航、搜索、页脚、外观设置。
- `content.js`：个人资料、项目元信息、资源和图库数据。
- `wiki/`：按「项目 ID / 文章 ID」拆分存放的 Wiki 文档脚本（含 `wiki/register.js` 注册器与 `wiki/README.md` 说明）。
- `site-core.js`：无 DOM 的路由、文档解析、项目集合和搜索索引。
- `app.js`：页面模板、交互、元信息、键盘与焦点管理。
- `styles.css`：语义化 Token、共用组件、响应式与打印样式。
- `entry-motion.js` 和 `entry-motion.css` 负责首次访问时的入场动画。
- `starfield.js` 管理星空、流星和鼠标光迹。背景和光迹可分别关闭。
- `docs/` 包含入场预览、审查、设计与验收记录。发布正式站点时无需依赖这个目录。
- `tests/`、`scripts/`：可选开发检查与本地预览；不影响静态发布。

## 修改内容

内容主要维护在 `content.js`，Wiki 文章按项目拆分存放在 `wiki/`：

- `profile`：姓名、身份、头像、介绍、外部主页、群号。不要添加尚未确认的个人信息。
- `home.featuredProjects`：首页精选项目 ID，目前只选钻石大陆加豪版。它是编辑选择，不是按日期推测的“最新项目”。
- `home.currentProjects`：正在维护或整理的项目 ID，手动维护。
- `resources`：名称、分类、介绍、网址；原有分类筛选仍可使用，筛选状态保存在地址中。
- `projects` / `participations`：个人项目与参与项目，统一进入列表、搜索与 Wiki 查询。
- `gallery.artworks`：沿用图片路径、标题、alt、画师、画师主页和可选日期/说明。可用 `coOwner`、`coOwnerUrl` 标注并链接另一位设主。

项目可包含 `description`（展示简介）、`summary`、`kind`、`status`、`tags`、`role`、`outcome`、`year`、`links: [{ label, url }]`。

只有真实提供的外部链接才会生成按钮；没有 GitHub 仓库或下载地址时，不显示占位链接。项目可以省略 `pages` 或使用空数组，项目介绍仍正常显示。旧 `wikiTheme` 字段作为历史数据保留，新界面统一使用站点的文档阅读主题。

### Wiki 内容

每篇 Wiki 文档单独存放在 `wiki/<projectId>/<pageId>.js` 中，通过 `wiki/register.js` 提供的 `window.registerWikiPage(projectId, page)` 注册到对应项目，并在 `index.html` 中按期望顺序引入。详见 [wiki/README.md](wiki/README.md)。

保留兼容格式：

```js
window.registerWikiPage("your-project-id", {
  id: "your-page-id",
  title: "文章标题",
  section: "01",
  description: "可选的文章摘要",
  body: ["第一段正文", "第二段正文"]
});
```

- `id` 必须在项目内唯一并保持稳定。第一篇文章是项目默认文档，不强制要求 `overview`。
- `headings: [{ before: 0, id: "intro", title: "开始之前" }]` 可在原有段落前插入二级标题；超过一个标题时自动生成页内目录。
- `callouts: [1]` 将指定索引的段落显示为注意提示。
- `snippets: [{ after: 2, language: "JavaScript", caption: "代码说明", text: "代码文本" }]` 在指定段落后插入可复制代码。
- 可选 `status`、`version`、`updatedAt`：只填写真实状态、版本和日期，不自动补齐。
- 复杂文档可改用 `blocks`，支持 `paragraph`、`heading`、`subheading`、`callout`、`code`、`list`、`table`。列表使用 `items` 和可选 `ordered`；表格使用 `headers`、`rows` 和可选 `caption`。存在 `blocks` 时以它为展示来源。
- 这不是完整 Markdown 解析器。正文会转义 HTML；反引号可标记行内代码。

## 路由兼容

站点保留六个栏目。文档和具体条目均可通过独立链接打开。

- `#/projects/:projectId`：项目介绍。
- `#/wiki`：Wiki 总目录。
- `#/wiki/:projectId`：规范化到该项目第一篇文章。
- `#/wiki/:projectId/:pageId?section=:headingId`：可分享的文章内位置。
- `#/resources/resource-N`、`#/gallery/artwork-N`：搜索精确定位到条目。

旧钻石大陆 `/overview` 地址兼容跳转到 `/translation-method`。其他未知项目/文章显示明确的恢复页面，不再回退到无关内容。资源与图库的 N 对应数组顺序，重排内容后序号链接可能改变；已有 Wiki ID 不受影响。

## 外观与动画

每个标签页会话首次直接访问首页（无 Hash、`#/` 或 `#/home`）时，网站会自动播放约 5 秒的入场动画；直接打开项目、Wiki、关于、资源或图库等子页面时不触发入场动画，也不会消耗该标签页的首页播放机会。动画开始时就把播放记录写入 `sessionStorage`，同一标签页里刷新、切换栏目或返回首页都不会重播。

在档案界面可以暂停、继续，或按 Enter 提前进入扫描阶段。点击“跳过动画”或按 Esc 可立即打开页面。系统启用“减少动态效果”或浏览器不允许使用会话存储时，直接显示网站。

需要反复查看时打开 [独立预览](docs/entry-motion.html)。预览会停在档案界面等待操作，进入后可点击“重播动画”，不会消耗正式站点的首次播放机会。

`styles.css` 的 `:root` 统一定义颜色、字号、间距和圆角。全站使用冷白底色、深色文字和薄荷绿标记。首页插图配有制图网格和刻度，Wiki 正文保留纯白背景。英文标题使用本地 Space Grotesk 粗体，中文和等宽注记使用系统字体。

首页的方块、唱片和档案板分别对应整合包、谱面创作和个人档案。插图通过左右箭头切换，也可使用 Tab 和 Enter 操作。首页快捷访问的数量直接由 `content.js` 计算。插图和字体均为静态文件，部署时保留整个 `assets/` 目录即可。

页脚“外观设置”可以分别切换背景和鼠标光迹。首次打开时两项默认开启，浏览器会保存选择。关闭背景也会停用插图切换时的扫描动效。系统启用“减少动态效果”时两项都会关闭。触屏操作不产生鼠标光迹，切换到后台时暂停绘制。

## 图库与素材

只把经过授权、缩小尺寸并加可见署名水印的展示副本放入 `assets/gallery`，原稿存放在仓库之外。新增的立绘、双人插画和“我在看着你”已生成浅灰色斜向重复水印副本；不修改源文件，PNG 保留透明背景。需要重做这三张时，可用装有 Pillow 的 Python 运行 `python scripts/watermark-new-artworks.py "原图所在目录"`。默认使用 Windows 微软雅黑粗体，可通过 `--font` 指定支持中文的字体。

图库不提供原图链接或下载按钮。图片区域禁止拖拽与右键，画师链接仍支持正常操作。网页上的使用提示不是文件本身的水印；静态网站不能完全阻止截图或保存公开资源。不要将作品用于 AI 训练。

## 验证

无需额外依赖的源码回归：

```sh
node --test tests/*.test.cjs
```

可选浏览器检查：`node tests/browser-smoke.cjs`。需要可用的 Playwright 和浏览器；可用环境变量 `PLAYWRIGHT_MODULE` 指向现有 Playwright 模块、`BROWSER_EXECUTABLE` 指向现有浏览器，不是站点运行依赖。脚本启动随机本地端口，结束后自动关闭；阻断图片与外部请求，不生成截图，不处理素材。检查结果写入 `docs/browser-checks.json`。

检查覆盖首次入场与会话内刷新、深层链接定位、路由、页面标题、响应式布局、重复 ID、插图切换、搜索、菜单、复制、筛选和减少动态效果。另需在实际页面检查字体、图像和辅助技术表现。
