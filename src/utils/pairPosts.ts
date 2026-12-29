/** Value of `translationOf` for a post that is meant to exist in one language. */
const NO_TRANSLATION = "none";

export type PairablePost = {
  file: string;
  slug: string;
  locale: "en" | "es";
  draft?: boolean;
  translationOf?: string;
};

/**
 * Pairs posts through the `translationOf` field of the Spanish ones, and
 * lists every post that would be published without its other language.
 *
 * Plain TypeScript without imports: the pre-commit check runs it in Node too.
 */
export function pairPosts(posts: PairablePost[]) {
  const enPosts = posts.filter(post => post.locale === "en");
  const enBySlug = new Map(enPosts.map(post => [post.slug, post]));
  const enToEs = new Map<string, string>();
  const esToEn = new Map<string, string>();
  const publishedEs = new Set<string>();
  const problems: string[] = [];

  for (const post of posts.filter(post => post.locale === "es")) {
    const { file, slug, translationOf, draft } = post;

    if (translationOf === NO_TRANSLATION) continue;
    if (!translationOf) {
      if (!draft) {
        problems.push(
          `${file}: add "translationOf" with the slug of the English post, or "${NO_TRANSLATION}" if it is only in Spanish.`
        );
      }
      continue;
    }

    const enPost = enBySlug.get(translationOf);
    if (!enPost) {
      problems.push(
        `${file}: "translationOf" is "${translationOf}", but no English post has that slug.`
      );
      continue;
    }
    if (enToEs.has(translationOf)) {
      problems.push(
        `${file}: "${translationOf}" already has a Spanish version, "${enToEs.get(translationOf)}".`
      );
      continue;
    }

    enToEs.set(translationOf, slug);
    esToEn.set(slug, translationOf);
    if (!draft) {
      publishedEs.add(translationOf);
      if (enPost.draft) {
        problems.push(
          `${file}: published, but its English version is still a draft.`
        );
      }
    }
  }

  for (const { file, slug, draft, translationOf } of enPosts) {
    if (draft || translationOf === NO_TRANSLATION) continue;
    if (publishedEs.has(slug)) continue;
    problems.push(
      enToEs.has(slug)
        ? `${file}: published, but its Spanish version is still a draft.`
        : `${file}: no Spanish version. Add one, or set "translationOf: ${NO_TRANSLATION}" if it is only in English.`
    );
  }

  return { enToEs, esToEn, problems };
}

export const describeProblems = (problems: string[]) =>
  `Posts missing a language:\n${problems.map(p => `- ${p}`).join("\n")}`;
