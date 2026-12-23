# 温东霖 · 3D 游戏策划作品集

欢迎来到我的海景工作室。我在南洋理工大学攻读游戏设计、艺术与科技硕士，方向是 Game AI。这里收录了我的游戏玩法设计、产品交互和实习经历。

[下载作品集](https://github.com/WilliamDL666/zuopinji/archive/refs/heads/main.zip)　·　[阅读简历](assets/Xiaolin-CV.pdf)　·　[浏览截图](previews/)

![温东霖的海景工作室](previews/01-Opening.jpg)

解压后，用 Edge 或 Chrome 打开根目录的 `index.html`。页面可以离线运行。选择「1 分钟」快速浏览，或从右上角进入「自由探索」。

## 可以在这里做什么

| 《厦门玩具城市》 | 《美食卡通 FPS》 |
| --- | --- |
| ![厦门海湾沙盘](previews/02-Xiamen.jpg) | ![3v3 分路示意](previews/05-Routes.jpg) |
| 在旅拍接单与末班渡轮之间做选择，翻看票背，调整票价，观察预算怎样影响决策。 | 比较两队集中与分路的假设，了解我怎样观察技能使用、地图动线和对局节奏。 |

工作室里还可以试用 **AI 私人管家**、体验 **皇帝成长计划** 的四季决策，或打开 **面试辅助器** 练习讲述项目经历。站内交互用于演示玩法和设计思路。路线图是观察假设，玩具街机演示食材反馈，完整 3v3 对局未收录。

![可自由行走的工作室](previews/11-Studio.jpg)

## 操作

| 场景 | 操作 |
| --- | --- |
| 作品讲解 | 方向键翻页，数字 1 至 6 跳转，S 切换长短路线 |
| 简历 | C 查看当前章节的简历节选，可打开完整简历 |
| 工作室 | WASD 移动，拖动环视，点选物品或按 E 互动，T 返回讲解 |
| 显示 | F 全屏，手机使用页面按钮和触控摇杆 |

## 本地开发

网站使用 Three.js 和 esbuild。安装 Node.js 20 或更新版本后，在仓库根目录运行以下命令。

```sh
npm ci
npm run build
```

构建结果在 `dist/index.html`。执行 `npm run site` 会同时更新仓库根目录的单文件网页。

- `src/brief.js` 负责讲解流程，`src/profile.json` 存放简历文案。
- `src/main.js` 连接工作室、交互与站内体验。`assets/` 包含网页使用的本地资源。
- 更新展示版简历时，在安装了 Edge、微软雅黑与 Poppler 的 Windows 环境下额外安装 Playwright，运行 `node resume.cjs` 和 `pdftoppm -scale-to 1620 -jpeg -jpegopt quality=92 -singlefile assets/Xiaolin-CV.pdf assets/cv`，随后执行 `npm run site`。
- 如需复测，在安装 Playwright 和 Edge 后，运行 `node checks/stage.cjs` 和 `node checks/intro.cjs desk`。后一个命令也接受 `mobile` 或 `low` 参数。

部分定点画面、旅行示意图与收藏画面由 AI 辅助创作。收藏区展示个人兴趣。Three.js 的许可见 [THREE-LICENSE.txt](THREE-LICENSE.txt)。
