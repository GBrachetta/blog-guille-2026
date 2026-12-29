// Checks that every post about to be committed has its other language.
// Reads the staged files, not the working copy, so a translation that was
// written but not added to the commit is noticed. See docs/language-pairs.md
import { execFileSync } from "node:child_process";
import { basename } from "node:path";
import { describeProblems, pairPosts } from "../src/utils/pairPosts.ts";

const git = (...args) => execFileSync("git", args, { encoding: "utf8" });

const files = git("ls-files", "-z", "src/content/posts/en", "src/content/posts/es")
  .split("\0")
  .filter(file => /(^|\/)[^_/][^/]*\.mdx?$/.test(file));

const posts = files.map(file => {
  const frontmatter = git("show", `:${file}`).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const field = name =>
    frontmatter
      .match(new RegExp(`^${name}:[ \\t]*(.*)$`, "m"))?.[1]
      .replace(/\s+#.*$/, "")
      .trim()
      .replace(/^(["'])(.*)\1$/, "$2") || undefined;
  return {
    file,
    slug: field("slug") ?? basename(file).replace(/\.mdx?$/, ""),
    locale: file.startsWith("src/content/posts/es/") ? "es" : "en",
    draft: field("draft") === "true",
    translationOf: field("translationOf"),
  };
});

const { problems } = pairPosts(posts);
if (problems.length > 0) {
  process.stderr.write(`\n${describeProblems(problems)}\n\nFix them and "git add" the files, or see docs/language-pairs.md.\n`);
  process.exitCode = 1;
}
