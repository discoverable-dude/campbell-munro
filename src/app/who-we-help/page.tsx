import { Divider } from "@/components/Divider";
import { CtaBand, PageHead } from "@/components/Sections";
import { IconBox } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { StoryTabs } from "@/components/StoryTabs";
import { stages, stories } from "@/content/who";
import { breadcrumbs, pageMeta } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Financial Planning for Every Life Stage",
  description: "Financial planning for business owners, people approaching retirement, families and anyone growing or passing on their wealth. Read our example client stories.",
  path: "/who-we-help",
});

export default function WhoWeHelpPage() {
  return (
    <>
      <PageHead title="Who we help" intro="Whatever life stage you're at, we can help you plan for your future." image="/images/heath-track.jpg" pos="center 70%" />

      <section className="m-w m-sec" id="stages">
        <div className="m-sec-head rv">
          <h2 className="m-h2">Where are you now?</h2>
          <p>Most clients come to us at a turning point. Whatever you&apos;re planning for, you don&apos;t have to work it out alone.</p>
        </div>
        <div className="m-grid4">
          {stages.map((s) => (
            <div className="m-card rv" key={s.title}>
              <IconBox name={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Divider from="white" to="mist" photo="/images/heath-track.jpg" />

      <section className="m-band" id="stories">
        <div className="m-w m-sec">
          <div className="m-sec-head rv">
            <h2 className="m-h2">Client stories</h2>
            <p>These are example stories, not real clients. They show the kinds of situations we help with. Choose one to read it in full.</p>
          </div>
          <StoryTabs stories={stories} />
        </div>
      </section>

      <CtaBand title="Not sure where you fit? Start with a conversation" text="Tell us where you are and where you want to be. Your first meeting is free, with no obligation." image="/images/heather-sunset.jpg" pos="center 45%" />

      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Who we help", path: "/who-we-help" }], SITE_URL)} />
    </>
  );
}
