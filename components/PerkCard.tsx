import {
  CATEGORY_LABELS,
  LAST_VERIFIED_LABEL,
  VERIFICATION_LABELS,
  type Perk,
} from "@/data/perks";

const badgeClass = {
  discount: "badge badge-discount",
  free_tier: "badge badge-free",
  grant: "badge badge-grant",
};

export function PerkCard({ perk }: { perk: Perk }) {
  return (
    <article className="perk-card">
      <div className="badge-row">
        <span className={badgeClass[perk.category]}>{CATEGORY_LABELS[perk.category]}</span>
        <span className="badge">{perk.region}</span>
        {perk.sponsored ? <span className="badge badge-sponsored">Sponsored</span> : null}
        {perk.grant_status ? <span className="badge">{perk.grant_status}</span> : null}
      </div>
      <h2>{perk.name}</h2>
      <p>{perk.benefit}</p>
      <p className="meta-line">
        <strong>Eligibility:</strong> {perk.eligibility}
      </p>
      <p className="meta-line">
        <strong>Verification:</strong> {VERIFICATION_LABELS[perk.verification_method]} —{" "}
        {perk.verification_detail}
      </p>
      {perk.deadline ? (
        <p className="meta-line">
          <strong>Deadline:</strong> {perk.deadline}
        </p>
      ) : null}
      <p className="card-note">Last verified: {LAST_VERIFIED_LABEL}</p>
      <div className="card-actions">
        <a className="button" href={perk.source_url} target="_blank" rel="noreferrer">
          Official page
        </a>
      </div>
    </article>
  );
}
