# Language pairs

Every post is expected in English and Spanish. This page explains how the two
versions are linked and what happens when one is missing.

## Linking two posts

The Spanish post names its English version by slug. The English post needs
nothing.

```yaml
slug: bach-y-los-limites-de-la-computacion
translationOf: bach-and-the-limits-of-computation
```

For a post that is meant to exist in one language only, set
`translationOf: none` in that post, whichever language it is in.

`npm run new-post` fills the field in. Pages CMS shows it as an optional field.

## What is checked

The rules live in `src/utils/pairPosts.ts`. The site build and the pre-commit
hook both use them. They report:

- a published Spanish post without `translationOf`
- a `translationOf` that matches no English post
- two Spanish posts that name the same English post
- a published post whose other version is missing or still a draft

Any of these stops `npm run build` with the message
`Posts missing a language:` and the list of files. `npm run dev` only prints the
list as a warning, so unfinished posts can be previewed.

"Published" means `draft` is not `true`. A pair with different publication dates
is allowed and is not reported.

## How a problem is noticed

1. `git commit` is refused. The hook in `.githooks/pre-commit` runs
   `scripts/check-languages.mjs`, which reads the staged files. A translation
   that exists but was not added with `git add` is therefore reported.
2. `npm run build` fails locally.
3. After a push to `master`, the CI workflow (`.github/workflows/ci.yml`) fails.
   GitHub emails the person who pushed, depending on their notification settings.
4. The Netlify build fails too, and the site stays on the last good version.

The hook is switched on by `npm install`, through the `prepare` script, which sets
`core.hooksPath` to `.githooks` for this repository. Run the check by hand with
`npm run check-languages`. `git commit --no-verify` skips the hook, and so do
posts created on GitHub or in Pages CMS. The later steps still cover those.

## Links on the site

`getAlternateUrls()` is async and is used by `Layout.astro` (hreflang tags) and
`Socials.astro` (language switcher). It only links to pages that exist in the
current build. When there is no equivalent page:

- a post goes to the post list of the other language
- a tag goes to the tag list, or to the first page of that tag
- a list page that does not exist goes to the first page of the list
- hreflang tags are left out

`getCanonicalPostSlug()` is used by `Comments.astro`. It returns the English
slug, so both versions share one Remark42 thread. Changing `translationOf` on a
post that already has comments moves it to another thread.

## Tags

Tags are still paired by hand, in `tagSlugsEnToEs` in the same file. A missing
tag pair does not stop the build. If the other language has no tag with the same
slug, the switcher goes to its tag list.

## Background

Until 29 December 2026 the post pairs were a hand-kept list in
`getAlternateUrls.ts`. The Bach post of 13 December was never added to it, and
its Spanish version was still a draft, so the language switcher led to a 404.
