# IELTS Vocab Master

一个可发布到 GitHub Pages 的雅思词汇学习 PWA 应用。集成艾宾浩斯遗忘曲线、康奈尔笔记法与番茄工作法，帮助你系统掌握雅思核心词汇。

## 功能

- 📚 **多阶词库**：初中 + 高中 + 四级 + 雅思核心词汇（当前内置 125 词示例，支持导入完整词库）
- 🧠 **艾宾浩斯复习**：按 1/2/4/7/15/30 天间隔自动安排复习
- 📝 **康奈尔笔记**：为每个单词记录线索、笔记与总结
- 🍅 **番茄钟**：25 分钟专注 + 5/15 分钟休息循环
- ⭐ **收藏夹 & 错题本**：重点攻克薄弱环节
- ✍️ **拼写练习**：基于编辑距离的拼写评分
- 📥 **数据导入/导出**：支持 JSON 完整备份与 CSV 单词导入
- 🌗 **深浅主题**：跟随系统或手动切换
- 📱 **PWA**：可安装到手机/桌面，离线可用

## 技术栈

- Vite 8 + React 19 + TypeScript
- Tailwind CSS 4
- Zustand + localStorage 持久化
- react-router-dom HashRouter
- vite-plugin-pwa

## 本地开发

```bash
cd ielts-vocab-master
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview
```

## 部署到 GitHub Pages

1. 在 GitHub 新建仓库 `ielts-vocab-master`
2. 将本地项目推送到仓库
3. 进入仓库 Settings → Pages → Source，选择 "GitHub Actions"
4. `.github/workflows/deploy.yml` 会自动在每次 push 到 `main` 分支时部署

访问地址：`https://<你的用户名>.github.io/ielts-vocab-master/`

## 导入完整词库

应用当前内置 125 词作为示例。要导入完整 10,349 雅思核心词汇：

1. 准备 JSON 文件，格式如下：

```json
[
  {
    "term": "abandon",
    "phonetic": "/əˈbændən/",
    "definition": "to leave behind, to give up",
    "translation": "放弃，遗弃",
    "pos": "verb",
    "category": "ielts",
    "tags": ["emotion", "daily"],
    "example": "He abandoned his car in the snow.",
    "exampleTranslation": "他在雪中遗弃了他的车。"
  }
]
```

2. 进入「设置」→「数据管理」→「导入数据」，选择 JSON 或 CSV 文件
3. 导入后自动去重，保留现有学习进度

建议将完整词库作为 GitHub Release 资源发布，以减小初始包体积。

## 学习方法说明

详见应用内「方法」页面：

- **艾宾浩斯遗忘曲线**：在遗忘临界点复习，六次复习间隔逐步拉长
- **康奈尔笔记法**：线索栏 + 笔记栏 + 总结栏，强化深层记忆
- **番茄工作法**：25 分钟专注学习，间隔休息保持高效

## 许可证

MIT
