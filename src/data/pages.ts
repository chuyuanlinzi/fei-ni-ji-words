import { localeRoot, type Locale } from "./site";

export type PageType =
  | "home"
  | "overview"
  | "chart"
  | "history"
  | "influence"
  | "faq"
  | "references"
  | "resources"
  | "letter";

export interface LetterDetails {
  name: string;
  transliteration: string;
  sound: string;
  descendants: string[];
  significance: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SitePage {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  h1: string;
  section: string;
  pageType: PageType;
  order: number;
  related: string[];
  bodyHtml: string;
  letterDetails?: LetterDetails;
  faqItems?: FaqItem[];
}

function buildPath(locale: Locale, slug: string) {
  if (!slug) {
    return localeRoot[locale];
  }

  return `${localeRoot[locale]}${slug}/`;
}

export const sitePages: SitePage[] = [
  {
    locale: "en",
    slug: "",
    title: "Phoenician Alphabet: Origins, Letters, and Legacy",
    description:
      "Explore the Phoenician alphabet, its 22 letters, its origins, and its influence on Greek, Latin, Hebrew, and other later writing systems.",
    h1: "The Phoenician Alphabet",
    section: "Overview",
    pageType: "home",
    order: 1,
    related: [
      "what-is-phoenician-alphabet",
      "alphabet",
      "influence/greek",
      "influence/latin",
      "history/origins",
      "faq",
    ],
    bodyHtml: `<p>The Phoenician alphabet was one of the most influential writing systems in history. Its letters helped shape the Greek alphabet, the Latin alphabet, Hebrew, and other later scripts. This site offers a clear guide to its origins, structure, individual letters, and long historical legacy.</p>
<h2>Why the Phoenician Alphabet Matters</h2>
<p>It matters because it sits near the center of a long historical chain. Instead of treating it as a mythic beginning for all writing, this site explains what it was, how it worked, and why it became so influential.</p>
<h2>High-Intent Entry Points</h2>
<ul>
  <li><a href="/what-is-phoenician-alphabet/">What is the Phoenician alphabet?</a></li>
  <li><a href="/history/abjad/">Was the Phoenician alphabet an abjad?</a></li>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
  <li><a href="/compare/phoenician-vs-latin/">Phoenician vs Latin</a></li>
</ul>
<h2>Start with the Core Guides</h2>
<ul>
  <li><a href="/what-is-phoenician-alphabet/">What Is the Phoenician Alphabet?</a></li>
  <li><a href="/alphabet/">Phoenician Alphabet Chart</a></li>
  <li><a href="/history/origins/">Origins of the Phoenician Alphabet</a></li>
  <li><a href="/influence/greek/">How the Phoenician Alphabet Influenced Greek</a></li>
</ul>`,
  },
  {
    locale: "en",
    slug: "what-is-phoenician-alphabet",
    title: "What Is the Phoenician Alphabet? Origins, Structure, and Legacy",
    description:
      "Learn what the Phoenician alphabet was, how it worked, where it came from, and why it became one of the most influential writing systems in history.",
    h1: "What Is the Phoenician Alphabet?",
    section: "Overview",
    pageType: "overview",
    order: 2,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/names",
      "history/origins",
      "history/abjad",
      "history/writing-system",
      "influence/greek",
      "influence/latin",
      "influence/hebrew",
      "faq",
      "references",
    ],
    bodyHtml: `<p>The Phoenician alphabet was an ancient consonantal writing system used in the eastern Mediterranean. It is important not only because of its own historical role, but because it helped influence several later alphabets, including Greek and, indirectly, Latin. To understand why it matters, you need to look at its structure, its historical setting, and its descendants.</p>
<h2>A Short Definition</h2>
<p>The Phoenician alphabet is usually described as a 22-letter consonantal writing system. It belonged to the ancient eastern Mediterranean world and became historically important through both use and transmission.</p>
<h2>Best Follow-Up Pages</h2>
<ul>
  <li><a href="/history/abjad/">Abjad classification</a></li>
  <li><a href="/history/timeline/">Timeline</a></li>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
  <li><a href="/compare/phoenician-vs-hebrew/">Phoenician vs Hebrew</a></li>
</ul>
<h2>Where the Phoenician Alphabet Came From</h2>
<p>Its emergence belongs to the longer history of writing in the ancient Levant. The system did not appear in isolation, and its background matters for understanding how it later spread.</p>
<h2>How the System Was Structured</h2>
<p>The system is often explained through its consonantal focus, its sequence of letters, and its practical writing habits. Those features help explain both its strengths and its later adaptations.</p>
<h2>Why It Became So Influential</h2>
<p>Its importance comes from the way later traditions reused, reshaped, and transmitted its letter system. That legacy is especially visible in Greek and later Latin alphabet history.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet",
    title: "Phoenician Alphabet Chart: 22 Letters and Their Descendants",
    description:
      "See the 22 letters of the Phoenician alphabet in one chart, with names, transliterations, and links to their later descendants and related pages.",
    h1: "Phoenician Alphabet Chart",
    section: "Chart",
    pageType: "chart",
    order: 3,
    related: [
      "what-is-phoenician-alphabet",
      "alphabet/order",
      "alphabet/names",
      "alphabet/aleph",
      "alphabet/beth",
      "alphabet/gimel",
      "influence/greek",
      "references",
    ],
    bodyHtml: `<p>The Phoenician alphabet is traditionally presented as a sequence of 22 letters. This chart gives you a structured overview of those letters, along with their names, common transliterations, and links to related historical developments. If you want a quick reference point before exploring the details, this is the place to start.</p>
<h2>The 22 Letters at a Glance</h2>
<p>The full sequence matters because the alphabet works as a system rather than a loose set of symbols. This page acts as a reference surface and a navigation hub for deeper reading.</p>
<h2>Jump to High-Value Pages</h2>
<ul>
  <li><a href="/alphabet/order/">Alphabet order</a></li>
  <li><a href="/alphabet/names/">Letter names</a></li>
  <li><a href="/alphabet/pronunciation/">Pronunciation</a></li>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
</ul>
<h2>Letters with Detailed Pages</h2>
<ul>
  <li><a href="/alphabet/aleph/">Aleph</a></li>
  <li><a href="/alphabet/dalet/">Dalet</a></li>
  <li><a href="/alphabet/beth/">Beth</a></li>
  <li><a href="/alphabet/gimel/">Gimel</a></li>
  <li><a href="/alphabet/he/">He</a></li>
  <li><a href="/alphabet/waw/">Waw</a></li>
  <li><a href="/alphabet/zayin/">Zayin</a></li>
</ul>
<h2>How to Read This Chart</h2>
<p>The chart is an entry point, not the full story of each letter. It is most useful when read together with the history and influence guides.</p>`,
  },
  {
    locale: "en",
    slug: "influence/greek",
    title: "How the Phoenician Alphabet Influenced Greek",
    description:
      "Trace how Phoenician letters were adapted into the Greek alphabet, and see why this transition shaped the history of writing in the Mediterranean.",
    h1: "How the Phoenician Alphabet Influenced Greek",
    section: "Influence",
    pageType: "influence",
    order: 4,
    related: [
      "what-is-phoenician-alphabet",
      "history/origins",
      "history/abjad",
      "alphabet/aleph",
      "alphabet/beth",
      "alphabet/gimel",
      "influence/hebrew",
      "references",
    ],
    bodyHtml: `<p>The Greek alphabet did not appear in isolation. It emerged through the adaptation of earlier alphabetic traditions, especially the Phoenician one. Understanding that transition helps explain how certain Phoenician letters were reused, reshaped, or reassigned as the Greek writing system developed.</p>
<h2>Why Greek Borrowed from Phoenician</h2>
<p>Greek adoption belongs to a broader history of contact, exchange, and adaptation. The relationship matters because it turns abstract alphabet history into a visible chain.</p>
<h2>Related Comparisons</h2>
<ul>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
  <li><a href="/compare/phoenician-vs-latin/">Phoenician vs Latin</a></li>
  <li><a href="/compare/phoenician-vs-hebrew/">Phoenician vs Hebrew</a></li>
</ul>
<h2>What Changed in the Adaptation</h2>
<p>The Greek system did not simply copy Phoenician forms. It reworked letter functions and eventually supported a different kind of alphabetic representation.</p>
<h2>Key Letter Examples</h2>
<ul>
  <li><a href="/alphabet/aleph/">Aleph and Alpha</a></li>
  <li><a href="/alphabet/beth/">Beth and Beta</a></li>
  <li><a href="/alphabet/gimel/">Gimel and Gamma</a></li>
</ul>`,
  },
  {
    locale: "en",
    slug: "influence/latin",
    title: "How the Phoenician Alphabet Influenced Latin",
    description:
      "Learn how the Phoenician alphabet influenced the Greek and then Latin traditions, helping shape the letterforms behind the modern alphabet.",
    h1: "How the Phoenician Alphabet Influenced Latin",
    section: "Influence",
    pageType: "influence",
    order: 5,
    related: ["influence/greek", "alphabet/aleph", "alphabet/beth", "references"],
    bodyHtml: `<p>The modern Latin alphabet did not descend directly from Phoenician in a single step. Instead, Phoenician influenced Greek and related alphabetic traditions, which in turn shaped the writing systems behind Latin letterforms. Tracing that chain makes the history of familiar letters like A and B much easier to understand.</p>
<h2>The Path from Phoenician to Latin</h2>
<p>The relation is historically real, but it is indirect. That is exactly why this page matters: it turns a popular oversimplification into a clearer, more accurate chain.</p>`,
  },
  {
    locale: "en",
    slug: "influence/hebrew",
    title: "How the Phoenician Alphabet Influenced Hebrew",
    description:
      "Learn how the Phoenician alphabet relates to the history of Hebrew writing, and where continuity and divergence matter most.",
    h1: "How the Phoenician Alphabet Influenced Hebrew",
    section: "Influence",
    pageType: "influence",
    order: 6,
    related: [
      "what-is-phoenician-alphabet",
      "history/origins",
      "history/abjad",
      "alphabet/aleph",
      "references",
    ],
    bodyHtml: `<p>The relationship between Phoenician and Hebrew matters because it shows continuity inside the Semitic alphabetic world, not only influence across to Greek and Latin. Readers often know that Hebrew letters look historically related, but they need a page that explains that relationship without flattening the differences between scripts, historical stages, and writing traditions.</p>
<h2>Why the Phoenician-Hebrew Connection Matters</h2>
<p>This topic clarifies that alphabet history does not move only westward toward Greek and Latin. It also develops within neighboring Semitic traditions, where Phoenician and Hebrew share deeper structural and historical links.</p>
<h2>Related Reading</h2>
<ul>
  <li><a href="/compare/phoenician-vs-hebrew/">Phoenician vs Hebrew</a></li>
  <li><a href="/history/abjad/">Abjad classification</a></li>
  <li><a href="/alphabet/aleph/">Aleph</a></li>
</ul>
<h2>What Carries Over</h2>
<p>Letter order, consonantal logic, and several familiar letter names show why the Phoenician tradition matters for Hebrew history. Aleph is one of the clearest examples of this continuity.</p>
<h2>What Still Changes</h2>
      <p>The Hebrew script tradition is not just Phoenician frozen in place. Over time, letter forms, scribal practice, and historical identity diverged.</p>`,
  },
  {
    locale: "en",
    slug: "compare/phoenician-vs-greek",
    title: "Phoenician vs Greek: What Changed and What Stayed the Same",
    description:
      "Compare Phoenician and Greek alphabet history to see where continuity ends and adaptation begins.",
    h1: "Phoenician vs Greek",
    section: "Comparison",
    pageType: "overview",
    order: 7,
    related: [
      "influence/greek",
      "history/origins",
      "history/timeline",
      "alphabet/aleph",
      "alphabet/beth",
      "references",
    ],
    bodyHtml: `<p>Searchers often want a direct comparison: Phoenician vs Greek. That intent is useful because it forces the history to stay concrete. This page compares the two scripts at the level of continuity, adaptation, and historical function, without pretending they are identical or unrelated.</p>
<h2>What Stayed Similar</h2>
<p>The sequence of letter names, the reuse of signs, and the broad transmission path all show visible continuity.</p>
<h2>Companion Pages</h2>
<ul>
  <li><a href="/influence/greek/">Influence on Greek</a></li>
  <li><a href="/alphabet/aleph/">Aleph</a></li>
  <li><a href="/alphabet/beth/">Beth</a></li>
</ul>
<h2>What Changed</h2>
<p>Greek adapted the Phoenician system to its own needs, especially in how sounds were represented and how the script functioned in practice.</p>
<h2>Where to Read Next</h2>
<p>Use this page together with the Greek influence page and the letter pages for Aleph, Beth, and Gimel.</p>`,
  },
  {
    locale: "en",
    slug: "history/origins",
    title: "Origins of the Phoenician Alphabet",
    description:
      "Discover where the Phoenician alphabet came from, how it emerged in the ancient Levant, and why it spread so widely across the region.",
    h1: "Origins of the Phoenician Alphabet",
    section: "History",
    pageType: "history",
    order: 6,
    related: [
      "what-is-phoenician-alphabet",
      "history/abjad",
      "history/timeline",
      "history/writing-system",
      "history/right-to-left",
      "influence/greek",
      "compare/phoenician-vs-greek",
      "references",
    ],
    bodyHtml: `<p>The Phoenician alphabet emerged within the broader history of writing in the ancient Levant. It did not come from nowhere, and it was not simply the first version of every later alphabet. To understand its origins, we need to place it in the context of earlier scripts, regional exchange, and the practical needs of the societies that used it.</p>
<h2>The Historical Setting</h2>
<p>The ancient Levant provided the social and geographic context in which the system emerged. This page focuses on that setting rather than on later adaptations.</p>
<h2>Read Next</h2>
<ul>
  <li><a href="/history/timeline/">Timeline</a></li>
  <li><a href="/history/abjad/">Abjad classification</a></li>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
</ul>
<h2>Why the Phoenician Alphabet Emerged</h2>
<p>Its emergence is tied to practical writing needs and historical continuity. That combination helps explain why it was both usable and transmissible.</p>`,
  },
  {
    locale: "en",
    slug: "history/abjad",
    title: "Was the Phoenician Alphabet an Abjad?",
    description:
      "Understand why the Phoenician alphabet is often described as an abjad, and what that means for the history of writing systems.",
    h1: "Was the Phoenician Alphabet an Abjad?",
    section: "History",
    pageType: "history",
    order: 7,
    related: [
      "what-is-phoenician-alphabet",
      "history/writing-system",
      "history/origins",
      "influence/hebrew",
      "references",
    ],
    bodyHtml: `<p>One of the most common educational search questions about Phoenician is whether it counts as an alphabet or an abjad. That question matters because the label shapes how people compare Phoenician with later Greek, Hebrew, Arabic, and Latin writing systems. This page keeps the focus narrow: what the term abjad means, why Phoenician is often described that way, and what that classification clarifies.</p>
<h2>What an Abjad Is</h2>
<p>An abjad is usually described as a writing system that records consonants more systematically than vowels. That makes it a useful category for understanding Phoenician and several related Semitic scripts.</p>
<h2>Why Phoenician Fits the Category</h2>
<p>Phoenician is historically important because it makes the consonantal logic of the system especially visible. That is why the term helps readers understand how the writing system worked.</p>
<h2>Why the Label Still Needs Care</h2>
<p>The point is not to trap the script in a modern category, but to explain its structural logic more clearly than a vague phrase like “ancient alphabet” can do.</p>`,
  },
  {
    locale: "en",
    slug: "history/timeline",
    title: "Phoenician Alphabet Timeline: Origins, Spread, and Later Influence",
    description:
      "Follow the Phoenician alphabet across a simple timeline from emergence to later influence on Greek, Latin, and Hebrew traditions.",
    h1: "Phoenician Alphabet Timeline",
    section: "History",
    pageType: "history",
    order: 8,
    related: [
      "history/origins",
      "history/abjad",
      "history/writing-system",
      "history/right-to-left",
      "influence/greek",
      "compare/phoenician-vs-greek",
    ],
    bodyHtml: `<p>Timeline searches are common because readers want a compact historical sequence, not a broad essay. This page gives a clean ordering of the Phoenician alphabet's development, spread, and later influence. It is deliberately narrow so it can satisfy that intent without replacing the deeper history pages.</p>
<h2>Origins</h2>
<p>The system emerges in the ancient Levant and becomes historically visible as a practical consonantal script.</p>
<h2>Spread</h2>
<p>It spreads through regional contact and adoption, especially into Greek contexts.</p>
<h2>Later Influence</h2>
<p>Its legacy persists in the alphabet traditions that follow, including Greek, Latin, and Hebrew-related history.</p>`,
  },
  {
    locale: "en",
    slug: "history/right-to-left",
    title: "Did the Phoenician Alphabet Write Right to Left?",
    description:
      "Learn whether Phoenician was written right to left, why that matters, and how writing direction fits the script's history.",
    h1: "Did the Phoenician Alphabet Write Right to Left?",
    section: "History",
    pageType: "history",
    order: 9,
    related: [
      "history/writing-system",
      "history/origins",
      "alphabet/order",
      "compare/phoenician-vs-greek",
      "references",
    ],
    bodyHtml: `<p>Writing direction is one of the fastest ways readers ask about script history. For Phoenician, the short answer is yes: it was typically written right to left. The useful question is why that matters and what it tells us about the script's place in the ancient world.</p>
<h2>Why Direction Matters</h2>
<p>Direction is part of how scribal practice, tools, and tradition work together. It also helps explain why later scripts may preserve or alter directional habits.</p>
<h2>How to Read Phoenician Direction</h2>
<p>This page keeps the focus on historical writing direction rather than on every possible epigraphic exception.</p>`,
  },
  {
    locale: "en",
    slug: "history/writing-system",
    title: "How the Phoenician Writing System Worked",
    description:
      "Understand how the Phoenician writing system worked, including its consonantal structure, writing direction, and the principles behind its letter system.",
    h1: "How the Phoenician Writing System Worked",
    section: "History",
    pageType: "history",
    order: 8,
    related: [
      "what-is-phoenician-alphabet",
      "history/abjad",
      "history/origins",
      "history/right-to-left",
      "influence/greek",
      "alphabet",
      "references",
    ],
    bodyHtml: `<p>The Phoenician writing system worked differently from the modern alphabet most readers use today. It is usually described as a consonantal alphabet, meaning that consonants were written more consistently than vowels. Looking at how the system functioned helps explain both its strengths and its influence on later scripts.</p>
<h2>What Type of Writing System It Was</h2>
<p>This page focuses on the logic of the system itself: what was written, how it was structured, and why that structure mattered historically.</p>
<h2>Why the System Was Effective</h2>
<p>Its historical influence is easier to understand once you see why the system was practical, portable, and adaptable in use.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/order",
    title: "Phoenician Alphabet Order: The Sequence of the 22 Letters",
    description:
      "See the order of the Phoenician alphabet, why the 22-letter sequence matters, and how it connects to later alphabet traditions.",
    h1: "Phoenician Alphabet Order",
    section: "Chart",
    pageType: "chart",
    order: 9,
    related: [
      "alphabet",
      "alphabet/names",
      "alphabet/aleph",
      "alphabet/beth",
      "alphabet/gimel",
      "compare/phoenician-vs-greek",
      "references",
    ],
    bodyHtml: `<p>Many readers are not looking for a broad history first. They are looking for the order of the Phoenician alphabet itself: which letters come first, how many there are, and why the sequence matters. This page exists for that search intent. It focuses on the 22-letter order as an ordered system rather than as a general overview of Phoenician history.</p>
<h2>Why Letter Order Matters</h2>
<p>Alphabet order is part of how the system was transmitted and remembered. It also helps explain why later traditions preserve recognisable sequences even when letter forms and functions change.</p>
<h2>The Opening Sequence</h2>
<p>Aleph, Beth, and Gimel remain the most familiar starting point for understanding the order. Their later descendants in Greek and other scripts make the sequence easier to recognize.</p>
<h2>Use This Page with the Main Chart</h2>
<p>If you need the broader reference view, move from this focused order page back to the main chart and the letter-name guide.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/names",
    title: "Phoenician Letter Names: Aleph, Beth, Gimel, and the 22-Letter Tradition",
    description:
      "Learn the names of Phoenician letters, why those names matter, and how they relate to the wider history of alphabet transmission.",
    h1: "Phoenician Letter Names",
    section: "Chart",
    pageType: "chart",
    order: 10,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/aleph",
      "alphabet/beth",
      "alphabet/gimel",
      "alphabet/pronunciation",
      "references",
    ],
    bodyHtml: `<p>Phoenician letter names are often the bridge between abstract chart pages and the deeper history of alphabet transmission. Readers searching for Aleph, Beth, and Gimel are usually trying to understand both the names themselves and why those names echo through later traditions. This page therefore focuses on the naming layer of the alphabet.</p>
<h2>Why the Names Matter</h2>
<p>Letter names help make the alphabet memorable, but they also preserve historical continuity. They are one reason the Phoenician system remains legible in later alphabet histories.</p>
<h2>The Best-Known Examples</h2>
<p>Aleph, Beth, and Gimel are the clearest entry points because they connect directly to Alpha, Beta, and Gamma in later discussions of alphabet history.</p>
<h2>Names and Order Work Together</h2>
<p>This page is best paired with the dedicated page on letter order, since names become more meaningful when seen inside the full sequence.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/pronunciation",
    title: "Phoenician Alphabet Pronunciation: Sounds, Values, and Reconstructed Readings",
    description:
      "Understand Phoenician alphabet pronunciation, how the letter sounds are reconstructed, and why pronunciation differs from modern alphabets.",
    h1: "Phoenician Alphabet Pronunciation",
    section: "Chart",
    pageType: "chart",
    order: 11,
    related: [
      "alphabet",
      "alphabet/names",
      "alphabet/aleph",
      "alphabet/beth",
      "alphabet/gimel",
      "history/writing-system",
    ],
    bodyHtml: `<p>Pronunciation is another common search intent: people want to know how Phoenician letters may have sounded and how scholars reconstruct those values. This page keeps the subject narrow by focusing on pronunciation, not on every broader question about the alphabet.</p>
<h2>Why Pronunciation Is Reconstructed</h2>
<p>We do not hear Phoenician directly from the ancient world, so pronunciation is inferred from comparative evidence, later traditions, and historical linguistics.</p>
<h2>Three Useful Examples</h2>
<p>Aleph, Beth, and Gimel show how letter names, sounds, and later descendants can be discussed together.</p>`,
  },
  {
    locale: "en",
    slug: "faq",
    title: "Phoenician Alphabet FAQ: Common Questions Answered",
    description:
      "Find answers to common questions about the Phoenician alphabet, including whether it was the first alphabet and how it relates to Greek and Hebrew.",
    h1: "Phoenician Alphabet FAQ",
    section: "FAQ",
    pageType: "faq",
    order: 12,
    related: [
      "what-is-phoenician-alphabet",
      "alphabet",
      "history/origins",
      "influence/greek",
      "references",
    ],
    faqItems: [
      {
        question: "Was Phoenician the first alphabet?",
        answer:
          "Not in any simple absolute sense. It belongs to a longer history of alphabetic development in the ancient Near East.",
      },
      {
        question: "Did the Phoenician alphabet influence Greek and Latin?",
        answer:
          "Yes. Greek adapted Phoenician letters, and Latin belongs to a later transmission chain shaped through Greek and related traditions.",
      },
    ],
    bodyHtml: `<p>Many people first encounter the Phoenician alphabet through broad claims: that it was the first alphabet, that it created all later letters, or that it explains the entire history of writing. The reality is more precise and more interesting. This FAQ answers some of the most common questions in a clear and careful way.</p>
<h2>Was Phoenician the First Alphabet?</h2>
<p>No short answer is enough without historical context. The useful response is that Phoenician belongs to a longer and more complex history of writing.</p>
<h2>Did It Influence Greek and Latin?</h2>
<p>Yes, but not through a simplistic one-step story. Those relationships are best understood as historical chains of adaptation.</p>`,
  },
  {
    locale: "en",
    slug: "references",
    title: "References for the Phoenician Alphabet",
    description:
      "Browse references, source materials, and further reading on the Phoenician alphabet, its history, and its influence on later writing systems.",
    h1: "References and Further Reading",
    section: "References",
    pageType: "references",
    order: 13,
    related: [
      "what-is-phoenician-alphabet",
      "history/origins",
      "history/writing-system",
      "influence/greek",
      "influence/latin",
    ],
    bodyHtml: `<p>A subject like the Phoenician alphabet is easy to oversimplify. This reference page brings together useful sources, background reading, and materials for further study, so readers can trace the evidence behind the explanations on this site and continue exploring the topic in more depth.</p>
<h2>Introductory References</h2>
<p>Start with broad overviews that establish the historical and structural background before moving into specialized studies.</p>
<h2>Historical and Comparative Reading</h2>
<p>Use comparative sources to understand why Greek, Latin, and related traditions cannot be reduced to a single direct-descent story.</p>
<ul>
  <li>Joseph Naveh, <em>Early History of the Alphabet</em></li>
  <li>Frank Moore Cross, studies on Northwest Semitic scripts</li>
  <li>World History Encyclopedia overview articles for starter context</li>
</ul>`,
  },
  {
    locale: "en",
    slug: "resources",
    title: "Phoenician Alphabet Resource Hub",
    description:
      "A compact hub for references, timeline pages, comparison pages, and other entry points that are easy to cite and share.",
    h1: "Phoenician Alphabet Resource Hub",
    section: "Resources",
    pageType: "resources",
    order: 14,
    related: [
      "references",
      "history/timeline",
      "compare/phoenician-vs-greek",
      "compare/phoenician-vs-hebrew",
      "compare/phoenician-vs-latin",
    ],
    bodyHtml: `<p>This resource hub exists for readers who want a citation-friendly place to start. It gathers the most useful pages on this site into one short list so teachers, writers, and researchers can link to a single stable hub instead of picking from the full archive.</p>
<h2>Reference Hub</h2>
<ul>
  <li><a href="/references/">References and further reading</a></li>
  <li><a href="/history/timeline/">Phoenician alphabet timeline</a></li>
  <li><a href="/compare/phoenician-vs-greek/">Phoenician vs Greek</a></li>
  <li><a href="/compare/phoenician-vs-hebrew/">Phoenician vs Hebrew</a></li>
  <li><a href="/compare/phoenician-vs-latin/">Phoenician vs Latin</a></li>
</ul>
<h2>How to Use This Page</h2>
<p>Link to this page when you need a compact handoff point. Link to the other pages when you need a topic-specific answer.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/aleph",
    title: "Aleph in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Learn about Aleph in the Phoenician alphabet, including its form, sound value, historical role, and later influence on related alphabets.",
    h1: "Aleph in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 101,
    related: [
      "alphabet",
      "what-is-phoenician-alphabet",
      "influence/greek",
      "influence/latin",
      "references",
    ],
    letterDetails: {
      name: "Aleph",
      transliteration: "ʾ / Aleph",
      sound: "Glottal stop in Semitic reconstruction",
      descendants: ["Greek Alpha", "Latin A", "Hebrew Alef"],
      significance:
        "Aleph shows how an early Phoenician sign could be repurposed and reinterpreted across later alphabets.",
    },
    bodyHtml: `<p>Aleph is one of the best-known letters in the Phoenician alphabet because of its long historical afterlife. It stands near the beginning of the alphabetic sequence and is often discussed in relation to later forms such as Greek alpha. Studying Aleph offers a concrete way to see how one ancient letter could change across languages and scripts.</p>
<h2>What Aleph Is</h2>
<p>Aleph is important not only as a letter name, but as a visible bridge between the Phoenician system and later alphabetic traditions.</p>
<h2>Aleph in Later Alphabets</h2>
<p>Its best-known comparative case is its relationship to Greek alpha and the longer chain of later alphabet history.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/beth",
    title: "Beth in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Explore Beth in the Phoenician alphabet, including its name, sound, shape, and how it connects to later letters in other writing systems.",
    h1: "Beth in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 102,
    related: [
      "alphabet",
      "what-is-phoenician-alphabet",
      "influence/greek",
      "references",
    ],
    letterDetails: {
      name: "Beth",
      transliteration: "b / Beth",
      sound: "Voiced bilabial stop",
      descendants: ["Greek Beta", "Latin B", "Hebrew Bet"],
      significance:
        "Beth is a compact example of how names, sounds, and shapes travel together but still change in transmission.",
    },
    bodyHtml: `<p>Beth is an early letter in the Phoenician alphabet and an important part of the larger history of alphabetic writing. Like other Phoenician letters, it has both a local historical role and a wider legacy in later scripts. Looking closely at Beth helps clarify how letter names, sounds, and forms could travel across traditions.</p>
<h2>What Beth Is</h2>
<p>Beth deserves its own page because it turns the abstract idea of alphabetic transmission into a concrete historical case.</p>
<h2>Beth in Later Alphabets</h2>
<p>Its relation to Greek beta and later alphabetic traditions makes it a useful example of continuity and adaptation.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/gimel",
    title: "Gimel in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Discover Gimel in the Phoenician alphabet, including its sound, historical development, and place in the wider story of alphabetic writing.",
    h1: "Gimel in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 103,
    related: [
      "alphabet",
      "what-is-phoenician-alphabet",
      "influence/greek",
      "references",
    ],
    letterDetails: {
      name: "Gimel",
      transliteration: "g / Gimel",
      sound: "Voiced velar stop",
      descendants: ["Greek Gamma", "Latin C/G lineages", "Hebrew Gimel"],
      significance:
        "Gimel helps connect Phoenician letter history to the branching and reshaping that happened in later scripts.",
    },
    bodyHtml: `<p>Gimel is one of the 22 letters of the Phoenician alphabet and part of the broader story of how alphabetic systems spread and changed over time. Its history is useful not because it stands alone, but because it helps show how individual letters were preserved, adapted, or transformed in later traditions.</p>
<h2>What Gimel Is</h2>
<p>Gimel helps readers see how a single Phoenician letter fits into the wider chain of alphabet history.</p>
<h2>Gimel in Later Alphabets</h2>
<p>Its relationship to Greek gamma offers one of the clearest examples of how letter histories travel across systems.</p>`,
  },
  {
    locale: "zh-CN",
    slug: "",
    title: "腓尼基字母：起源、字母表与历史影响",
    description:
      "系统了解腓尼基字母的 22 个字母、历史起源、书写特点，以及它对希腊字母、拉丁字母等后世文字系统的深远影响。",
    h1: "腓尼基字母",
    section: "总览",
    pageType: "home",
    order: 1,
    related: [
      "what-is-phoenician-alphabet",
      "alphabet",
      "influence/greek",
      "influence/latin",
      "history/origins",
      "faq",
    ],
    bodyHtml: `<p>腓尼基字母是世界文字史上最有影响力的字母系统之一。它不仅属于古代地中海东部的历史，也深刻影响了希腊字母、拉丁字母、希伯来字母等后世书写传统。这个网站将从起源、结构、字母细节与历史影响几个层面，系统介绍腓尼基字母。</p>
<h2>为什么腓尼基字母重要</h2>
<p>它的重要性不在于被神化为一切文字的单一起点，而在于它处在多个后世字母传统的重要链路中。理解它，有助于理解整个字母史的演化方式。</p>
<h2>从这里开始</h2>
<ul>
  <li><a href="/zh-cn/what-is-phoenician-alphabet/">什么是腓尼基字母？</a></li>
  <li><a href="/zh-cn/alphabet/">腓尼基字母表</a></li>
  <li><a href="/zh-cn/history/origins/">腓尼基字母的起源</a></li>
  <li><a href="/zh-cn/influence/greek/">腓尼基字母如何影响希腊字母</a></li>
</ul>`,
  },
  {
    locale: "zh-CN",
    slug: "what-is-phoenician-alphabet",
    title: "什么是腓尼基字母？起源、结构与历史地位",
    description:
      "了解腓尼基字母是什么、它如何运作、它起源于何处，以及它为何成为世界文字史上最重要的字母系统之一。",
    h1: "什么是腓尼基字母？",
    section: "总览",
    pageType: "overview",
    order: 2,
    related: [
      "alphabet",
      "history/origins",
      "influence/greek",
      "influence/latin",
      "faq",
      "references",
    ],
    bodyHtml: `<p>腓尼基字母是一种古代的辅音字母书写系统，曾在地中海东部地区广泛使用。它的重要性不仅在于自身的历史地位，更在于它对后世多个字母系统产生了深远影响。理解腓尼基字母，需要同时看它的结构、历史环境与后续演化。</p>
<h2>简要定义</h2>
<p>腓尼基字母通常被解释为一个由 22 个字母构成的辅音字母系统。它属于古代地中海东部的书写传统，并通过传播与改造影响了多个后续系统。</p>
<h2>它从何而来</h2>
<p>它的出现要放在更长的古代书写史中理解。只有把它放回真实历史背景里，才能理解它为什么会形成并扩散。</p>
<h2>它如何运作</h2>
<p>它的结构特征包括字母序列、辅音书写方式以及具体的书写实践。这些特征共同决定了它的历史影响力。</p>
<h2>它为何如此重要</h2>
<p>它的重要性体现在后来的传统如何重新使用并改造它的字母系统，尤其是在希腊字母和拉丁字母的发展链条中。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "alphabet",
    title: "腓尼基字母表：22 个字母总览与后世演化",
    description:
      "查看腓尼基字母的 22 个字母总表，包括名称、转写方式，以及它们与后世字母系统之间的关系。",
    h1: "腓尼基字母表",
    section: "字母表",
    pageType: "chart",
    order: 3,
    related: ["what-is-phoenician-alphabet", "influence/greek", "references"],
    bodyHtml: `<p>腓尼基字母通常被整理为 22 个字母的序列。这个总表页提供这些字母的集中概览，包括名称、常见转写方式，以及与后世字母传统之间的关系。如果你想先建立整体印象，再进入具体字母细节，这一页最适合作为起点。</p>
<h2>22 个字母的整体视图</h2>
<p>字母表的重要性不只在于单个字母，而在于它作为一个系统如何被组织和理解。本页主要承担查阅与导航作用。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "influence/greek",
    title: "腓尼基字母如何影响希腊字母",
    description:
      "梳理腓尼基字母进入希腊字母系统的过程，理解这一转变为何深刻改变了地中海世界的文字历史。",
    h1: "腓尼基字母如何影响希腊字母",
    section: "影响",
    pageType: "influence",
    order: 4,
    related: ["what-is-phoenician-alphabet", "history/origins", "references"],
    bodyHtml: `<p>希腊字母并不是凭空出现的，它的形成与更早的字母传统密切相关，尤其与腓尼基字母的适应和改造有关。理解这一转变，有助于看清某些字母如何被继承、重塑，甚至被赋予新的功能。</p>
<h2>为什么会借用腓尼基字母</h2>
<p>这一过程属于接触、传播与适应的历史，不应被讲成神秘的单线传承。它的重要性在于，它让字母史出现了一个清晰可见的转折点。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "influence/latin",
    title: "腓尼基字母如何影响拉丁字母",
    description:
      "了解腓尼基字母如何经由希腊字母传统影响拉丁字母，并最终塑造今天常见的字母体系。",
    h1: "腓尼基字母如何影响拉丁字母",
    section: "影响",
    pageType: "influence",
    order: 5,
    related: ["influence/greek", "references"],
    bodyHtml: `<p>今天常见的拉丁字母，并不是从腓尼基字母直接一步演变而来。更准确地说，腓尼基字母先影响了希腊及相关传统，而这些传统又进一步影响了拉丁字母。沿着这条链条回看，许多熟悉的字母会呈现出完全不同的历史深度。</p>
<h2>从腓尼基到拉丁的链条</h2>
<p>这一链条之所以重要，是因为它提醒我们：字母史不是简单复制，而是传递、改造和重新分配功能的过程。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "history/origins",
    title: "腓尼基字母的起源",
    description:
      "了解腓尼基字母诞生于何种历史背景、它为何在古代黎凡特地区出现，以及它如何逐步传播开来。",
    h1: "腓尼基字母的起源",
    section: "历史",
    pageType: "history",
    order: 6,
    related: ["what-is-phoenician-alphabet", "influence/greek", "references"],
    bodyHtml: `<p>腓尼基字母的出现，必须放在更长的古代书写史中理解。它不是毫无前史的发明，也不能简单理解成所有后世字母系统的单一起点。要理解它的起源，就要同时考虑更早的书写传统、地区交流网络，以及实际使用中的需求。</p>
<h2>历史背景</h2>
<p>古代黎凡特地区的历史条件，为腓尼基字母的形成提供了真实语境。本页重点讲“它为何会出现”，而不是后来的全部影响史。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "faq",
    title: "腓尼基字母常见问题",
    description:
      "集中解答关于腓尼基字母的常见问题，包括它是不是最早的字母系统，以及它与希腊字母、希伯来字母的关系。",
    h1: "腓尼基字母常见问题",
    section: "常见问题",
    pageType: "faq",
    order: 8,
    related: ["what-is-phoenician-alphabet", "alphabet", "history/origins", "references"],
    faqItems: [
      {
        question: "腓尼基字母是最早的字母吗？",
        answer:
          "不能脱离定义和历史背景简单回答。更准确的说法是，它属于更长的古代字母发展链条。",
      },
      {
        question: "它是否影响了希腊字母和拉丁字母？",
        answer:
          "是的，但这种影响不是一步直达，而是经过借用、改造和后续传递形成的历史链条。",
      },
    ],
    bodyHtml: `<p>很多人第一次接触腓尼基字母，往往会听到一些过于简化的说法，比如“它是最早的字母”或“今天所有字母都来自它”。这些说法并非全无根据，但通常不够准确。本页会用简明而谨慎的方式回答最常见的问题。</p>
<h2>腓尼基字母是最早的字母吗？</h2>
<p>如果不区分定义和历史背景，这个问题很容易被回答得过于简单。更好的做法，是把它放回更长的书写史中理解。</p>`,
  },
  {
    locale: "zh-CN",
    slug: "references",
    title: "腓尼基字母参考资料",
    description:
      "汇总与腓尼基字母相关的参考资料、来源文献与延伸阅读，帮助你继续深入了解它的历史与影响。",
    h1: "参考资料与延伸阅读",
    section: "参考资料",
    pageType: "references",
    order: 9,
    related: [
      "what-is-phoenician-alphabet",
      "history/origins",
      "influence/greek",
      "influence/latin",
    ],
    bodyHtml: `<p>像腓尼基字母这样的主题，很容易在传播中被说得过于简单，甚至失去历史背景。这一页汇集了与本站内容相关的参考资料与延伸阅读，方便读者追溯依据，并继续深入了解这一主题。</p>
<h2>入门资料</h2>
<p>建议先阅读能够帮助建立整体图景的资料，再进入更专业的历史与比较研究。</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/dalet",
    title: "Dalet in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Learn about Dalet in the Phoenician alphabet, including its historical role and how it appears in later alphabet traditions.",
    h1: "Dalet in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 104,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/names",
      "influence/greek",
      "history/writing-system",
      "references",
    ],
    letterDetails: {
      name: "Dalet",
      transliteration: "d / Dalet",
      sound: "Voiced alveolar stop",
      descendants: ["Greek Delta", "Latin D", "Hebrew Dalet"],
      significance:
        "Dalet shows how a consonant sign can remain historically visible while changing its script context.",
    },
    bodyHtml: `<p>Dalet is useful because it gives readers a concrete next step after Aleph, Beth, and Gimel. It appears in the Phoenician sequence and carries forward into later alphabet traditions, making it a practical example of transmission and adaptation.</p>
<h2>What Dalet Is</h2>
<p>Dalet is a letter in the Phoenician sequence with a clear later comparative life.</p>
<h2>Dalet in Later Alphabets</h2>
<p>The most familiar comparison is Delta, which helps anchor the historical continuity.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/he",
    title: "He in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Understand He in the Phoenician alphabet and why it matters for later writing traditions and sound history.",
    h1: "He in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 105,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/names",
      "history/writing-system",
      "references",
    ],
    letterDetails: {
      name: "He",
      transliteration: "h / He",
      sound: "Voiced or breath-like fricative in historical discussions",
      descendants: ["Greek Eta", "Hebrew He"],
      significance:
        "He is helpful for understanding how sounds, names, and later uses can diverge while staying historically linked.",
    },
    bodyHtml: `<p>He matters because it makes the Phoenician letter inventory feel less abstract. It also helps explain why some letters become especially interesting in later script histories, where sound value and sign function may diverge.</p>
<h2>What He Is</h2>
<p>He belongs to the Phoenician consonantal system and is often discussed in relation to later alphabetic adaptation.</p>
<h2>Why It Matters</h2>
<p>He offers another clear example of continuity across scripts without pretending the later scripts are the same thing.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/waw",
    title: "Waw in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Explore Waw in the Phoenician alphabet, including its historical role and later descendants in other scripts.",
    h1: "Waw in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 106,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/names",
      "history/writing-system",
      "references",
    ],
    letterDetails: {
      name: "Waw",
      transliteration: "w / Waw",
      sound: "Approximant / semivowel",
      descendants: ["Greek Digamma", "Latin F/V lineages", "Hebrew Vav"],
      significance:
        "Waw is valuable for showing how a Phoenician sign could branch into multiple later functions.",
    },
    bodyHtml: `<p>Waw is one of the most structurally interesting Phoenician letters because its later history branches into multiple traditions. It is a good example of how a single letter can carry several afterlives rather than one simple descendant.</p>
<h2>What Waw Is</h2>
<p>Waw is commonly discussed as a semivowel or glide in comparative historical work.</p>
<h2>Why It Matters</h2>
<p>Its descendants help readers see how letter history can branch rather than remain linear.</p>`,
  },
  {
    locale: "en",
    slug: "alphabet/zayin",
    title: "Zayin in the Phoenician Alphabet: Form, Sound, and Legacy",
    description:
      "Discover Zayin in the Phoenician alphabet, its sound value, and its place in the wider history of alphabetic writing.",
    h1: "Zayin in the Phoenician Alphabet",
    section: "Letter",
    pageType: "letter",
    order: 107,
    related: [
      "alphabet",
      "alphabet/order",
      "alphabet/names",
      "history/writing-system",
      "references",
    ],
    letterDetails: {
      name: "Zayin",
      transliteration: "z / Zayin",
      sound: "Voiced sibilant",
      descendants: ["Greek Zeta", "Hebrew Zayin"],
      significance:
        "Zayin helps complete the early section of the alphabet and shows another stable sound-letter relationship.",
    },
    bodyHtml: `<p>Zayin is useful because it rounds out the early series after Aleph, Beth, Gimel, Dalet, He, and Waw. It gives readers another concrete anchor for thinking about the Phoenician sequence and its later history.</p>
<h2>What Zayin Is</h2>
<p>Zayin is one of the 22 letters and sits naturally within the sequence as a stable consonantal sign.</p>
<h2>Why It Matters</h2>
<p>Its later relationship to Greek zeta makes it an easy example for comparison reading.</p>`,
  },
  {
    locale: "en",
    slug: "compare/phoenician-vs-hebrew",
    title: "Phoenician vs Hebrew: Shared Roots and Diverging Paths",
    description:
      "Compare Phoenician and Hebrew to see how related Semitic scripts share structure while diverging over time.",
    h1: "Phoenician vs Hebrew",
    section: "Comparison",
    pageType: "overview",
    order: 108,
    related: [
      "influence/hebrew",
      "history/origins",
      "history/abjad",
      "alphabet/aleph",
      "references",
    ],
    bodyHtml: `<p>This page compares Phoenician and Hebrew directly because many readers are looking for the shared-root story rather than a broad alphabet history. The key idea is that the scripts are related, but not interchangeable.</p>
<h2>Shared Roots</h2>
<p>The strongest overlap appears in consonantal logic, letter names, and historical family resemblance.</p>
<h2>Different Paths</h2>
<p>Over time the scripts diverged in form, use, and cultural role.</p>
<h2>Best Companion Pages</h2>
<p>Read this together with the Hebrew influence page and the abjad page for a tighter understanding.</p>`,
  },
  {
    locale: "en",
    slug: "compare/phoenician-vs-latin",
    title: "Phoenician vs Latin: Direct Comparison for Alphabet History",
    description:
      "Compare Phoenician and Latin alphabet history to understand why the relationship is indirect but still important.",
    h1: "Phoenician vs Latin",
    section: "Comparison",
    pageType: "overview",
    order: 109,
    related: [
      "influence/latin",
      "influence/greek",
      "history/origins",
      "alphabet/aleph",
      "references",
    ],
    bodyHtml: `<p>Readers often want a direct Phoenician vs Latin comparison, but the historical path is not one step. This page keeps the comparison focused on what is historically defensible: Phoenician influenced Greek, and Greek is part of the chain that shaped Latin.</p>
<h2>Why This Comparison Matters</h2>
<p>It stops the story from collapsing into a myth of direct descent while still showing the Phoenician system's real legacy.</p>
<h2>Where Latin Enters</h2>
<p>Latin belongs to a later alphabetic development chain, so the relationship is indirect but still central to the broader story.</p>`,
  },
];

export function getAllPages() {
  return [...sitePages].sort((left, right) => left.order - right.order);
}

export function getPagesByLocale(locale: Locale) {
  return getAllPages().filter((page) => page.locale === locale);
}

export function getHomePage(locale: Locale) {
  return sitePages.find((page) => page.locale === locale && page.pageType === "home");
}

export function getPage(locale: Locale, slug: string) {
  return sitePages.find((page) => page.locale === locale && page.slug === slug);
}

export function getPublicPath(page: SitePage) {
  return buildPath(page.locale, page.slug);
}

export function getTranslatedPage(page: SitePage) {
  const otherLocale: Locale = page.locale === "en" ? "zh-CN" : "en";
  return getPage(otherLocale, page.slug) ?? null;
}

export function getRelatedPages(page: SitePage) {
  return page.related
    .map((slug) => getPage(page.locale, slug))
    .filter((candidate): candidate is SitePage => Boolean(candidate));
}

export function getSiteOrigin() {
  return import.meta.env.PUBLIC_SITE_ORIGIN ?? "https://example.com";
}
