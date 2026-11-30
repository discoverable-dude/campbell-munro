import type { IconName } from "@/components/Icon";

/** Comprehensive financial planning, in the order Campbell Munro asked for. `blurb` is the lead line; `items` are the bullets under it. */
export const areas: { id: string; icon: IconName; title: string; blurb: string; items: string[] }[] = [
  {
    id: "retirement-planning",
    icon: "sun",
    title: "Retirement planning",
    blurb: "Establishing a detailed cashflow forecast, providing the confidence to stop work and begin the next adventure.",
    items: ["A reliable, tax-efficient income from your pensions and savings", "A flexible plan that adapts as life changes, with support throughout retirement"],
  },
  {
    id: "tax-planning",
    icon: "file",
    title: "Tax planning",
    blurb: "One of the few areas where substantial benefits can be achieved with certainty and underpins all our advice.",
    items: ["The ever-changing tax landscape necessitates a flexible approach in allocating assets which we pride ourselves on."],
  },
  {
    id: "investment-management",
    icon: "pie",
    title: "Investment management",
    blurb: "A portfolio built and managed around your goals by our in-house team",
    items: ["No restrictions to investment choice", "Specialist knowledge of investment trusts"],
  },
  {
    id: "estate-planning",
    icon: "home",
    title: "Inheritance tax planning",
    blurb: "Using flexible trusts to avoid tax without losing control or access to your monies",
    items: ["Advice on lifetime gifting", "Will writing and review", "Lasting Power of Attorney applications", "Long term care planning"],
  },
  {
    id: "business-owners",
    icon: "briefcase",
    title: "Business owners",
    blurb: "Taking profits from your company tax-efficiently",
    items: ["Pension funding through the business", "Planning ahead for a sale, exit or succession", "Corporate investment accounts"],
  },
  {
    id: "adviser-and-team",
    icon: "user",
    title: "Your adviser and team",
    blurb: "Regular reviews with your own adviser",
    items: ["Access to the whole Campbell Munro team when you need it", "Online portal access to your investments and documents"],
  },
];

export const steps: { icon: IconName; tag?: string; title: string; text: string }[] = [
  { icon: "chat", tag: "Free, no obligation", title: "Introductory call", text: "A free initial conversation. Tell us what matters to you, ask us anything, and we\u2019ll explain how we work and whether we can help." },
  { icon: "clipboard", title: "Discovery meeting", text: "We get to know you. We ask questions and listen, to build a detailed picture of your finances, goals and concerns. We then give you a clear quote before any work starts." },
  { icon: "file", title: "Recommendation meeting", text: "We present clear, personal recommendations and explain our thinking in plain English. Ask as many questions as you like, so you can decide with confidence." },
  { icon: "circleCheck", title: "Implementation", text: "Once you\u2019ve agreed the plan, we put it into action and handle the providers and paperwork, so the move is smooth." },
  { icon: "refresh", title: "We stay in touch", text: "Regular reviews keep your plan in line with your goals, and you can talk to us whenever your circumstances change." },
];

export const approach: { icon: IconName; title: string; text: string }[] = [
  { icon: "clock", title: "Long-term thinking", text: "We focus on quality investments that can create value over many years, rather than trying to predict short-term market movements. Patience and discipline are central to our approach, helping clients stay focused on their long-term financial goals." },
  { icon: "trend", title: "An income that keeps you invested", text: "Many of the investments we choose have a long history of growing their income distributions. That income can help support your spending needs without the need to sell investments, providing a more sustainable and confident path through changing market conditions." },
  { icon: "pie", title: "Resilience through diversification", text: "We build portfolios across a broad range of asset classes, sectors and regions to reduce reliance on any single investment or theme. This disciplined and carefully stewarded approach aims to provide greater stability and confidence over time." },
];

export const RISK_WARNING = "The value of investments and the income from them can go down as well as up, and you may get back less than you invest.";

export type Area = (typeof areas)[number];
