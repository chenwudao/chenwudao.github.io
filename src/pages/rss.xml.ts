import rss from "@astrojs/rss";
import { postsFor, slugOf } from "../lib/posts";
import { profile } from "../data/site";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = await postsFor("zh");

  return rss({
    title: profile.name,
    description: "陈俊西的研究与工程笔记 · Junxi Chen’s research and engineering notes",
    site: context.site ?? profile.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${slugOf(post)}/`,
    })),
  });
}
