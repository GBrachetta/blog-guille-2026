import { type CollectionEntry, getCollection } from "astro:content";
import config from "@/config";
import { getPostSlug } from "./getPostPaths";
import { getSortedPosts } from "./getSortedPosts";
import { isPostInLocale } from "./postFilter";
import { slugifyAll } from "./slugify";

type Locale = "en" | "es";

const tagSlugsEnToEs: Record<string, string> = {
  devices: "dispositivos",
  "early-music": "musica-barroca",
  "smart-home": "domotica",
  tuning: "afinacion",
  "web-development": "desarrollo-web",
  harpsichord: "clave",
  automations: "automatizaciones",
  sensors: "sensores",
  history: "historia",
  musicology: "musicologia",
  "home-assistant": "home-assistant",
  esp32: "esp32",
  software: "software",
  javascript: "javascript",
  hardware: "hardware",
  astro: "astro",
  music: "musica",
  technology: "tecnologia",
};

const tagSlugsEsToEn: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(tagSlugsEnToEs).map(([en, es]) => [es, en])
  ),
  "musica-antigua": "early-music",
};

/** Value of `translationOf` for a post that is meant to exist in one language. */
const NO_TRANSLATION = "none";

const slugOf = (post: CollectionEntry<"posts">) =>
  getPostSlug(post.id, post.filePath).replace(/^\//, "");

/**
 * Pairs posts through the `translationOf` field of the Spanish ones, and
 * lists every post that would be published without its other language.
 */
function pairPosts(posts: CollectionEntry<"posts">[]) {
  const enPosts = posts.filter(post => isPostInLocale(post, "en"));
  const enBySlug = new Map(enPosts.map(post => [slugOf(post), post]));
  const enToEs = new Map<string, string>();
  const esToEn = new Map<string, string>();
  const publishedEs = new Set<string>();
  const problems: string[] = [];

  for (const post of posts.filter(post => isPostInLocale(post, "es"))) {
    const { translationOf, draft } = post.data;
    const where = post.filePath ?? post.id;

    if (translationOf === NO_TRANSLATION) continue;
    if (!translationOf) {
      if (!draft) {
        problems.push(
          `${where}: add "translationOf" with the slug of the English post, or "${NO_TRANSLATION}" if it is only in Spanish.`
        );
      }
      continue;
    }

    const enPost = enBySlug.get(translationOf);
    if (!enPost) {
      problems.push(
        `${where}: "translationOf" is "${translationOf}", but no English post has that slug.`
      );
      continue;
    }
    if (enToEs.has(translationOf)) {
      problems.push(
        `${where}: "${translationOf}" already has a Spanish version, "${enToEs.get(translationOf)}".`
      );
      continue;
    }

    enToEs.set(translationOf, slugOf(post));
    esToEn.set(slugOf(post), translationOf);
    if (!draft) {
      publishedEs.add(translationOf);
      if (enPost.data.draft) {
        problems.push(
          `${where}: published, but its English version is still a draft.`
        );
      }
    }
  }

  for (const post of enPosts) {
    const slug = slugOf(post);
    if (post.data.draft || post.data.translationOf === NO_TRANSLATION) continue;
    if (publishedEs.has(slug)) continue;
    problems.push(
      enToEs.has(slug)
        ? `${post.filePath}: published, but its Spanish version is still a draft.`
        : `${post.filePath}: no Spanish version. Add one, or set "translationOf: ${NO_TRANSLATION}" if it is only in English.`
    );
  }

  return { enToEs, esToEn, problems };
}

let lastWarning = "";

/** Stops a build; in dev it only warns, so half-written posts can be previewed. */
function reportProblems(problems: string[]) {
  const message = problems.length
    ? `Posts missing a language:\n${problems.map(p => `- ${p}`).join("\n")}`
    : "";
  if (message && !import.meta.env.DEV) throw new Error(message);
  // eslint-disable-next-line no-console
  if (message && message !== lastWarning) console.warn(message);
  lastWarning = message;
}

async function loadSite() {
  const posts = await getCollection("posts");
  const { problems, ...pairs } = pairPosts(posts);
  reportProblems(problems);
  return {
    ...pairs,
    // Only posts that get a page in this build: no drafts or future posts
    live: { en: getSortedPosts(posts, "en"), es: getSortedPosts(posts, "es") },
  };
}

let cachedSite: ReturnType<typeof loadSite> | undefined;

/** Read once per build, but on every request in dev so edits show up. */
const getSite = () =>
  import.meta.env.DEV ? loadSite() : (cachedSite ??= loadSite());

/** English slug of a post, so both languages share one comment thread. */
export async function getCanonicalPostSlug(slug: string) {
  return (await getSite()).esToEn.get(slug) ?? slug;
}

export interface AlternateUrls {
  en: string;
  es: string;
  xDefault: string;
  enPath: string;
  esPath: string;
  /** False when the other language has no equivalent page. */
  hasTranslation: boolean;
}

/**
 * Finds the same page in the other language. When there is none, the path
 * falls back to the closest page that exists instead of a 404.
 */
export async function getAlternateUrls(
  pathname: string,
  baseUrl: string = config.site.url
): Promise<AlternateUrls> {
  const base = baseUrl.replace(/\/+$/, "");
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const isEs = normalized === "/es" || normalized.startsWith("/es/");
  const clean = isEs ? normalized.replace(/^\/es/, "") || "/" : normalized;
  const other: Locale = isEs ? "en" : "es";

  const { enToEs, esToEn, live } = await getSite();
  const pageExists = (total: number, page: string | undefined) =>
    !page || Number(page) <= Math.ceil(total / config.posts.perPage);

  // Path in the other language, without its locale prefix
  let target = clean;
  let hasTranslation = true;

  const [, section, ...rest] = clean.split("/");

  if (section === "posts" && rest.length === 1 && /^\d+$/.test(rest[0])) {
    hasTranslation = pageExists(live[other].length, rest[0]);
    if (!hasTranslation) target = "/posts";
  } else if (section === "posts" && rest.length > 0) {
    const slug = (isEs ? esToEn : enToEs).get(rest.join("/"));
    hasTranslation = live[other].some(post => slugOf(post) === slug);
    target = hasTranslation ? `/posts/${slug}` : "/posts";
  } else if (section === "tags" && rest.length > 0) {
    const [tag, page] = rest;
    const otherTag = (isEs ? tagSlugsEsToEn : tagSlugsEnToEs)[tag] ?? tag;
    const total = live[other].filter(({ data }) =>
      slugifyAll(data.tags).includes(otherTag)
    ).length;
    hasTranslation = total > 0 && pageExists(total, page);
    if (total === 0) target = "/tags";
    else
      target = `/tags/${otherTag}${page && hasTranslation ? `/${page}` : ""}`;
  }

  const toPath = (path: string, locale: Locale) =>
    `${locale === "es" ? "/es" : ""}${path === "/" ? "" : path}/`;
  const enPath = toPath(isEs ? target : clean, "en");
  const esPath = toPath(isEs ? clean : target, "es");

  return {
    en: `${base}${enPath}`,
    es: `${base}${esPath}`,
    xDefault: `${base}${enPath}`,
    enPath,
    esPath,
    hasTranslation,
  };
}
