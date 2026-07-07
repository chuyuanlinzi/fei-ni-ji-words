export type Locale = "en" | "zh-CN";

export const siteName = {
  en: "Phoenician Alphabet",
  "zh-CN": "腓尼基字母",
};

export const localeRoot = {
  en: "/",
  "zh-CN": "/zh-cn/",
} satisfies Record<Locale, string>;

export const primaryNav = {
  en: [
    { href: "/what-is-phoenician-alphabet/", label: "What is it?" },
    { href: "/alphabet/", label: "Alphabet chart" },
    { href: "/history/origins/", label: "Origins" },
    { href: "/influence/greek/", label: "Greek" },
    { href: "/faq/", label: "FAQ" },
  ],
  "zh-CN": [
    { href: "/zh-cn/what-is-phoenician-alphabet/", label: "它是什么？" },
    { href: "/zh-cn/alphabet/", label: "字母表" },
    { href: "/zh-cn/history/origins/", label: "起源" },
    { href: "/zh-cn/influence/greek/", label: "希腊关联" },
    { href: "/zh-cn/faq/", label: "常见问题" },
  ],
} satisfies Record<Locale, { href: string; label: string }[]>;
