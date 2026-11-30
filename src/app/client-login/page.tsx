import { PageHead } from "@/components/Sections";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { mainPortal, otherPortals, type Portal } from "@/content/login";
import { breadcrumbs, pageMeta } from "@/lib/metadata";
import { SITE, SITE_URL, toTel } from "@/lib/site";

export const metadata = pageMeta({
  title: "Client Login",
  description: "Log in to Plannr to see your financial plan, documents and secure messages, or to your investment platform account with Transact, M&G or AJ Bell.",
  path: "/client-login",
});

function LoginButton({ p, className }: { p: Portal; className: string }) {
  return (
    <a className={className} href={p.loginUrl} target="_blank" rel="noopener noreferrer" aria-disabled={p.loginUrl ? undefined : true} aria-label={`Log in to ${p.name} (opens in a new tab)`}>
      Log in <Icon name="external" />
    </a>
  );
}

export default function ClientLoginPage() {
  const phone = SITE.offices[0].phone!;
  return (
    <>
      <PageHead title="Client login" intro="See your plan, documents and investments online." image="/images/sky-clouds.jpg" pos="center 35%" />
      <section className="m-w m-sec">
        <div className="m-portal-main rv">
          <div>
            <small>Start here</small>
            <h2>{mainPortal.name}</h2>
            <p>{mainPortal.text}</p>
          </div>
          <div className="m-portal-main-links">
            <LoginButton p={mainPortal} className="m-btn m-btn-p" />
            {mainPortal.appUrl && <a className="m-portal-link" href={mainPortal.appUrl} target="_blank" rel="noopener noreferrer">Get the app</a>}
            {mainPortal.forgotUrl && <a className="m-portal-link" href={mainPortal.forgotUrl} target="_blank" rel="noopener noreferrer">Forgotten your password?</a>}
          </div>
        </div>

        <div className="m-portal-others">
          <h2 className="m-portal-h">Your investment platforms</h2>
          <p>If you also have an account with one of these, log in to it here.</p>
          <div className="m-grid3">
            {otherPortals.map((p) => (
              <div className="m-card m-portal rv" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <div className="m-plinks">
                  <LoginButton p={p} className="m-btn m-btn-s" />
                  {p.appUrl && <a className="m-link" href={p.appUrl} target="_blank" rel="noopener noreferrer">Get the app</a>}
                </div>
                {p.forgotUrl && <a className="m-forgot" href={p.forgotUrl} target="_blank" rel="noopener noreferrer">Forgotten your password?</a>}
              </div>
            ))}
          </div>
        </div>

        <div className="m-split m-help rv">
          <div className="grow">
            <h2 className="m-h2">Helpful documents</h2>
            <p>[Login instructions for each portal, and documents such as our terms of business and privacy notice.]</p>
          </div>
          <div className="side m-box">
            <h3>Trouble logging in?</h3>
            <p>Call us on <a href={`tel:${toTel(phone)}`}>{phone}</a> and we&apos;ll help you get set up.</p>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Client login", path: "/client-login" }], SITE_URL)} />
    </>
  );
}
