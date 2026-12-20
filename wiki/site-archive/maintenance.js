window.registerWikiPage("site-archive", {
  "id": "maintenance",
  "title": "维护记录",
  "section": "03",
  "body": [
    "新增项目时，在 content.js 的 projects 数组里添加一条记录。",
    "新增 Wiki 文章时，在 wiki/<projectId>/ 下建一个 <pageId>.js，并在 index.html 中按期望顺序引入。站内通过 hash 路由跳转，也支持顶部搜索框直接查找。"
  ]
});
