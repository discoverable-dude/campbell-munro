import type { Person } from "@/content/about";
import { Icon } from "./Icon";
import { Portrait } from "./TeamLayouts";

const OFFICES = ["Crowborough", "Lichfield"] as const;
const GROUPS = ["Advisers", "Support"] as const;

/** Equal-sized tiles, split by office and then by Advisers and Support. A bio opens inside its own tile. */
export function TeamTiers({ team }: { team: Person[] }) {
  return (
    <>
      <div className="m-split m-team-head">
        <div className="grow">
          <h2 className="m-h2">Personal: meet the team</h2>
          <p>You&apos;ll have a dedicated adviser who gets to know you, backed by the whole team.</p>
        </div>
      </div>
      {OFFICES.map((office) => (
        <div className="tt-office" key={office}>
          <h3 className="tt-h"><Icon name="pin" />{office}</h3>
          {GROUPS.map((group) => {
            const people = team.filter((p) => p.office === office && p.group === group);
            if (people.length === 0) return null;
            return (
              <div className="tt-group" key={group}>
                <h4>{group}</h4>
                <div className="tt-grid">
                  {people.map((p) => (
                    <article className="tt-tile" key={p.name}>
                      <Portrait ratio="4 / 5" />
                      <h5>{p.name}</h5>
                      <span className="role">{p.role}</span>
                      {p.credentials && (
                        <ul className="m-creds" aria-label="Qualifications">
                          {p.credentials.map((c) => <li key={c}>{c}</li>)}
                        </ul>
                      )}
                      {p.bio && (
                        <details className="tt-bio">
                          <summary>Read bio <i aria-hidden="true" /></summary>
                          {p.bio.map((para) => <p key={para.slice(0, 20)}>{para}</p>)}
                        </details>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}
