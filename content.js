window.SITE_CONTENT = {
  home: {
    featuredProjects: ["diamond-continent-plus"],
    currentProjects: ["diamond-continent-plus", "site-archive"]
  },
  profile: {
    name: "哦里冻",
    handle: "ORITONG",
    avatar: "assets/avatar.jpg",
    role: "Minecraft 整合包制作者 · Blophy 官方谱师",
    intro: "尝试将所有能做的做到最好，但最后总是做成一团糟……",
    introduction: [
      "初次（也许不是）见面，欢迎来玩！",
      "尝试将所有能做的做到最好，但最后总是做成一团糟……",
      "喜欢充满了童话和梦想的世界，也想为你留住那一瞬的惊奇。",
      "平时制作 Minecraft 整合包，也担任游戏《Blophy》的官方谱师。",
      "图库里收着我的形象约稿，欢迎来看看不同画师笔下的我。"
    ],
    links: [
      { name: "Bilibili", label: "B 站", description: "视频与动态", url: "https://space.bilibili.com/494691236", mark: "B" },
      { name: "MC百科", label: "MC百科作者页", description: "整合包与 Minecraft 创作", url: "https://www.mcmod.cn/author/36024.html", mark: "MC" },
      { name: "GitHub", label: "GitHub", description: "开源项目与代码", url: "https://github.com/oritong", mark: "GH" },
      { name: "CurseForge", label: "CurseForge", description: "Minecraft 项目", url: "https://www.curseforge.com/members/oritong/projects", mark: "CF" },
      { name: "Modrinth", label: "Modrinth", description: "模组与整合包", url: "https://modrinth.com/user/oritong", mark: "MR" },
      { name: "XyeBBS", label: "XyeBBS", description: "社区主页", url: "https://www.xyebbs.com/members/49528", mark: "XY" },
      { name: "X", label: "X", description: "动态与近况", url: "https://x.com/_oritong_", mark: "X" },
      { name: "Discord", label: "Discord", description: "加入个人服务器", url: "https://discord.gg/4tR6FMmGJU", mark: "DC" }
    ],
    groups: [
      { label: "QQ 群", name: "我的 QQ 群", number: "946391190", description: "来群里找我玩" },
      { label: "Blophy 官方交流群", name: "Blophy 官方交流群", number: "761741595", description: "交流游戏与谱面" }
    ]
  },
  resources: [
    { name: "Wudji的k6教程（不全）", category: "教程：", description: "", url: "https://wudji.gitbook.io/xplus-kubejs-tutorial-v2-zh_cn", mark: "W" },
    { name: "孤梦的k6教程", category: "教程：", description: "", url: "https://gumeng.gitbook.io/kubejs-jiao-cheng-1.20.1", mark: "孤" },
    { name: "芒果佬的k6脚本", category: "教程：", description: "", url: "https://github.com/Mango-Minecraft-Project/Mango-KubeJScripts", mark: "芒" },
    { name: "现代工业化k7示例", category: "教程：", description: "", url: "https://github.com/AztechMC/Modern-Industrialization/tree/1.21.x/docs", mark: "MI" },
    { name: "MBD2wiki", category: "教程：", description: "", url: "https://github.com/Low-Drag-MC/Multiblocked2/wiki/", mark: "M2" },
    { name: "GTMwiki", category: "教程：", description: "过于老旧，建议读源码或者让AI帮你分析。", url: "https://gregtechceu.github.io/GregTech-Modern/1.20.1-7.5.3/Modpacks/", mark: "GTM" },
    { name: "数据包生成器", category: "工具：", description: "", url: "https://misode.github.io/", mark: "D" },
    { name: "种子查询（仅原版）", category: "工具：", description: "", url: "https://www.chunkbase.com/apps/seed-map", mark: "S" },
    { name: "在线格式转换", category: "工具：", description: "", url: "https://audio.online-convert.com/", mark: "音" },
    { name: "cf", category: "网站：", description: "", url: "https://www.curseforge.com/minecraft", mark: "CF" },
    { name: "mr", category: "网站：", description: "", url: "https://modrinth.com/discover/mods", mark: "MR" },
    { name: "github", category: "网站：", description: "", url: "https://github.com/", mark: "GH" },
    { name: "mcmod", category: "网站：", description: "", url: "https://www.mcmod.cn/", mark: "MC" },
    { name: "ds", category: "网站：", description: "", url: "https://chat.deepseek.com/", mark: "DS" },
    { name: "gpt", category: "网站：", description: "", url: "https://chatgpt.com/", mark: "GPT" },
    { name: "gemini", category: "网站：", description: "", url: "https://gemini.google.com/", mark: "G" },
    { name: "sunoAI", category: "网站：", description: "", url: "https://suno.com/about", mark: "S" }
  ],
  projects: [
    {
      id: "site-archive",
      name: "个人档案站",
      kind: "个人项目",
      status: "持续维护",
      year: "2026",
      summary: "将个人介绍、常用资源、项目记录和 Wiki 收在一个轻量的静态站点里。",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      role: "设计与开发",
      outcome: "一个无需构建工具、可直接发布到 GitHub Pages 的个人知识入口。",
      pages: [
        { id: "overview", title: "项目概览", section: "01", body: ["这是一个纯静态的个人档案站点，包含个人介绍、资源索引、项目目录与 Wiki 页面。", "页面使用原生 HTML、CSS 和 JavaScript 构建，不依赖后端服务；内容集中在 content.js，方便日常维护。"] },
        { id: "structure", title: "内容结构", section: "02", body: ["个人介绍集中维护在 profile 对象中。常用资源由名称、分类、简介、链接和色标组成。", "项目条目支持简介、参与角色、成果、技术标签，以及各自的 Wiki 子页面。"] },
        { id: "maintenance", title: "维护记录", section: "03", body: ["添加项目时，在 projects 数组中增加一个条目，并为需要记录的主题添加 Wiki 页面。", "资源可以用页面上方的搜索框查找，也可以按分类浏览。站内页面通过地址栏中的 hash 导航。"] },
        { id: "deploy", title: "发布到 GitHub Pages", section: "04", body: ["将本目录推送到 GitHub 仓库。在仓库 Settings → Pages 中，选择从分支部署，并将目录设为根目录。", "保存后，GitHub Pages 会提供站点地址。项目仓库和个人站点仓库都可以部署；个人站点仓库通常命名为 username.github.io。"] }
      ]
    },
    {
      id: "diamond-continent-plus",
      name: "钻石大陆加豪版",
      kind: "Minecraft 整合包",
      status: "Wiki 整理中",
      year: "—",
      summary: "整理核心模组功能、语言文件翻译说明与游玩流程。",
      tags: ["Minecraft", "整合包", "汉化"],
      role: "整合包制作与资料整理",
      outcome: "把整合包相关说明整理成便于查阅的 Wiki。",
      description: "一个 Minecraft 整合包。在这里整理核心模组功能、翻译说明与游玩流程。",
      wikiTheme: "plain",
      pages: [
        {
          id: "translation-method",
          title: "如何将整合包翻译为不同语言",
          section: "01",
          description: "整理语言文件的位置、翻译键与多语言脚本的配置步骤。",
          headings: [
            { before: 0, id: "before-start", title: "开始之前" },
            { before: 2, id: "language-files", title: "语言资源文件" },
            { before: 4, id: "client-scripts", title: "客户端翻译脚本" },
            { before: 6, id: "language-registration", title: "注册目标语言" },
            { before: 7, id: "check-result", title: "检查翻译结果" }
          ],
          callouts: [1],
          snippets: [{ after: 6, language: "JavaScript", caption: "注册行示例（原文片段）", text: "ClientEvents.lang('en_us', e => {" }],
          body: [
            "本页根据钻石大陆加豪版的实例文件编写。语言文件主要位于 kubejs/assets 和 kubejs/client_scripts；动手前先备份整个 kubejs 文件夹。",
            "目前本整合包的 FTB 任务部分暂时不提供兼容。通过以下方法添加的语言不会翻译或兼容 FTB 任务内容。",
            "一、kubejs/assets：可参照 Minecraft 官方 Wiki 的资源包语言文件方法。在现有模组命名空间下找到 lang 文件夹，例如 kubejs/assets/<命名空间>/lang/zh_cn.json；按同样的目录位置新增目标语言 JSON 文件，例如 en_us.json。",
            "JSON 文件使用翻译键和值的对应关系。参照 zh_cn.json 中的键名，在新文件里保留相同的键，只填写该语言对应的文本。不要翻译或改动键名，并保持 JSON 的引号、逗号和转义格式正确。不同语言代码使用小写语言与地区格式，例如 en_us、ja_jp。",
            "二、kubejs/client_scripts：这部分使用 KubeJS 脚本注册语言，不能只新增 JSON。实例中的中文脚本位于 kubejs/client_scripts/src/zh_cn/，主要文件是 zh_cn.js 和 tooltip_zh_cn.js。为新语言新建对应目录，例如 src/en_us/，分别复制这两个文件并重命名为 en_us.js 和 tooltip_en_us.js。",
            "复制脚本后，需要把文件中声明的变量名和函数名改成该语言专属的名称，并同步修改脚本内对这些名称的引用，避免与其他语言脚本重复。主翻译文件和提示文字文件都要检查；如果新增多种语言，每种语言都使用各自独有的名称。不要改动翻译键、物品 ID、占位符或脚本功能逻辑。",
            "打开两个新脚本，在文件底部找到 ClientEvents.lang('zh_cn', e => {，将 zh_cn 改为目标语言简称。例如英文使用 ClientEvents.lang('en_us', e => {，日文使用 ClientEvents.lang('ja_jp', e => {。两个脚本都要修改注册语言代码；文件名、目录名和注册代码应保持一致。",
            "完成后，在启动器里将游戏语言切换到目标语言，检查 kubejs/assets 与 kubejs/client_scripts 添加的文本。若文本没有变化，核对语言代码、目录层级和 ClientEvents.lang 注册项；若启动时报脚本错误，恢复备份并检查变量名引用及语法。",
            "本整合包中不少内容的中文名称参考了不同的网络梗。如发现翻译问题，欢迎联系作者，也欢迎通过 PR 或 Issue 提交修正与建议。"
          ]
        },
        {
          id: "superflatcore",
          title: "SuperFlatCore",
          category: "核心模组",
          section: "03",
          description: "整合包核心模组的机器、资源生成方式与模组联动功能说明。",
          version: "1.5.3-hotfix2",
          updatedAt: "2026-12-03",
          body: [
            "SuperFlatCore（简称 SFC）是《钻石大陆加豪版》的核心模组，运行于 Minecraft 1.20.1 Forge。它把整合包需要的机器、资源获取方式、世界模板和跨模组联动集中在一起。SFC 面向完整整合包环境，不适合脱离配套模组单独安装。",
            "新建单人世界时，SFC 使用整合包的钻石大陆世界模板。玩家会直接出生在起始房屋内部，房屋中的容器、机器和展示物会随模板生成；房屋外仍是可以继续挖掘的钻石矿地形。模板默认使用普通难度并开启作弊，创建世界界面会隐藏不需要的世界设置页。"
          ],
          markdown: [
            "SuperFlatCore（简称 SFC）是《钻石大陆加豪版》的核心模组，运行于 Minecraft 1.20.1 Forge。它把整合包需要的机器、资源获取方式、世界模板和跨模组联动集中在一起。SFC 面向完整整合包环境，不适合脱离配套模组单独安装。",
            "",
            "## 世界与基础体验",
            "",
            "新建单人世界时，SFC 使用整合包的钻石大陆世界模板。玩家会直接出生在起始房屋内部，房屋中的容器、机器和展示物会随模板生成；房屋外仍是可以继续挖掘的钻石矿地形。模板默认使用普通难度并开启作弊，创建世界界面会隐藏不需要的世界设置页。",
            "",
            "命令 `/spawn` 不需要权限，可以从其他维度回到主世界出生点。命令会寻找能安全站立的位置；找不到位置时会提示失败。",
            "",
            "聊天中发送“中国人能飞”可以开启不改变游戏模式的创造式飞行，发送“曼巴out”可以关闭。飞行权限会在重连、重生和切换维度后保留，直到主动关闭。",
            "",
            "## 机器与自动化",
            "",
            "### 生产和装配",
            "",
            "- **钢制部件装配线**：大型多方块机器，用来批量生产马达、活塞、泵、传送带、机械臂、力场发生器、发射器和传感器等 GT 部件。它会沿用整合包最终加载的装配机配方，因此能和 KubeJS 的配方调整保持同步。",
            "- **工具焊接组装器**：从 LV 到高等级都有对应机器，用于自动制作手工工具、电动工具和下界合金升级工具。它保留原有材料数量和工具数据，减少手工合成工具的重复操作。",
            "- **自动精密组装机**：接入 GTNN 的精密装配流程，适合后期高等级部件生产。",
            "- **大型焦炉**：使用 GT 焦炉配方并支持并行处理，适合把焦炉流程集中到一台多方块机器中。",
            "- **稀土离心机**：提供整合包使用的稀土处理配方，并支持 GT 的并行控制。",
            "- **巨型核聚变反应堆控制电脑**：提供压缩版高等级聚变反应堆结构，用于后期聚变生产。",
            "- **大型虚空采矿机**和**深度化学扭曲仪**：为整合包的虚空采矿和后期化学流程提供专用机器入口。",
            "",
            "### 能源与流体",
            "",
            "- **风力发电机**：外观和使用方式接近 Mekanism 风力发电机，但输出 GT 电力。机器需要露天放置，位置不能低于 Y=0；高度越高效率越高，Y=128 后达到最高效率。发电机使用 SFC 风力转子，转子会随工作消耗耐久。",
            "- **风力转子**：由具有 GT 转子属性的材料生成，不同材料会带来不同的风能产出。风力发电机只接受 SFC 的风力转子。",
            "- **魔力压迫机**：不使用 EU，支持两种模式。魔力灌注模式可以直接处理 Botania 的魔力灌注配方；魔力压迫模式使用独立配方，支持物品和流体输入输出，并可通过并行仓扩大处理量。魔力输入仓还可以接入同色 Botania 火花网络，从附近魔力池自动吸收魔力。",
            "- **热交换器**：新增 GT 多方块换热配方类型，用热流体和冷却介质生产目标流体。",
            "- **超临界蒸汽涡轮**：IV 级多方块发电机，使用超临界蒸汽发电并回收蒸馏水。",
            "- **放射性流体设备**：提供可连接的 Create 风格放射性储罐，以及 GT 放射性流体输入仓和输出仓。相关存储被拆除或泄漏时会触发 Mekanism 辐射，AE2 和 AtomicEmbersDecayed 的相关设备也会遵守这套规则。",
            "",
            "### 通用部件与覆盖板",
            "",
            "SFC 补充了可配置自动维护仓、双输入仓、双输出仓、大电流能源仓、无线能源仓、无线激光仓、魔力仓和放射性流体仓。无线仓使用 GTMThings 的无线能源池，并支持绑定玩家或使用数据棒重新绑定。",
            "",
            "GTCEu 还增加了两类实用覆盖板：超级无限水覆盖板可以向相邻容器供水，进气覆盖板可以持续提供 GT 空气，并按等级提供不同速率。",
            "",
            "## 资源与配方扩展",
            "",
            "SFC 加入土、木、水、火、金五种元素的刚玉簇。每种刚玉簇都有四个生长阶段，完整簇被破坏后会掉落对应 GT 宝石。使用 Create 注液器向对应的 Botania 变质石注入魔力，可以生成和升级刚玉簇；首次生成需要匹配的刚玉基底，后续阶段可以使用黑石继续催化。",
            "",
            "GT 的部分矿物处理流程也被调整：原矿块和粗矿的粉碎矿产量提高，新增稀土、浮选、脱水、乙基黄原酸盐和松节油等处理链，并补充 LuV 阶段使用的氮化物陶瓷材料。",
            "",
            "SFC 还提供砧板、天使方块、三档加速轨道、黑洞等功能性方块，以及无限编程电路元件。黑洞属于高风险方块，放置前应确认自己了解其用途。",
            "",
            "## 跨模组联动",
            "",
            "- **Botania 与 Ars Nouveau**：泰拉凝聚板使用 SFC 的专用结构模板；魔力灌注可以交给魔力压迫机；Dominion Wand 获得类似 Botania 魔杖的交互；源质罐容量扩大；火焰精华可以直接发射小火球。",
            "- **Occultism**：异界矿井改用 GTNN 的矿物池；异界石和异界树苗交易使用整合包指定的输入物；异界树叶需要 Manasteel Shears 或精准采集才能取得。",
            "- **Mekanism 与 AtomicEmbersDecayed**：限制部分自动生成的原版熔炼配方；统一反应堆结构和放射性流体处理；反应堆事故可以交给 EzUnclear 进行确认。",
            "- **MoreBurners 与 Embers**：余烬燃烧器可以按配置消耗余烬，并为下方的 Embers 迷你锅炉供热。",
            "- **Create、GregTech 与 Industrial Foregoing**：补充风力转子、刚玉簇和乳胶流体联动；调整 Infinity Nuke 的点火方式；隐藏整合包不希望在 JEI 中展示的自动生成配方。",
            "- **AE2、EMI、JEI 与 GTMThings**：扩大 ME Beam Former 的连接范围；增加无限编程电路元件；让 EMI 的配方填充、AE2 放射性流体限制、无线能源仓和 GT 电力管道协同工作。",
            "- **Tinkers' Construct**：在 KubeJS 配方加载完成后补齐熔炼和浇铸配方，并统一整合包材料的温度规则。",
            "- **其他修正**：调整 GT 发电机输出、Pipez 电力传输、并行仓初始化、Industrial Foregoing 升级件、RainRot 饮料、Time in a Bottle、Jade 信息显示和 GT 多方块预览操作等体验。",
            "",
            "## 玩家物品与效果",
            "",
            "- **结构检测工具**：右键 GT 多方块控制器可查看成型状态并高亮错误位置，也能切换 Cable Facades 的伪装渲染。",
            "- **员工陪玩**：召唤 Minopp 员工投影，右键切换行为，潜行右键移除；少数情况下会出现巧克力狐投影。",
            "- **别碰我**：一个分阶段触发音效、视觉效果和异常表现的恶作剧物品。连续使用到最后阶段会导致当前客户端崩溃，请不要把它当作普通工具使用。",
            "- **机魂愉悦与机魂不悦**：影响附近 GT 机器的工作速度，Jade 可以显示倍率和剩余时间。",
            "- RainRot Five Pebbsi 饮料在饱食度满时也能饮用，并提供速度和机魂愉悦效果；RainRot 数据珍珠的最大堆叠数也有所提高。",
            "- 潜行使用 Beyond Dimensions 的时间水晶，可以为背包或饰品栏中的第一瓶 Time in a Bottle 增加时间。",
            "",
            "## 给整合包作者的配方工具",
            "",
            "SFC 为 GTCEu 和 KubeJS 提供两种额外的配方处理方式：一种用于支持多配方批处理的机器，另一种用于按整数倍检查物品和流体输入。整合包作者可以用它们扩展多方块机器配方，而不必重新实现整套机器逻辑。",
            "",
            "## 配置与依赖",
            "",
            "通用配置位于 `config/superflatcore-common.toml`。目前玩家最常接触的是风力发电机基础产能和转子耐久损耗；修改配置后，新放置的风力发电机会使用新的基础产能。",
            "",
            "SFC 依赖 GTCEu、GTNN、Create、Mekanism、AE2、Botania、Occultism、Industrial Foregoing、GTMThings 等整合包组件，同时提供 JEI、EMI、Jade、Tinkers' Construct 等界面和配方联动。完整依赖列表与版本范围以模组内的 `META-INF/mods.toml` 为准。"
          ].join("\n")
        },
        {
          id: "workflow",
          title: "流程梳理",
          section: "02",
          status: "整理中",
          description: "待补充的游玩说明与流程记录，目前为整理计划。",
          body: [
            "本页用于补充钻石大陆加豪版本体说明中没有覆盖的内容，记录游玩时容易遗漏的规则、前置条件、注意事项与常见问题。",
            "如果某个机制、物品或任务在整合包内没有写清楚，可以在这里补充背景、触发条件、获取方式和解决方法，方便之后查阅。",
            "本页也会整理一套相对固定的游玩流程，按照准备阶段、前期发展、中期推进和后期目标记录推荐顺序。流程内容以实际游玩体验为准，遇到版本更新时需要同步检查。",
            "后续补充流程时，建议每一步写明目标、前置条件、主要操作和完成后的下一步；如果存在多种可行路线，也应标注路线差异和适用情况。"
          ]
        }
      ]
    },
    {
      id: "choco-mocha",
      name: "Choco Mocha",
      kind: "Minecraft 模组通用文档",
      year: "2026",
      summary: "收录 Choco Mocha 系列模组的通用文档与许可说明，供旗下各模组共同适用。",
      tags: ["Minecraft", "MIT", "CC BY-NC 4.0"],
      pages: [
        {
          id: "multi-license",
          title: "Choco Mocha Multi-License",
          section: "01",
          category: "许可协议",
          description: "可可摩卡多重许可协议 v1.0（2026-12-20 生效），适用于 Choco Mocha 系列模组。页面包含中英文版本，如有差异以英文版为准。",
          body: [],
          blocks: [
            { type: "heading", id: "zh-cn", text: "中文版 · 可可摩卡多重许可协议（Choco Mocha Multi-License）" },
            { type: "paragraph", text: "**版本**：v1.0 | **生效日期**：2026-12-20" },
            { type: "paragraph", text: "**版权所有 © 2026 oritong**" },
            { type: "paragraph", text: "本项目针对不同组成部分分别适用以下独立的许可条款：" },
            { type: "subheading", id: "zh-source-code", text: "第一条 源代码与数据包文件 —— MIT 许可协议（MIT License）" },
            { type: "paragraph", text: "**适用范围**：本项目的全部源代码文件（包括但不限于 `.java`、`.kt`、构建脚本）以及 `data/` 目录下的配置文件与数据包 JSON（包括但不限于配方、标签、战利品表、世界生成配置等）。" },
            { type: "paragraph", text: "特此免费授予任何获得本源代码及相关文档文件（以下简称“本软件”）副本的个人，无限制地处置本软件的权利，包括但不限于使用、复制、修改、合并、发布、分发、再许可及/或销售本软件副本的权利，并允许获得本软件的人员在符合下列条件的前提下享有上述权利：" },
            { type: "paragraph", text: "上述版权声明及本许可声明须完整包含在本软件的所有副本或实质性组成部分中。" },
            { type: "paragraph", text: "**【免责声明】本软件按“现状”（\"AS IS\"）提供，不附带任何明示或默示的担保，包括但不限于对适销性、特定用途适用性及不侵权的担保。在任何情况下，无论因合同、侵权或其他行为引起，作者或版权持有人均不对因本软件、使用本软件或与本软件相关的其他交易而产生的任何索赔、损害赔偿或其他责任承担法律责任。**" },
            { type: "subheading", id: "zh-assets", text: "第二条 游戏内纹理与资源 —— CC BY-NC 4.0 许可协议" },
            { type: "paragraph", text: "**适用范围**：位于本模组 `assets/` 目录下的全部游戏内纹理、像素画、模型、本地化语言文件及其他资源文件（不包括第三条所述之宣传美术作品）。" },
            { type: "paragraph", text: "本部分内容采用 **知识共享“署名-非商业性使用 4.0 国际”许可协议（CC BY-NC 4.0）** 进行授权：" },
            { type: "link", text: "https://creativecommons.org/licenses/by-nc/4.0/", url: "https://creativecommons.org/licenses/by-nc/4.0/" },
            { type: "list", items: [
              "**署名（Attribution）**：您必须以适当方式注明原作者为 **oritong**。",
              "**非商业性使用（NonCommercial）**：您不得将本部分资源用于任何商业目的。",
              "**整合包特别豁免条款（Modpack Exception）**：本协议明确允许将本模组（及其内置的游戏内纹理与资源）收录于任何整合包中——无论该整合包托管于 CurseForge、非 CurseForge 的第三方整合包网站或平台，抑或通过直接方式分发——均不视为违反“非商业性使用”条款（即使相关托管平台提供标准的创作者激励收益）。**本豁免条款的生效严格以该整合包完全遵守第四条“网盘分发禁令”为前提条件。**"
            ] },
            { type: "subheading", id: "zh-promotional-media", text: "第三条 封面艺术、标识及宣传媒体 —— 保留所有权利（严禁使用）" },
            { type: "paragraph", text: "**适用范围**：本模组的图标/徽标（Logo）、封面图、横幅图、3D 渲染图、角色及兽设（Fursona）美术作品，以及项目页面上的全部宣传媒体素材。" },
            { type: "paragraph", text: "**保留所有权利（All Rights Reserved）。版权所有 © 2026 oritong。**" },
            { type: "paragraph", text: "未经作者事先明确书面许可，严禁任何个人或组织对上述任何封面艺术、标识或宣传渲染图进行复制、下载、二次分发、编辑、描改、重新上传、用于其他项目，或将其用于任何人工智能（AI）模型训练。" },
            { type: "list", items: [
              "**展示与评测有限豁免**：在**明确注明原作者（oritong）并附带本模组官方页面链接**的前提下，允许将未经修改的封面图或标识原样用于介绍、评测、教程或游玩本模组（及包含本模组的整合包）的非商业性视频、直播及图文内容中（如视频封面或配图）。此豁免**不包含**任何形式的二次修改、描改、去水印、冒充原创或用于商业推广。"
            ] },
            { type: "subheading", id: "zh-distribution", text: "第四条 编译成品（.jar）及整合包分发规则" },
            { type: "paragraph", text: "**适用范围**：本模组官方发布的编译成品文件（`.jar`，内含上述游戏内资源）。" },
            { type: "list", items: [
              "**整合包收录（CurseForge 及非 CurseForge 平台）**：允许将本模组收录于托管在 CurseForge 或任何其他非 CurseForge 整合包网站/平台（例如 Modrinth、Technic、FTB、GitHub 等）的整合包中。",
              "**直接分发（附严格条件）**：允许将未经修改的官方 `.jar` 文件直接打包内置于整合包中进行分发，但**严格前提为：该整合包不得上传、托管或通过任何云存储或网盘服务进行分发**（包括但不限于 Google Drive、Mega、MediaFire、百度网盘、夸克网盘、123云盘等）——原因无他，仅因作者强烈反感网盘分发方式。任何违反本条规定的行为，将导致本分发许可（包括第二条所述之“整合包特别豁免条款”）**自动且立即终止**。",
              "**独立二次上传（禁止）**：未经作者许可，严禁将本模组作为独立文件重新上传至其他任何网站或平台。"
            ] },
            { type: "subheading", id: "zh-third-party", text: "第五条 第三方源码与资源 —— 从严适用及特殊协议规则" },
            { type: "paragraph", text: "**适用范围**：本项目中包含、引用、修改或整合的任何源自第三方项目的源代码、纹理、模型及其他资源文件。" },
            { type: "paragraph", text: "本项目若包含来自其他开源或第三方项目的内容，其来源、原作者署名及原始许可协议均将在对应项目的 `README.md` 文件中明确列明，并遵循以下规则：" },
            { type: "paragraph", text: "**一般从严原则**：" },
            { type: "list", items: [
              "**原协议较宽松时**（如 CC0、MIT、BSD 等）：作为本项目组成部分进行分发时，该部分内容适用本项目对应条款中更为严格的限制（包括第二条非商业限制及第四条网盘分发禁令），同时保留原始版权声明与署名；本约定不影响原上游项目的既有授权。",
              "**原协议较严格时**：该部分第三方内容继续完全受其原始许可协议约束，不因并入本项目而放宽限制。"
            ] },
            { type: "paragraph", text: "**特殊协议规则**：" },
            { type: "list", items: [
              "**强传染开源代码（GPL / AGPL）**：若某单个模组项目包含或衍生自 GPL 或 AGPL 协议的源代码，则**该模组整体的源代码部分**将替代第一条（MIT），统一按照**同一版本的 GPL / AGPL 协议**进行分发。但本项目原创的游戏内美术资源（第二条）与宣传媒体（第三条）作为独立创作作品不受代码传染，仍各自适用原条款；官方编译成品 `.jar`（含上述原创资源）的分发仍须遵守第四条规则。",
              "**弱传染开源代码（LGPL / MPL-2.0）**：仅限所引用或修改的对应第三方文件或模块继续按其原始协议分发，本项目其余原创源代码仍适用第一条（MIT）。",
              "**相同方式共享资源（CC BY-SA / CC BY-NC-SA）**：若包含或二次修改了此类协议的第三方纹理或模型，仅该部分资源及其直接衍生作品须按相同的原始 SA 协议分发，其余原创资源仍适用第二条。",
              "**获授权的保留所有权利（ARR）内容**：经原作者书面授权纳入的闭源/ARR 代码或素材，仍严格保留原作者全部权利，禁止任何第三方提取或二次使用。"
            ] },
            { type: "paragraph", text: "**清单与冲突处理**：具体涉及的第三方组件及协议覆盖说明，均以对应项目 `README.md` 中的声明为准。若本协议与第三方强制性原始协议存在冲突，就该受影响部分而言，以原协议的强制条款为准。" },
            { type: "subheading", id: "zh-community", text: "第六条 魔改、模组移植与社区贡献" },
            { type: "list", items: [
              "**魔改、数据包、附属模组与重绘资源包**：本项目明确欢迎并允许玩家及创作者制作和分发针对本模组的独立数据包（Datapacks）、魔改脚本（如 KubeJS、CraftTweaker 等）、兼容或扩展类附属模组（Addons），以及不包含本模组原始贴图的独立重绘资源包（若资源包内修改并二次分发了本模组原始纹理，则须遵守第二条 CC BY-NC 4.0 协议）。"
            ] },
            { type: "paragraph", text: "**模组移植规则（Porting）**：" },
            { type: "list", items: [
              "**超期未更或停更后的自由移植**：若作者连续**六（6）个月以上**未对某模组进行更新，或作者已明确表示无后续维护意愿，任何人均可直接接手移植该模组（可连同其源码、数据文件及第二条所述游戏内资源一并移植发布，但不包含第三条所述的封面、标识及兽设宣传图）。",
              "**维护期内的向前移植**：若距离该模组最近一次更新未满六（6）个月且作者未声明放弃维护，如需进行**向前移植**（移植至更新的 Minecraft 版本），请先发送邮件至 **oritong@outlook.com** 联系作者取得同意。",
              "**强制沿用本协议**：无论属于上述何种移植情形，移植版本在公开分发时**必须继续完整适用《可可摩卡多重许可协议》**，保留原作者（oritong）的原始署名与项目链接，并继续遵守本协议的全部限制条款（如第四条网盘禁令、第三条宣传图禁令，以及第五条涉及的 GPL 等特殊协议规则）。"
            ] },
            { type: "list", items: [
              "**社区贡献（Pull Requests）**：任何个人或组织向本项目官方仓库提交代码修复、功能改进或本地化翻译等贡献（PR），即视为同意将其提交的内容按照本协议对应条款公开授权与分发（源代码与数据文件适用第一条或第五条，翻译与美术资源适用第二条）。"
            ] },
            { type: "subheading", id: "zh-general", text: "第七条 效力说明、版本适用与联系方式" },
            { type: "list", items: [
              "**版本适用原则**：若本协议网页条款后续发生修订，各历史发布版本所适用的具体条款，以该版本官方 `.jar` 文件内附带的 `LICENSE` 文件为准。",
              "**语言效力说明**：如本协议中英文版本在措辞或理解上存在任何差异，以英文版本为准。",
              "**其他特殊问题与联系**：如有任何其他特殊授权需求、未尽事宜或协议相关疑问，请发送邮件至 **oritong@outlook.com** 联系作者。"
            ] },
            { type: "subheading", id: "zh-special", text: "第八条 特别条款 —— 混蛋条款（Don't Be a Jerk）" },
            { type: "paragraph", text: "**如果你是个混蛋，本协议所涵盖的全部模组对你一律视为“保留所有权利（All Rights Reserved, ARR）”。**" },
            { type: "paragraph", text: "凡存在恶意骚扰作者或社区成员、公然触犯本协议红线、盗用或倒卖模组、冒充原创、恶意抹黑，或其他公认的“混蛋行为”者，本协议中由作者授予的一切豁免、整合包分发许可、移植许可及其他便利条款对其**自动且立即全部失效**；在法律允许的最大范围内，相关模组对其一律按 ARR 处理，作者保留追究其一切法律责任的权利。" },
            { type: "heading", id: "en", text: "English · Choco Mocha Multi-License" },
            { type: "paragraph", text: "Choco Mocha Multi-License (v1.0 — Effective Date: 2026-12-20)" },
            { type: "paragraph", text: "Copyright (c) 2026 oritong" },
            { type: "paragraph", text: "This project uses separate licenses for different components:" },
            { type: "subheading", id: "en-source-code", text: "1. SOURCE CODE & DATA FILES — MIT License" },
            { type: "paragraph", text: "Applies to all source code files (e.g., `.java`, `.kt`, build scripts) and `data/` configuration and datapack JSON files (e.g., recipes, tags, loot tables, worldgen)." },
            { type: "paragraph", text: "Permission is hereby granted, free of charge, to any person obtaining a copy of the source code and associated documentation files (the \"Software\"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:" },
            { type: "paragraph", text: "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software." },
            { type: "paragraph", text: "THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE." },
            { type: "subheading", id: "en-assets", text: "2. IN-GAME TEXTURES & ASSETS — CC BY-NC 4.0" },
            { type: "paragraph", text: "Applies to all in-game textures, pixel art, models, localization files, and asset files located under the mod's `assets/` directory (excluding promotional artwork in Section 3)." },
            { type: "paragraph", text: "Licensed under the Creative Commons Attribution-NonCommercial 4.0 International License (CC BY-NC 4.0):" },
            { type: "link", text: "https://creativecommons.org/licenses/by-nc/4.0/", url: "https://creativecommons.org/licenses/by-nc/4.0/" },
            { type: "list", items: [
              "Attribution: You must give appropriate credit to oritong.",
              "NonCommercial: You may NOT use these assets for commercial purposes.",
              "Modpack Exception: Including this mod (and its bundled in-game textures and assets) in ANY modpack — whether hosted on CurseForge, non-CurseForge modpack websites/platforms, or distributed directly — is explicitly permitted and will NOT be treated as a violation of the NonCommercial clause (even if the hosting platform provides standard creator rewards), STRICTLY PROVIDED THAT the modpack complies with the cloud-drive prohibition in Section 4."
            ] },
            { type: "subheading", id: "en-promotional-media", text: "3. COVER ART, LOGO & PROMOTIONAL MEDIA — All Rights Reserved (PROHIBITED)" },
            { type: "paragraph", text: "Applies to the mod icon/logo, cover images, banners, 3D renders, character/fursona artwork, and all promotional media on project pages." },
            { type: "paragraph", text: "All Rights Reserved. Copyright (c) 2026 oritong." },
            { type: "paragraph", text: "You may NOT copy, download, redistribute, edit, trace, re-upload, use in other projects, or use for AI training any cover art, logo, or promotional renders without explicit prior written permission from the author." },
            { type: "list", items: [
              "Showcase & Review Exception: You may display unmodified cover art or logos solely in non-commercial videos, livestreams, or articles that introduce, review, or showcase gameplay of this mod (or modpacks containing it), PROVIDED THAT you give clear credit to oritong and include a link to the official project page. Editing, tracing, removing attribution, claiming as original, or commercial promotion remain strictly prohibited."
            ] },
            { type: "subheading", id: "en-distribution", text: "4. COMPILED .JAR & MODPACK DISTRIBUTION RULES" },
            { type: "paragraph", text: "Applies to the official compiled `.jar` releases of this mod (which bundle the assets above):" },
            { type: "list", items: [
              "Modpacks (CurseForge & Non-CurseForge): You may include this mod in modpacks hosted on CurseForge or any other non-CurseForge modpack websites/platforms (e.g., Modrinth, Technic, FTB, GitHub, etc.).",
              "Direct Distribution (Strictly Conditional): You may directly bundle the unmodified `.jar` file inside a modpack for distribution, STRICTLY PROVIDED THAT the modpack is NOT uploaded to, hosted on, or distributed through any cloud storage or file-hosting drive (including, but not limited to, Google Drive, Mega, MediaFire, Baidu Netdisk, Quark Netdisk, 123Pan, etc.) — simply because the author strongly hates cloud drives. Any violation automatically and immediately terminates this permission (including the Modpack Exception in Section 2).",
              "Standalone Re-uploads: Re-uploading this mod as a standalone file to other websites or platforms without permission is prohibited."
            ] },
            { type: "subheading", id: "en-third-party", text: "5. THIRD-PARTY CODE & ASSETS — Stricter License & Special Rules" },
            { type: "paragraph", text: "Applies to any source code, textures, models, or other assets included in, modified from, or incorporated from third-party projects." },
            { type: "paragraph", text: "Where a project incorporates third-party components, their sources, attributions, and original licenses are documented in that project's `README.md` and are governed by the following rules:" },
            { type: "paragraph", text: "General Stricter-Applies Rule:" },
            { type: "list", items: [
              "More Permissive Original License (e.g., CC0, MIT, BSD): When redistributed as part of this project, the stricter terms of this License apply (including Section 2 NonCommercial and Section 4 cloud-drive prohibition), while retaining original copyright and attribution notices. Upstream rights remain unaffected.",
              "Stricter Original License: That third-party portion remains strictly governed by its original license and is not relaxed by inclusion."
            ] },
            { type: "paragraph", text: "Special License Rules:" },
            { type: "list", items: [
              "Strong Copyleft Code (GPL / AGPL): If a specific mod incorporates or derives from GPL or AGPL source code, the ENTIRE source code of that mod overrides Section 1 (MIT) and is distributed under the same version of the GPL / AGPL. Original in-game assets (Section 2) and promotional media (Section 3) remain separate works and are NOT covered by the GPL; official compiled `.jar` releases bundling those assets remain subject to Section 4.",
              "Weak Copyleft Code (LGPL / MPL-2.0): Only the specific third-party files or modules (and modifications thereto) remain under their original license; all other original source code remains under Section 1 (MIT).",
              "ShareAlike Assets (CC BY-SA / CC BY-NC-SA): Only those specific assets and direct derivatives thereof are distributed under the matching ShareAlike license; all other original assets remain under Section 2.",
              "Licensed All-Rights-Reserved (ARR) Content: Third-party ARR code or assets included with written permission remain strictly ARR and may not be extracted or reused by others."
            ] },
            { type: "paragraph", text: "Documentation & Precedence: Specific third-party components and applicable license overrides are listed in each project's `README.md`. In the event of a conflict, mandatory terms of the applicable third-party license prevail for the affected portion." },
            { type: "subheading", id: "en-community", text: "6. COMMUNITY ECOSYSTEM, PORTING & CONTRIBUTIONS" },
            { type: "list", items: [
              "Modpack Tweaks, Datapacks, Addons & Resource Packs: Creating and distributing independent datapacks, configuration scripts (e.g., KubeJS, CraftTweaker), compatibility/extension addons, and original resource packs is explicitly welcomed. Resource packs that modify or redistribute this mod's original textures must comply with Section 2 (CC BY-NC 4.0)."
            ] },
            { type: "paragraph", text: "Mod Porting Rules:" },
            { type: "list", items: [
              "Porting After Inactivity or Discontinuation: If the author has not updated a mod for more than six (6) consecutive months, or has explicitly stated no intention to continue maintaining it, anyone may directly port and publish that mod (including its source code, data files, and Section 2 in-game assets, but EXCLUDING Section 3 cover art, logos, and promotional/fursona artwork).",
              "Forward Porting Within the Active Period: If fewer than six (6) months have elapsed since the last update and the mod is still actively maintained, you must email oritong@outlook.com to obtain permission before forward-porting it to newer Minecraft versions.",
              "Mandatory License Continuity: Under all porting circumstances, any ported release MUST continue to be distributed under the full Choco Mocha Multi-License, retain clear credit and links to the original author (oritong), and comply with all restrictions herein (including Sections 3, 4, and any applicable Section 5 overrides such as GPL)."
            ] },
            { type: "list", items: [
              "Community Contributions (Pull Requests): By submitting any pull request (code, data, translations, or other contributions) to this project's official repository, you agree to license your contribution under the applicable sections of this License (Section 1 or Section 5 for code and data; Section 2 for translations and assets)."
            ] },
            { type: "subheading", id: "en-general", text: "7. VERSIONING, LANGUAGE PRECEDENCE & CONTACT" },
            { type: "list", items: [
              "Version Applicability: If the online version of this License is updated in the future, the terms applicable to a specific release are governed by the `LICENSE` file bundled inside that release's official `.jar` archive.",
              "Language Precedence: In the event of any discrepancy between the English and Chinese versions of this License, the English version shall prevail.",
              "Contact & Special Inquiries: For any other special licensing requests, permissions, or questions not covered above, please email the author at: oritong@outlook.com"
            ] },
            { type: "subheading", id: "en-special", text: "8. SPECIAL CLAUSE — \"Don't Be a Jerk\" (ARR Override)" },
            { type: "paragraph", text: "If you are an asshole, all mods covered by this License are strictly All Rights Reserved (ARR) to you." },
            { type: "paragraph", text: "For anyone engaging in harassment, malicious defamation, theft, unauthorized resale, impersonation, blatant violation of this License, or other universally recognized jerk behavior, all additional permissions, modpack exceptions, porting permissions, and privileges granted by the author under this License are automatically and immediately revoked. To the fullest extent permitted by law, all covered mods are treated as All Rights Reserved (ARR) for such parties, and the author reserves all rights to take legal action." }
          ]
        }
      ]
    }
  ],
  participations: [],
  gallery: {
    title: "个人图库",
    description: "这里收录了我的形象约稿，记录不同画师笔下的我。感谢每一位画师的创作。",
    rightsNotice: "所有稿件均禁止投喂 AI。未经许可，请勿转载、商用或挪作他用。",
    artworks: [
      { image: "assets/gallery/mountain-peak.jpg", title: "横插", artist: "鰹ノえぼシ", artistUrl: "https://www.eboshi-official.com/", alt: "鰹ノえぼシ绘制的横版插画" },
      { image: "assets/gallery/choco-illustration.png", title: "一枚小兽", artist: "伊伊子哦", artistUrl: "https://huajia.163.com/main/profile/pB09n5lE?", alt: "伊伊子哦绘制的可爱小兽" },
      { image: "assets/gallery/moon-festival.png", title: "中秋贺图", artist: "葉碧岚", artistUrl: "https://huajia.163.com/main/profile/grk2zqQE?", alt: "葉碧岚绘制的中秋主题贺图" },
      { image: "assets/gallery/cheese-ball.png", title: "一个芝士球", artist: "芋间凉叙", artistUrl: "https://space.bilibili.com/1939969303", alt: "芋间凉叙绘制的芝士球主题插画" },
      { image: "assets/gallery/little-beast.png", title: "一张可爱小兽", artist: "Decol", artistUrl: "https://huajia.163.com/main/profile/MrALqa6E?", alt: "Decol绘制的可爱小兽" },
      { image: "assets/gallery/maid-outfit.png", title: "！？女仆装？！", artist: "空条梨子", artistUrl: "https://huajia.163.com/main/profile/vBb2YmWB", alt: "空条梨子绘制的女仆装形象约稿" },
      { image: "assets/gallery/standing-portrait.png", title: "立绘", artist: "躺躺面条", artistUrl: "https://huajia.163.com/main/profile/08nKpRJB", alt: "躺躺面条绘制的哦里冻立绘" },
      { image: "assets/gallery/duo-illustration.jpg", title: "双人插画", artist: "再哭奶粉罐给你打翻", artistUrl: "https://huajia.163.com/main/profile/y8z3w0pB", coOwner: "Water2H20", coOwnerUrl: "https://water2h2o.com/", alt: "再哭奶粉罐给你打翻绘制的双人插画，设主为哦里冻与 Water2H20" },
      { image: "assets/gallery/watching-you.png", title: "我在看着你", artist: "星星睡不着", artistUrl: "https://huajia.163.com/main/profile/GBDeL74E", alt: "星星睡不着绘制的我在看着你主题插画" },
      { image: "assets/gallery/running-away-together.png", title: "私奔了家人们", artist: "羽鲲鲲", artistUrl: "https://huajia.163.com/main/profile/VMrjDaBq", coOwner: "碳酸碳", coOwnerUrl: "https://space.bilibili.com/1553937851", alt: "羽鲲鲲绘制的私奔了家人们双人插画，设主为哦里冻与碳酸碳" },
      { image: "assets/gallery/halloween-greeting.png", title: "万圣节贺图", artist: "我是晨安呀", artistUrl: "https://huajia.163.com/main/profile/KEvZPKJE", alt: "我是晨安呀绘制的万圣节主题约稿，缠着绷带的巧克力狐与蝙蝠、墓碑" },
      { image: "assets/gallery/chocolate-surprise.png", title: "巧克力？！", artist: "我是晨安呀", artistUrl: "https://huajia.163.com/main/profile/KEvZPKJE", alt: "我是晨安呀绘制的巧克力主题约稿，粉色爱心巧克力上的蝴蝶结小兽" }
    ]
  }
};
