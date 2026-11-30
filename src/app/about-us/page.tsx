import Link from "next/link";
import { CtaBand, PageHead } from "@/components/Sections";
import { FeeCalculator } from "@/components/FeeCalculator";
import { Icon, IconBox } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Divider } from "@/components/Divider";
import { TeamSwitch } from "@/components/TeamSwitch";
import { feeBands, independentAvoids, independentGives, mdMessage, pillars, team } from "@/content/about";
import { breadcrumbs, pageMeta } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Independent, Family-Owned Financial Advisers",
  description: "Campbell Munro is an independent, family-owned firm with clear, published fees and a dedicated adviser for every client. Meet the team in Crowborough and Lichfield.",
  path: "/about-us",
});

const pct = (r: number) => (r * 100).toFixed(2) + "%";

export default function AboutPage() {
  return (
    <>
      <PageHead title="About us" intro="Independent, family-owned, and built on the relationships we have with our clients." image="/images/forest-view.jpg" pos="center 62%" />

      <section className="m-w m-sec">
        <div className="m-sec-head rv">
          <h2 className="m-h2">Independent, transparent, personal</h2>
          <p>Campbell Munro was founded more than 30 years ago to give clear, independent advice that puts clients first. We do it by listening, explaining clearly and supporting you through life&apos;s journey.</p>
        </div>
        <div className="m-grid3">
          {pillars.map((p) => (
            <Link key={p.title} href={p.href} className="m-card m-card-link rv">
              <IconBox name={p.icon} />
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <em>{p.cta} <Icon name="arrow" /></em>
            </Link>
          ))}
        </div>
      </section>

      <section className="m-band" id="independent">
        <div className="m-w m-sec">
          <div className="m-sec-head rv">
            <h2 className="m-h2">Independent</h2>
            <p>Don&apos;t accept second best in a time when the majority of advice is restricted.</p>
          </div>
          <div className="m-hit rv">
            <div className="m-hit-col m-hit-yes">
              <h3>That gives you:</h3>
              <ul>{independentGives.map((t) => <li key={t}><IconBox name="check" /><span>{t}</span></li>)}</ul>
            </div>
            <div className="m-hit-col m-hit-no">
              <h3>This avoids:</h3>
              <ul>{independentAvoids.map((t) => <li key={t}><IconBox name="x" /><span>{t}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Divider from="mist" to="white" photo="/images/forest-view.jpg" />

      <section className="m-w m-sec" id="fees">
        <div className="m-sec-head rv">
          <h2 className="m-h2">Transparent about what you pay</h2>
          <p>You&apos;ll always know what you&apos;re paying and what you get for it, and you won&apos;t be asked to commit before you&apos;re ready.</p>
        </div>
        <div className="m-fees rv">
          <div className="grow">
            <h3>Initial advice fee</h3>
            <p>A one-off fee reflecting the work undertaken to analyse your financial position and provide suitable recommendations. This is a monetary amount and not a percentage of your investments, agreed with you prior to any work commencing.</p>
            <h3 className="m-fees-gap">Ongoing advice fee</h3>
            <p>An annual advice fee which is a percentage of the investments we manage for you. It covers your comprehensive financial planning, your annual reviews and your portfolio, managed by our own investment team.</p>
            <p>The fee is tiered. Each rate applies only to the part of your investments in that band, so the more you invest, the lower your overall rate.</p>
          </div>
          <table className="m-tbl">
            <thead>
              <tr><th scope="col">Part of your investments</th><th scope="col">Fee per year</th></tr>
            </thead>
            <tbody>
              {feeBands.map((b) => (
                <tr key={b.label}><td>{b.label}</td><td>{pct(b.rate)}</td></tr>
              ))}
            </tbody>
          </table>
          <FeeCalculator />
          <p className="m-fees-note">A tailored fee option is available if a bespoke service is required.</p>
        </div>
      </section>

      <Divider from="white" to="mist" photo="/images/ashdown-valley.jpg" />

      <section className="m-band" id="team">
        <div className="m-w m-sec">
          <TeamSwitch team={team} />
        </div>
      </section>

      <section className="m-w m-sec m-split m-md" id="message">
        <div className="m-ph m-md-ph rv">[Photo of David Munro]</div>
        <div className="grow rv">
          <h2 className="m-h2">A message from David Munro</h2>
          {mdMessage.paragraphs.map((p) => <p className="m-quote" key={p.slice(0, 24)}>{p}</p>)}
          <p className="m-by"><b>David Munro</b>, Managing Director</p>
        </div>
      </section>

      <CtaBand title="Get to know us before you decide" text="A free, no-obligation first meeting is the best way to see if we're right for you." image="/images/ashdown-valley.jpg" pos="center 55%" />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About us", path: "/about-us" }], SITE_URL)} />
    </>
  );
}
