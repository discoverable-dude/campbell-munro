import type { IconName } from "@/components/Icon";

export const stages: { icon: IconName; title: string; text: string }[] = [
  { icon: "user", title: "Financial Partner?", text: "Unused to making financial decisions? Has someone else always been there to help? We can fulfil that role, take away the day-to-day concerns and provide peace of mind." },
  { icon: "briefcase", title: "Running a business?", text: "A partner for your business \u2013 advising on tax efficiency, profit structuring and succession planning" },
  { icon: "sun", title: "Retirement on the horizon?", text: "The confidence to stop work and begin your next adventure." },
  { icon: "home", title: "Passing wealth on?", text: "Helping the family now and in the future, without compromising your lifestyle" },
];

export type Story = {
  id: string;
  who: string;
  tab: string;
  /** Short label on the home page accordion. */
  homeTitle: string;
  homeSummary: string;
  /** "Read John\u2019s story". */
  readLabel: string;
  title: string;
  intro: string;
  concernsHeading: string;
  concerns: string[];
  helped: string[];
  outcome: string[];
};

/** Stories are example situations, not real clients. In the order Campbell Munro asked for. Signed off by compliance. */
export const stories: Story[] = [
  {
    id: "story-sarah",
    who: "Sarah, 61",
    tab: "Retirement income",
    homeTitle: "Knowing she could stop work at 62",
    homeSummary: "Sarah had built up pensions and investments but didn\u2019t know if it was enough. A cash flow plan showed when she could retire and the income she\u2019d have.",
    readLabel: "Sarah\u2019s",
    title: "Knowing she could retire at 62",
    intro: "Sarah would like to retire within a few years. She has built up pensions and investments, but wasn\u2019t sure whether it was enough, or what her income would look like.",
    concernsHeading: "Her concerns",
    concerns: [
      "Have I saved enough to retire comfortably at 62?",
      "Will my money last, or will I have to cut back later due to inflation?",
      "Will my income be sustainable, tax-efficient and flexible? What annual return can I assume?",
    ],
    helped: [
      "Built a detailed cash flow plan showing how her savings could support her lifestyle",
      "Provided access to our Income Portfolio that matched her required income whilst protecting this and the capital from inflation",
      "Created a flexible withdrawal plan that can change as circumstances alter",
    ],
    outcome: [
      "Peace of mind that her finances support the lifestyle she desires",
      "Greater confidence to plan her golf holidays and enjoy her newly found leisure time",
      "Confidence in the management of her finances free from Sarah\u2019s day-to-day involvement",
    ],
  },
  {
    id: "story-susan",
    who: "Susan, 76",
    tab: "Financial partner",
    homeTitle: "Providing security and peace of mind after the loss of a spouse",
    homeSummary: "Susan's husband had successfully managed the family's finances and investments for many years. As his health deteriorated, one of his main concerns was ensuring Susan would continue to feel financially secure and supported after his death.",
    readLabel: "Susan\u2019s",
    title: "Providing security and peace of mind after the loss of a spouse",
    intro: "Susan's husband had successfully managed the family's finances and investments for many years. As his health deteriorated, one of his main concerns was ensuring Susan would continue to feel financially secure and supported after his death.",
    concernsHeading: "Their concerns",
    concerns: [
      "Will I have sufficient income to maintain my lifestyle without money worries?",
      "How can the continuation of my husband\u2019s astute financial management be achieved?",
      "How can I ensure that my surplus monies both now and in the future will pass to my family and not disappear in tax?",
    ],
    helped: [
      "Structured Susan\u2019s investments and withdrawals to generate a sustainable and tax-efficient income aligned with her lifestyle requirements.",
      "Implemented planning strategies before her husband's death to optimise tax mitigation and simplify Probate.",
      "Established strong relationships with Susan's children and wider family, creating a coordinated approach to future financial and estate planning decisions.",
    ],
    outcome: [
      "A reliable and tax-efficient income stream, providing Susan with financial independence and confidence in her future.",
      "Tax mitigation to benefit the whole family, now and in the future",
      "Ongoing support for both Susan and her family, providing reassurance during a significant life transition",
    ],
  },
  {
    id: "story-margaret",
    who: "Margaret, 71 & Mike, 74",
    tab: "Inheritance tax",
    homeTitle: "Helping family now, and less lost to inheritance tax",
    homeSummary: "Margaret & Mike wanted their savings to benefit their children. Trust planning began moving surplus wealth out of their estates, while keeping enough for their own security.",
    readLabel: "Margaret & Mike\u2019s",
    title: "Helping family now, with less lost to inheritance tax",
    intro: "Margaret and Mike are retired GPs and financially secure, with more savings than they need for their lifestyle. They want their wealth to benefit their children & grandchildren and were not sure how to help their family now without putting their own security at risk.",
    concernsHeading: "Their concerns",
    concerns: [
      "How much of our estates will go in inheritance tax rather than to our children?",
      "Can we help our family now and still stay secure?",
      "What if we need money for care costs or our circumstances change?",
    ],
    helped: [
      "Built an estate plan around their family\u2019s goals and their own long-term needs",
      "Used trust planning to move surplus wealth outside their estates, with safeguards",
      "Accessed the children\u2019s and grandchildren\u2019s various tax allowances and establishing tax-free plans and accounts",
    ],
    outcome: [
      "All future growth on their capital to accrue outside of their Estates for the benefit of the family free from inheritance tax",
      "The confidence to gift to their family immediately to assist with home improvements, school fees and mortgage repayment",
    ],
  },
  {
    id: "story-john",
    who: "John, 62",
    tab: "Business owner",
    homeTitle: "Taking more from the business, and an exit on their terms",
    homeSummary: "John wanted to reduce his involvement in his company within five years. We moved more of his wealth into pensions and personal savings, tax-efficiently, so his future no longer relies on the business.",
    readLabel: "John\u2019s",
    title: "Taking more from the business, and leaving on his own terms",
    intro: "John has spent years building a successful limited company. With most of his wealth tied up in it, he wanted to step back and pass the running of the business over to his employees with the eventual ownership passing to them. In his retirement he wanted to spend the winters abroad to enjoy his outdoor hobbies.",
    concernsHeading: "His concerns",
    concerns: [
      "How do I remove the surplus cash from the company in the most tax efficient way?",
      "How do I ensure a successful handover to my staff and continuity for all stakeholders?",
      "How do I prepare for life after work?",
      "How do I replace my lost income?",
    ],
    helped: [
      "A clear financial plan to ensure his retirement aims were achieved.",
      "A tax-efficient strategy to move wealth from the business into his personal ownership",
      "By building an investment portfolio where a stable, growing income was achieved",
    ],
    outcome: [
      "Confidence to reduce his involvement in the business on his own terms",
      "His wealth held personally with tax saved to increase his spending power",
      "Peace of mind with business concerns gone and the confidence to chase his passion for sailing and outdoor life",
    ],
  },
];
