# Junxi Chen · 个人主页与研究博客

[中文主页](https://chenwudao.github.io/) · [English site](https://chenwudao.github.io/en/) · [中文开发指南](#zh) · [English guide](#local-development)

这里用 Astro 构建陈俊西的个人主页和研究博客。中英文首页共用组件，文章按语言配对，构建时检查导航、跨语言链接和 RSS。

This Astro site shares one homepage component across two languages. The build checks navigation, paired article routes and the RSS feed before deployment to GitHub Pages.

<a id="zh"></a>

## 本地开发

使用 Node.js 22，与部署环境保持一致。

```bash
npm ci
npm run dev
```

浏览器打开 <http://localhost:4321>。中文在 `/`，英文在 `/en/`。两条链接直接打开对应语言，右上角的语言切换会保留当前章节。

构建并在本地查看成品：

```bash
npm run build
npm run preview
```

## 改内容

- [首页](src/components/Home.astro) 同时生成中英文版本，包含研究方向、发表论文、公开稿件、项目和经历。样式位于 [home.css](src/styles/home.css)。
- [site.ts](src/data/site.ts) 维护共用的个人信息、博客导航和页面描述。
- [插画](src/assets/) 在构建时转换为 WebP。机械臂与指尖插画为示意图。
- `#ongoing` 中的每项研究单独标明公开范围。仅链接可匿名访问的资源，未公开材料只写公开摘要，可链接本站独立的科普图解。请同步更新 [GitHub 个人介绍](https://github.com/chenwudao/chenwudao)。
- 页面源码、文件名、文章摘要、注释和提交记录同样公开。在研究可以公开之前，保留通用占位即可。

博客是 Markdown，放在 [`src/content/blog/`](src/content/blog/)。新增一篇时沿用现有文章的 frontmatter：`title`、`description`、`pubDate`、`lang`。正文从二级标题开始，文章标题取自 frontmatter。中文使用 `my-note.md`，英文使用 `my-note-en.md`，两份分别设置 `lang` 为 `zh` 和 `en`，使用相同的发布日期。它们对应 `/blog/my-note/` 与 `/en/blog/my-note/`。文章只有一种语言时，两种界面都能阅读原文。RSS 中每篇只列一次。

旧文《SCUT MetaUniverse(元宇宙虚拟交互平台搭建简易教学)》在 `src/content/blog/scut-metauniverse.md`。标题、日期和正文是从原来的 Hexo 页面迁过来的。

头像文件是 [`public/avatar.jpg`](public/avatar.jpg)，来自公开的 GitHub 头像。

## 部署

推送到 `main` 之后，[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 会执行 `npm ci` 和 `npm run build`，再用 GitHub Actions 发布到 GitHub Pages。

仓库根目录的 `index.html` 只是切换完成前的说明页，不会进入构建结果。`npm run build` 完成后自动检查中英文路由、首页和博客导航、各项研究的公开链接与 RSS。构建产物在 `dist/`，由 Actions 上传，不要把它提交进 Git。

## Local development

Use Node.js 22 to match the deployment workflow.

```bash
npm ci
npm run dev
```

Chinese is at `/`. English is at `/en/`. The language switch links to the same section in the other language.

```bash
npm run build
npm run preview
```

Edit the bilingual homepage in `src/components/Home.astro` and the shared profile in `src/data/site.ts`. Blog posts live in `src/content/blog/`. Pair `name.md` with `name-en.md` for an English translation. List public resources for each project individually in `#ongoing`. Check each link while signed out. An internal explainer can accompany a public summary. Omit private URLs from the source and metadata.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` (`npm ci`, `npm run build`, GitHub Pages).


The post-build [site check](scripts/check-site.mjs) validates both homepages, article routes, language links, public research links and RSS. Publish the generated `dist/` directory through Actions. The root `index.html` is a legacy placeholder.
