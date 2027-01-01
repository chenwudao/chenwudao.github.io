// Shared identity, navigation and blog translations. Homepage sections live in Home.astro.
import type { Locale } from "../lib/locale";

export type Localized = { zh: string; en: string };

export function tx(locale: Locale, value: Localized | undefined): string {
  return value?.[locale].trim() ?? "";
}

export const profile = {
  name: "Junxi Chen",
  nameZh: "陈俊西",
  githubUser: "chenwudao",
  githubUrl: "https://github.com/chenwudao",
  siteRepo: "https://github.com/chenwudao/chenwudao.github.io",
  email: "Jessewudao@outlook.com",
  site: "https://chenwudao.github.io",
  avatar: "/avatar.jpg",
  location: { zh: "广州", en: "Guangzhou" } satisfies Localized,
  affiliation: {
    zh: "华南理工大学",
    en: "South China University of Technology",
  } satisfies Localized,
  intro: {
    zh: "陈俊西，华南理工大学未来技术学院本科生。研究可信与高效的具身智能，关注视觉语言动作模型、多模态安全、视触觉操作与智能体推理。",
    en: "Junxi Chen, undergraduate at South China University of Technology. Research on trustworthy and efficient embodied intelligence, multimodal safety, visuotactile manipulation and agent reasoning.",
  } satisfies Localized,
} as const;

export const nav = [
  { href: "/#intro", label: { zh: "简介", en: "About" } },
  { href: "/#research", label: { zh: "方向", en: "Research" } },
  { href: "/#publications", label: { zh: "论文", en: "Publications" } },
  { href: "/#projects", label: { zh: "项目", en: "Projects" } },
  { href: "/#experience", label: { zh: "经历", en: "Experience" } },
  { href: "/blog/", label: { zh: "博客", en: "Blog" } },
  { href: "/#contact", label: { zh: "联系", en: "Contact" } },
] as const;

export const ui = {
  skip: { zh: "跳到正文", en: "Skip to content" },
  language: { zh: "语言", en: "Language" },
  nav: { zh: "页面", en: "Pages" },
  home: { zh: "首页", en: "Home" },
  open: { zh: "开放工作机会", en: "Open to work" },
  avatarAlt: { zh: "陈俊西的 GitHub 头像", en: "Junxi Chen’s GitHub avatar" },
  newTab: { zh: "在新标签页打开", en: "Opens in a new tab" },
  blogTitle: { zh: "博客", en: "Blog" },
  blogLead: {
    zh: "看机器人如何完成一次抓取或应对侧推，也可以动手调整评分规则，核对论文里的数字。",
    en: "Watch a robot lift an egg or recover from a push, then explore the data and scoring rules behind the results.",
  },
  posted: { zh: "发布于", en: "Posted" },
  updated: { zh: "更新于", en: "Updated" },
  writtenIn: {
    zh: "正文为英文。",
    en: "This post is available in Chinese.",
  },
  migrated: {
    zh: "本文迁自旧博客，标题、日期和正文保持原样。",
    en: "Migrated from the previous blog. The title, date, and body are unchanged.",
  },
  formerPath: { zh: "旧地址", en: "Former path" },
  relatedRepo: { zh: "相关仓库", en: "Related repository" },
  contents: { zh: "目录", en: "Contents" },
  backToBlog: { zh: "返回博客", en: "Back to the blog" },
  emptyBlog: { zh: "还没有文章。", en: "No posts yet." },
  notFoundTitle: { zh: "没有这一页", en: "Page not found" },
  notFoundBody: {
    zh: "这个地址没有对应的页面。可以回到首页或博客。",
    en: "Nothing is published at this address. You can return home or to the blog.",
  },
  source: { zh: "网站源码", en: "Site source" },
  website: { zh: "个人网站", en: "Website" },
  rss: { zh: "订阅", en: "RSS" },
  footer: {
    zh: "可信与高效的具身智能",
    en: "Trustworthy and Efficient Embodied Intelligence",
  },
} as const;
