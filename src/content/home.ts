import type { IconName } from "@/components/Icon";

export type HeroSlide = {
  title: string;
  lede: string;
  /** The second button, which goes somewhere different for each message. The first is always "Book a free first meeting". */
  cta: { label: string; href: string };
  /** Poster / background photo. */
  image: string;
  /** Optional background video that plays on this slide. The carousel moves on when it ends. */
  video?: { webm: string; mp4: string };
};

/** Hero messages. The carousel fades between them, changing the background, the copy and the second button together. Slide 1 is the page heading (h1). */
export const heroSlides: HeroSlide[] = [
  {
    title: "Good outcomes start with a good conversation.",
    lede: "30 years has taught us the value of listening.",
    cta: { label: "What we offer", href: "/what-we-offer" },
    image: "/images/hero-heath.jpg",
    video: { webm: "/video/hero.webm", mp4: "/video/hero.mp4" },
  },
  {
    title: "Needing the certainty of an adviser you can trust? We\u2019ve been here for our clients for over 30 years.",
    lede: "Independent financial planning, tax advice and investment management for individuals, business owners, families and anyone planning their next stage.",
    cta: { label: "About us", href: "/about-us" },
    image: "/images/lone-pine.jpg",
  },
  {
    title: "What will your income look like when you stop work?",
    lede: "Stopping work is a big change. We help you turn what you\u2019ve saved into an income you can rely on.",
    cta: { label: "Our investment approach", href: "/what-we-offer#approach" },
    image: "/images/heather-sunset.jpg",
  },
];

export const panels: { icon: IconName; title: string; text: string; cta: string; href: string }[] = [
  { icon: "users", title: "Who we help", text: "Whatever life stage you\u2019re at, we can help you plan for your future. We start by listening to who you are and where you want to be.", cta: "Client stories", href: "/who-we-help#stories" },
  { icon: "compass", title: "What we offer", text: "Comprehensive financial planning. A one stop shop for all your financial needs.", cta: "See what\u2019s included", href: "/what-we-offer" },
  { icon: "shield", title: "About us", text: "Family-owned, independent and transparent about fees. Built upon client satisfaction.", cta: "Why Campbell Munro", href: "/about-us" },
  { icon: "clipboard", title: "Client journey", text: "An essential part of our service is to guide you every step of the way, from initial form filling to managing your ongoing requirements, a complete service.", cta: "How it works", href: "/what-we-offer#working" },
];

export const trust: { icon: IconName; title: string; text: string }[] = [
  { icon: "bank", title: "FCA authorised", text: "Firm Reference Number 170068" },
  { icon: "clock", title: "30+ years", text: "Advising individuals, families and business owners" },
  { icon: "shield", title: "Fully-Independent", text: "Don\u2019t accept second best in a time when the majority of advice is restricted." },
  { icon: "users", title: "Family-owned", text: "Most new clients are referred by existing clients" },
  { icon: "user", title: "Your own adviser", text: "One person who understands your circumstances." },
];

export const planning: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "file", title: "Tax planning", text: "One of the few areas where substantial benefits can be achieved with certainty and underpins all our advice.", href: "/what-we-offer#tax-planning" },
  { icon: "pie", title: "Investment management", text: "Portfolios built to suit your individual needs.", href: "/what-we-offer#investment-management" },
  { icon: "sun", title: "Retirement planning", text: "The confidence to stop work and begin your next adventure.", href: "/what-we-offer#retirement-planning" },
  { icon: "home", title: "Estate planning", text: "Helping the family now and in the future, without compromising your lifestyle", href: "/what-we-offer#estate-planning" },
  { icon: "briefcase", title: "Business Owners", text: "A partner for your business \u2013 advising on tax efficiency, profit structuring and succession planning", href: "/what-we-offer#business-owners" },
];
