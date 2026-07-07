import { getAllPages, getPagesByLocale, getRelatedPages, type SitePage } from "../data/pages";
import type { Locale } from "../data/site";
import { publicPath } from "./routing";

export type ContentEntry = SitePage;

export async function getGuidesByLocale(locale: Locale) {
  return getPagesByLocale(locale).filter((page) => page.pageType !== "letter");
}

export async function getLettersByLocale(locale: Locale) {
  return getPagesByLocale(locale).filter((page) => page.pageType === "letter");
}

export async function getAllContent() {
  return getAllPages();
}

export function resolveRelatedEntries(entry: ContentEntry) {
  return getRelatedPages(entry).map((candidate) => ({
    href: publicPath(candidate),
    title: candidate.title,
  }));
}
