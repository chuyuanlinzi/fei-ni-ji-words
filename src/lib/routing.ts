import type { SitePage } from "../data/pages";
import { localeRoot, type Locale } from "../data/site";

export function localeFromLang(lang: "en" | "zh-CN"): Locale {
  return lang;
}

export function publicPath(page: SitePage): string {
  if (page.pageType === "home") {
    return localeRoot[page.locale];
  }

  return `${localeRoot[page.locale]}${page.slug}/`;
}

export function translatedPath(page: SitePage, allPages: SitePage[]) {
  const otherLang = page.locale === "en" ? "zh-CN" : "en";

  const translated = allPages.find(
    (candidate) =>
      candidate.slug === page.slug &&
      candidate.locale === otherLang,
  );

  return translated ? publicPath(translated) : null;
}
