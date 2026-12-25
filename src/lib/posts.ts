import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "./locale";

type Post = CollectionEntry<"blog">;

// A translation shares the original slug. Legacy posts may have just one language.
export function slugOf(post: Post) {
  return post.id.replace(/-(en|zh)$/, "");
}

export async function postsFor(locale: Locale) {
  const selected = new Map<string, Post>();
  for (const post of await getCollection("blog")) {
    const slug = slugOf(post);
    const other = selected.get(slug);
    if (other?.data.lang === post.data.lang) {
      throw new Error(`Duplicate blog entry for ${slug} (${post.data.lang})`);
    }
    if (!other || post.data.lang === locale) selected.set(slug, post);
  }
  return [...selected.values()].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}
