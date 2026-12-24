# Junxi Chen · 陈俊西

个人主页和博客的源码。线上地址仍然是 [https://chenwudao.github.io](https://chenwudao.github.io)。

原来的 Hexo 静态导出已经换成 Astro 工程。首页是个人介绍；旧博文在 `/blog`，会继续更新。

Source for the personal site and blog. The public URL stays [https://chenwudao.github.io](https://chenwudao.github.io).

## 本地开发

需要 Node.js 22。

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

- [首页](src/components/Home.astro) 同时生成中英文版本，包含研究方向、发表论文、公开项目和经历。样式位于 [home.css](src/styles/home.css)。
- [site.ts](src/data/site.ts) 维护共用的个人信息、博客导航和页面描述。
- [插画](src/assets/) 在构建时转换为 WebP。机械臂与指尖插画为示意图。
- 仅收录可公开的成果。

博客是 Markdown，放在 [`src/content/blog/`](src/content/blog/)。新增一篇时沿用现有文章的 frontmatter：`title`、`description`、`pubDate`、`lang`。文件名会成为地址，例如 `src/content/blog/my-note.md` 对应 `/blog/my-note/`。

旧文《SCUT MetaUniverse(元宇宙虚拟交互平台搭建简易教学)》在 `src/content/blog/scut-metauniverse.md`。标题、日期和正文是从原来的 Hexo 页面迁过来的。

头像文件是 [`public/avatar.jpg`](public/avatar.jpg)，来自公开的 GitHub 头像。

## 部署

推送到 `main` 之后，[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 会执行 `npm ci` 和 `npm run build`，再用 GitHub Actions 发布到 GitHub Pages。

仓库根目录的 `index.html` 只是切换完成前的说明页，不会进入构建结果。构建产物在 `dist/`，由 Actions 上传，不要把它提交进 Git。

## Local development

Node.js 22.

```bash
npm ci
npm run dev
```

Chinese is at `/`. English is at `/en/`. The language switch links to the same section in the other language.

```bash
npm run build
npm run preview
```

Edit the bilingual homepage in `src/components/Home.astro` and the shared profile in `src/data/site.ts`. Blog posts live in `src/content/blog/`.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` (`npm ci`, `npm run build`, GitHub Pages).
