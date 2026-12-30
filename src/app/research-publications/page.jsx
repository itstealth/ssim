"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RESEARCH_TABS } from "@/data/researchTabs";
import { toHashName } from "@/lib/hash-name";

/**
 * /research - the full Research listings.
 *
 * Each tab's dataset is fetched only when that tab is first opened, and then
 * cached for the rest of the visit. Fetching all six up front would pull a few
 * hundred rows the visitor may never look at.
 *
 * The active tab is mirrored into the URL hash so the Home page previews can deep-link
 * straight to a category and the URL stays shareable.
 *
 * The hash value is read from window.location rather than useSearchParams on
 * purpose: useSearchParams opts the whole route out of prerendering, which left
 * the page's heading, tab bar and copy absent from the served HTML. Reading it
 * after mount keeps all of that server-rendered for crawlers, at the cost of
 * deep links showing the first tab for one frame before switching.
 */

export default function ResearchPage() {
  const [active, setActive] = useState(RESEARCH_TABS[0].key);
  const [cache, setCache] = useState({});
  const [status, setStatus] = useState({});
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("All");

  const tab = RESEARCH_TABS.find((t) => t.key === active) ?? RESEARCH_TABS[0];

  // Apply a hash tab on mount and convert old ?tab= links to hashes.
  useEffect(() => {
    const applyFromUrl = () => {
      const url = new URL(window.location.href);
      const legacyTab = url.searchParams.get("tab");
      const hashValue = url.hash.slice(1);
      const hashTab = RESEARCH_TABS.find(
        (item) =>
          toHashName(item.label) === hashValue || item.key === hashValue
      );
      const legacyTabItem = RESEARCH_TABS.find(
        (item) => item.key === legacyTab
      );
      const selectedTab = hashTab || legacyTabItem;

      if (selectedTab) setActive(selectedTab.key);

      if (legacyTab || (hashTab && hashTab.key === hashValue)) {
        url.searchParams.delete("tab");
        if (selectedTab) url.hash = toHashName(selectedTab.label);
        window.history.replaceState(window.history.state, "", url);
      }
    };
    applyFromUrl();
    window.addEventListener("hashchange", applyFromUrl);
    window.addEventListener("popstate", applyFromUrl);
    return () => {
      window.removeEventListener("hashchange", applyFromUrl);
      window.removeEventListener("popstate", applyFromUrl);
    };
  }, []);

  // Tracks which tabs have had a request started, so switching away and back
  // doesn't refetch. Deliberately a ref, not state: keeping it in the effect's
  // dependency list would make the effect re-run on its own setState and abort
  // the very request it just started.
  const requested = useRef({});

  // Fetch the active tab's data once, the first time it is opened.
  useEffect(() => {
    const { key, endpoint } = tab;
    if (!endpoint || requested.current[key]) return;
    requested.current[key] = true;

    setStatus((s) => ({ ...s, [key]: "loading" }));
    fetch(endpoint)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((rows) => {
        setCache((c) => ({ ...c, [key]: Array.isArray(rows) ? rows : [] }));
        setStatus((s) => ({ ...s, [key]: "done" }));
      })
      .catch(() => {
        // allow a retry on the next visit to this tab
        requested.current[key] = false;
        setStatus((s) => ({ ...s, [key]: "error" }));
      });
  }, [tab]);

  function selectTab(key) {
    setActive(key);
    setQuery("");
    setYear("All");
    // Keep the selection shareable without a router navigation.
    const url = new URL(window.location.href);
    url.searchParams.delete("tab");
    const selectedTab = RESEARCH_TABS.find((item) => item.key === key);
    url.hash = toHashName(selectedTab?.label ?? key);
    window.history.replaceState(window.history.state, "", url);
  }

  const rows = cache[tab.key] || [];

  const years = useMemo(() => {
    if (!tab.yearField) return [];
    const set = new Set(rows.map((r) => r[tab.yearField]).filter(Boolean));
    return ["All", ...Array.from(set).sort().reverse()];
  }, [rows, tab.yearField]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (tab.yearField && year !== "All" && String(r[tab.yearField]) !== String(year)) return false;
      if (!q) return true;
      return (tab.searchFields || []).some((f) =>
        String(r[f] ?? "").toLowerCase().includes(q)
      );
    });
  }, [rows, query, year, tab]);

  return (
    // No hero here on purpose: every inner page gets its title and breadcrumbs
    // from ConditionalBanner (see the "/research" entry there), and a second
    // custom hero made this page look off-brand next to the rest of the site.
    // Also a <div>, not <main> - ConditionalLayout already wraps pages in <main>.
    <div className="min-h-screen bg-white font-sans">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-[60px]">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Research categories">
          {RESEARCH_TABS.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectTab(t.key)}
                className={[
                  "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-200",
                  isActive
                    ? "border-purple-700 bg-purple-700 text-white shadow-[0_10px_25px_rgba(88,28,135,0.25)]"
                    : "border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-purple-300 hover:text-purple-800",
                ].join(" ")}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <p className="mt-5 max-w-[760px] text-[15px] leading-7 text-slate-600">{tab.blurb}</p>

        {tab.external ? (
          <>
          <div className="mt-6 flex flex-col gap-4 rounded-[22px] border border-purple-100 bg-purple-50/40 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[22px] font-bold text-slate-900">{tab.external.title}</h2>
              <p className="mt-1 text-[15px] text-slate-600">{tab.external.subtitle}</p>
              <p className="mt-2 text-[12.5px] font-semibold uppercase tracking-wide text-purple-800">
                ISSN {tab.external.issn}
              </p>
            </div>
            <a
              href={tab.external.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-700 via-purple-600 to-brandPurple px-7 py-3 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Visit Sugyaan &rarr;
            </a>
          </div>
          {tab.external.currentIssue && (
            <div className="mt-4 flex flex-col gap-4 rounded-[22px] border border-purple-100 bg-white p-8 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-[19px] font-bold text-slate-900">Current issue</h3>
                <p className="mt-1 text-[15px] text-slate-600">{tab.external.currentIssue.label}</p>
              </div>
              <a
                href={tab.external.currentIssue.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-purple-700 px-7 py-3 text-[14px] font-semibold text-purple-800 transition-colors hover:bg-purple-50"
              >
                Read the issue (PDF, {tab.external.currentIssue.size})
              </a>
            </div>
          )}
          </>
        ) : (
          <>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${tab.label.toLowerCase()}...`}
                className="w-full rounded-full border border-slate-200 px-5 py-2.5 text-[14px] outline-none transition-colors focus:border-purple-400 sm:max-w-[380px]"
              />
              {years.length > 1 && (
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="rounded-full border border-slate-200 px-5 py-2.5 text-[14px] outline-none focus:border-purple-400"
                  aria-label="Filter by year"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y === "All" ? "All years" : `${y}-${String(Number(y) + 1).slice(-2)}`}
                    </option>
                  ))}
                </select>
              )}
              <span className="text-[13px] text-slate-500">
                {status[tab.key] === "done" && `${filtered.length} of ${rows.length} records`}
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-[18px] border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="border-b border-slate-200 px-4 py-3 text-[12.5px] font-semibold uppercase tracking-wide text-slate-600">#</th>
                      {tab.columns.map((c) => (
                        <th
                          key={c.field}
                          className={`border-b border-slate-200 px-4 py-3 text-[12.5px] font-semibold uppercase tracking-wide text-slate-600 ${c.wide ? "min-w-[320px]" : ""}`}
                        >
                          {c.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {status[tab.key] === "loading" && (
                      <tr>
                        <td colSpan={tab.columns.length + 1} className="px-4 py-10 text-center text-[14px] text-slate-500">
                          Loading {tab.label.toLowerCase()}...
                        </td>
                      </tr>
                    )}
                    {status[tab.key] === "error" && (
                      <tr>
                        <td colSpan={tab.columns.length + 1} className="px-4 py-10 text-center text-[14px] text-red-600">
                          Could not load {tab.label.toLowerCase()}. Please try again later.
                        </td>
                      </tr>
                    )}
                    {status[tab.key] === "done" && filtered.length === 0 && (
                      <tr>
                        <td colSpan={tab.columns.length + 1} className="px-4 py-10 text-center text-[14px] text-slate-500">
                          No records match your search.
                        </td>
                      </tr>
                    )}
                    {filtered.map((r, i) => (
                      <tr key={r.id ?? i} className="align-top odd:bg-white even:bg-slate-50/50 hover:bg-purple-50/40">
                        <td className="border-b border-slate-100 px-4 py-3 text-[13px] text-slate-400">{i + 1}</td>
                        {tab.columns.map((c) => (
                          <td
                            key={c.field}
                            className={`border-b border-slate-100 px-4 py-3 text-[13.5px] leading-relaxed ${c.field === "year" ? "whitespace-nowrap" : ""} ${
                              c.wide ? "font-medium text-slate-900" : "text-slate-600"
                            }`}
                          >
                            {c.field === "year"
                              ? r[c.field]
                                ? /^\d{4}$/.test(String(r[c.field]).trim())
                                  ? `${r[c.field]}-${String(Number(r[c.field]) + 1).slice(-2)}`
                                  : r[c.field]
                                : <span className="text-slate-300">&mdash;</span>
                              : r[c.field] || <span className="text-slate-300">&mdash;</span>
                            }
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
