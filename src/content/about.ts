import type { IconName } from "@/components/Icon";

export const pillars: { icon: IconName; title: string; text: string; cta: string; href: string }[] = [
  { icon: "shield", title: "Independent", text: "Don\u2019t accept second best in a time when the majority of advice is restricted.", cta: "What that means", href: "/about-us#independent" },
  { icon: "eye", title: "Transparent", text: "Honest about how we communicate, open about our fees and clear on the service we provide.", cta: "How we charge", href: "/about-us#fees" },
  { icon: "user", title: "Personal", text: "A dedicated adviser who understands your circumstances.", cta: "Meet the team", href: "/about-us#team" },
];

/** What independent advice gives you, and what it avoids. */
export const independentGives = ["The right choice.", "Transparency about fees.", "Advice built around you.", "Flexibility", "Unlimited investment choice", "Un-biased advice"];
export const independentAvoids = ["Restricted choice", "Hidden fees", "Self-serving advice", "Product bias", "Minimal investment choice", "Being sold to"];

/** Tiered (marginal) ongoing advice fee. `width` is the size of the band in pounds. */
export const feeBands = [
  { label: "First \u00a3500,000", width: 500_000, rate: 0.01 },
  { label: "Next \u00a3500,000", width: 500_000, rate: 0.0075 },
  { label: "Next \u00a32 million", width: 2_000_000, rate: 0.005 },
  { label: "Anything over \u00a33 million", width: Infinity, rate: 0.0025 },
];

export type Person = {
  name: string;
  role: string;
  office: "Crowborough" | "Lichfield";
  /** Advisers or Support. The team section is split by office, then by this. */
  group: "Advisers" | "Support";
  /** Short bio, one string per paragraph. Left out until Campbell Munro supplies it. */
  bio?: string[];
  /** Professional qualifications, shown as badges. */
  credentials?: string[];
  /** Path under /public, e.g. "/team/david-munro.jpg". Placeholder box shown until supplied. */
  photo?: string;
};

export const team: Person[] = [
  {
    name: "David Munro",
    role: "Founder and Managing Director",
    office: "Crowborough",
    group: "Advisers",
    bio: [
      "David has a passion for providing clients with the very best solutions which, early in his career, he realised was seldom in alignment with his employers, whether they be leading accountancy firms, large insurance companies or renowned employee benefits providers.",
      "Thus, David founded Campbell Munro with Jill in 1993 in order to be true to his values, with a strong belief in providing an all-encompassing service that truly partners clients ensuring they make the right decisions regardless of the challenges they may face. Their partnership has formed the foundations of a family firm which continues to grow through the inclusion of like-minded individuals.",
      "David is extremely proud that this growth has been achieved through contented clients recommending us to their friends and families.",
    ],
  },
  {
    name: "Lewis Munro",
    role: "Independent Wealth Manager",
    credentials: ["DipPFS"],
    office: "Crowborough",
    group: "Advisers",
    bio: [
      "Lewis Munro, known to many as \"Lewey\", is a Director of the firm with over 15 years' experience in financial services. After beginning his career in London's West End, he joined the family business in 2018. Since then, he has welcomed many new clients to the firm while continuing to develop longstanding client relationships. Lewis enjoys working with families across generations, helping them navigate important financial decisions with confidence. He also values building strong connections with local solicitors and accountants to ensure clients receive joined-up professional advice. Lewis is currently working towards Chartered Financial Planner status.",
    ],
  },
  { name: "Luke Fizia", role: "Independent Wealth Manager", credentials: ["Chartered FCSI"], office: "Crowborough", group: "Advisers" },
  {
    name: "Michael McCulloch",
    role: "Independent Wealth Manager",
    credentials: ["CFA", "DipPFS"],
    office: "Crowborough",
    group: "Advisers",
    bio: [
      "Michael joined Campbell Munro after more than 13 years in investment management, including senior roles at leading wealth management firms in London. A qualified Financial Adviser and CFA Charterholder, he combines technical investment expertise with a passion for helping people make confident financial decisions. Michael enjoys building long-term relationships with individuals and families, helping them navigate life's opportunities and challenges. His background in coaching has strengthened his ability to listen, understand different perspectives and focus on what matters most to each client. He believes the best outcomes are built on trust, clear communication and a genuine understanding of each client's goals. Michael is currently working towards Chartered Financial Planner status.",
    ],
  },
  {
    name: "Jill Munro",
    role: "Founder and Company Secretary",
    office: "Crowborough",
    group: "Support",
    bio: [
      "Jill has supported David from the foundation of Campbell Munro and has been integral to its success. Her communication skills have complemented David's mathematical and numerical skills and provided the bedrock of the interaction with clients.",
      "The writing of financial reports is not her favourite form of writing, but she has managed to pursue her greater loves of writing poetry and flash fiction successfully outside of the business.",
      "Jill and David are very proud that Lewey has chosen to work in the family business ensuring a continuation of the service \u2013 and the good name!",
    ],
  },
  { name: "Helen Finn", role: "Office Manager", office: "Crowborough", group: "Support" },
  { name: "Miller Perry", role: "Head of Operations", office: "Crowborough", group: "Support" },
  { name: "Andrew Fearne", role: "Independent Wealth Manager", office: "Lichfield", group: "Advisers" },
  { name: "Dylan Perry", role: "Independent Wealth Manager", office: "Lichfield", group: "Advisers" },
  { name: "Joe Cobden", role: "Independent Wealth Manager", office: "Lichfield", group: "Advisers" },
];

export const mdMessage = {
  photo: undefined as string | undefined,
  paragraphs: [
    "\u201COver more than three decades, our philosophy has remained consistent: successful financial planning begins with trust, transparency and strong client relationships. We understand that financial decisions can often feel complex or uncertain, which is why we focus on providing clear, straightforward advice and investment solutions that clients can understand and feel confident about.",
    "Our approach favours quality investments, sustainable income and long-term value creation rather than chasing short-term market trends. Patience, discipline and careful stewardship remain central to our investment process. By staying true to these principles, we aim to help clients achieve their financial goals and enjoy greater confidence, security and peace of mind.\u201D",
  ],
};
