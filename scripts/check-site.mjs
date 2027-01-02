// Validate the generated site without contacting external sites.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";

const dist = new URL("../dist/", import.meta.url);
const read = path => readFileSync(new URL(path, dist), "utf8");
const paths = new Set();
const localized = ["", "en/"];
const pathsIn = dir => readdirSync(new URL(dir, dist), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name).sort();

const slugs = pathsIn("blog/");
assert.deepEqual(pathsIn("en/blog/"), slugs, "Blog languages must share routes");
const feed = read("rss.xml");
for (const lang of localized) {
  const home = read(lang + "index.html");
  const list = read(lang + "blog/index.html");
  const credit = lang ? "(Collaboration)" : "(合作)";
  for (const name of ["WholeDex", "ForeDex", "FlowRUA"]) {
    assert.ok(home.includes(name) && !home.includes(credit) && !list.includes(credit));
  }
  for (const slug of slugs) {
    const route = lang + "blog/" + slug + "/";
    const post = read(route + "index.html");
    assert.ok(list.includes('href="/' + route + '"'), "Missing blog link to " + route);
    assert.equal((post.match(/<h1[ >]/g) ?? []).length, 1, "Check the title of " + route);
    assert.ok(post.includes('href="/' + (lang ? "" : "en/") + "blog/" + slug + '/"'), "Missing translation link on " + route);
    const source = "src/content/blog/" + slug + (lang ? "-en" : "") + ".md";
    if (existsSync(source)) {
      const title = readFileSync(source, "utf8").match(/^title:\s*"([^"]+)"/m)?.[1];
      if (title && !/[&<>]/.test(title)) {
        assert.ok(list.includes(title), "Wrong index title for " + route);
        assert.ok(post.includes(title), "Wrong article title for " + route);
      }
    }
    if (!lang) assert.ok(feed.includes("/blog/" + slug + "/"), "Missing RSS link for " + slug);
    if (["croa-evaluation", "electrotactile-thresholds", "scut-metauniverse",
         "tacbound", "runahead-g1", "vision-encoder-evaluation"].includes(slug)) {
      assert.ok(post.includes('id="demo"'), "Missing demo on " + route);
      for (const [, url] of post.matchAll(/(?:src|poster|href)="(\/media\/[^"]+)"/g)) {
        assert.ok(existsSync(new URL(url.slice(1), dist)), "Missing media " + url);
      }
    }
    if (slug === "wholedex" || slug === "foredex") {
      assert.ok(!post.includes(credit) && post.includes("Ziheng Xu"), "Missing credit on " + route);
      const repo = slug === "wholedex" ? "WholeDex" : "ForeDex";
      for (const html of [home, post]) {
        assert.ok(html.includes("https://github.com/chenwudao/" + repo));
        for (const suffix of [".mp4", ".jpg", "-framework.png"]) {
          const src = "/media/" + slug + suffix;
          assert.ok(html.includes(src) && existsSync(new URL(src.slice(1), dist)), src);
        }
      }
      assert.ok(home.includes('href="/' + route + '"'));
    }
    paths.add(route);
  }
  for (const [page, current] of [[home, lang + "index.html"], [list, lang + "blog/index.html"]]) {
    for (const [, href] of page.matchAll(/\shref="([^"]+)"/g)) {
      if ((!href.startsWith("/") && !href.startsWith("#")) || href.startsWith("//")) continue;
      const [path, hash] = href.split("#");
      const file = path ? path.slice(1) + (path.endsWith("/") ? "index.html" : "") : current;
      assert.ok(existsSync(new URL(file, dist)), "Missing page " + file);
      if (hash) assert.ok(read(file).includes('id="' + hash + '"'), "Missing section " + href);
    }
  }
  const person = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(person.knowsAbout.length, 4);
  for (const topic of person.knowsAbout) {
    assert.ok(home.includes("<h3>" + topic + "</h3>"), "Missing visible interest " + topic);
  }
  // Check each research entry independently, including which resources are public.
  const entry = id => {
    const match = home.match(new RegExp('<article[^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</article>'));
    assert.ok(match, "Missing research entry " + id);
    const html = match[1];
    assert.ok(html.includes(lang ? "First Author · Research Manuscript" : "第一作者 · 研究论文"));
    assert.doesNotMatch(html, /submitted|submission|under review|投稿|审稿|在投|openreview\.net/i);
    return html;
  };
  const robot = entry("tacbound");
  const code = "https://github.com/chenwudao/Tacbound";
  for (const path of ["", "/blob/main/demos/README.md"]) {
    assert.ok(robot.includes('href="' + code + path + '"'), "Missing public resource " + path);
  }
  const vision = entry("is-attack");
  const core = "https://github.com/chenwudao/IS-Attack";
  const explainer = "/" + lang + "blog/vision-encoder-evaluation/";
  assert.deepEqual([...vision.matchAll(/href="([^"]+)"/g)].map(m => m[1]), [explainer, core, core + "#quick-start", core + "/blob/main/docs/protocol.md", explainer]);
  assert.ok(!vision.includes("github.com/chenwudao/ISAttack"));
  assert.ok(robot.includes('href="/' + lang + 'blog/tacbound/"'));
  const g1Note = read(lang + "blog/runahead-g1/index.html");
  assert.ok(g1Note.includes("/media/g1.mp4") && !g1Note.includes("WholeDex"));
  assert.ok(g1Note.includes(lang ? "Course project" : "课程项目"));
  for (const name of ["egg.jpg", "croa.png", "wholedex.mp4", "foredex.mp4", "flowrua.gif", "is-attack.png"]) {
    assert.ok(home.includes("/media/" + name) && existsSync(new URL("media/" + name, dist)));
  }
  assert.ok(read(explainer.slice(1) + "index.html").includes("/media/is-attack.png"));
}
assert.equal((feed.match(/<item>/g) ?? []).length, slugs.length, "RSS should list each post once");
console.log("Checked both homepages, blog indexes, " + paths.size + " article routes, public research links and RSS.");
