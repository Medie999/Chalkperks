"use client";

import { useMemo, useState } from "react";
import { PerkCard } from "@/components/PerkCard";
import { perks, type PerkCategory, type VerificationMethod } from "@/data/perks";

const categories: Array<{ id: "all" | PerkCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "discount", label: "Discounts" },
  { id: "free_tier", label: "Free Software" },
  { id: "grant", label: "Grants" },
];

const regions = [
  { id: "all", label: "All" },
  { id: "National", label: "National" },
  { id: "Texas", label: "Texas" },
] as const;

const verifications: Array<{ id: "all" | VerificationMethod; label: string }> = [
  { id: "all", label: "All" },
  { id: "school_email", label: "School Email" },
  { id: "sheerid", label: "SheerID" },
  { id: "idme", label: "ID.me" },
  { id: "direct", label: "Direct / Application" },
];

export function DirectoryClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]["id"]>("all");
  const [region, setRegion] = useState<(typeof regions)[number]["id"]>("all");
  const [verification, setVerification] =
    useState<(typeof verifications)[number]["id"]>("all");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return perks.filter((perk) => {
      if (category !== "all" && perk.category !== category) return false;
      if (region === "National" && perk.region !== "National") return false;
      if (region === "Texas" && perk.region !== "Texas" && perk.region !== "National") {
        return false;
      }
      if (
        verification !== "all" &&
        !perk.verification_methods.includes(verification)
      ) {
        return false;
      }
      if (!needle) return true;
      const categoryWords =
        perk.category === "free_tier"
          ? "free software classroom software"
          : perk.category === "discount"
            ? "discount discounts"
            : "grant grants funding";
      const haystack = [
        perk.name,
        perk.benefit,
        perk.eligibility,
        perk.verification_detail,
        perk.notes,
        perk.deadline ?? "",
        perk.region,
        categoryWords,
      ]
        .join(" ")
        .toLowerCase();
      return needle.split(/\s+/).every((token) => haystack.includes(token));
    });
  }, [query, category, region, verification]);

  return (
    <>
      <section className="hero">
        <p className="eyebrow">National + Texas · Last verified Dec 25, 2026</p>
        <h1>Verified perks for teachers and their AI agents.</h1>
        <p className="lede">
          Verified teacher discounts, free classroom software, and open grants — for
          teachers and their AI agents. Every card links to the official page and
          shows how eligibility is checked.
        </p>
      </section>

      <section className="search-panel" aria-label="Search and filters">
        <label className="filter-label" htmlFor="perk-search">
          Instant search
        </label>
        <input
          id="perk-search"
          className="search-input"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Canva, grants, SheerID…"
        />

        <div className="filter-group">
          <span className="filter-label">Category</span>
          <div className="pills">
            {categories.map((item) => (
              <button
                key={item.id}
                className="pill"
                type="button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Region</span>
          <div className="pills">
            {regions.map((item) => (
              <button
                key={item.id}
                className="pill"
                type="button"
                aria-pressed={region === item.id}
                onClick={() => setRegion(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <span className="filter-label">Verification method</span>
          <div className="pills">
            {verifications.map((item) => (
              <button
                key={item.id}
                className="pill"
                type="button"
                aria-pressed={verification === item.id}
                onClick={() => setVerification(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="results-meta">
        <span>
          {results.length} listing{results.length === 1 ? "" : "s"}
        </span>
        <span>
          {region === "Texas"
            ? "Texas view includes statewide Texas listings plus National perks available in Texas."
            : "No personal data tracking. Official links only."}
        </span>
      </div>

      <section className="card-grid">
        {results.map((perk) => (
          <PerkCard key={perk.id} perk={perk} />
        ))}
      </section>
    </>
  );
}
