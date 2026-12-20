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
        // Wiki 文档已拆分为独立文件，见 wiki/site-archive/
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
        // Wiki 文档已拆分为独立文件，见 wiki/diamond-continent-plus/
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
        // Wiki 文档已拆分为独立文件，见 wiki/choco-mocha/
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
