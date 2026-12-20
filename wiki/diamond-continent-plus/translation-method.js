window.registerWikiPage("diamond-continent-plus", {
  "id": "translation-method",
  "title": "如何将整合包翻译为不同语言",
  "section": "01",
  "description": "整理语言文件的位置、翻译键与多语言脚本的配置步骤。",
  "headings": [
    {
      "before": 0,
      "id": "before-start",
      "title": "开始之前"
    },
    {
      "before": 2,
      "id": "language-files",
      "title": "语言资源文件"
    },
    {
      "before": 4,
      "id": "client-scripts",
      "title": "客户端翻译脚本"
    },
    {
      "before": 6,
      "id": "language-registration",
      "title": "注册目标语言"
    },
    {
      "before": 7,
      "id": "check-result",
      "title": "检查翻译结果"
    }
  ],
  "callouts": [
    1
  ],
  "snippets": [
    {
      "after": 6,
      "language": "JavaScript",
      "caption": "注册行示例（原文片段）",
      "text": "ClientEvents.lang('en_us', e => {"
    }
  ],
  "body": [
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
});
