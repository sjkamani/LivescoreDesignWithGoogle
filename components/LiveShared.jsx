import React from "react";
import { numberFa } from "../data.js";

export const STATUS_NAMES = {
  live: "زنده",
  scheduled: "شروع نشده",
  finished: "پایان بازی",
  cancelled: "لغو شده"
};

export function ArrowIcon({ direction }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-20" aria-hidden="true">
      {direction === "right" ? (
        <path fill="currentColor" d="M7.99 2.99a1 1 0 0 0-.697 1.717L14.586 12l-7.293 7.293a1 1 0 1 0 1.414 1.414l8-8a1 1 0 0 0 0-1.414l-8-8a1 1 0 0 0-.718-.303" />
      ) : (
        <path fill="currentColor" d="M15.996 2.99a1 1 0 0 1 .696 1.717L9.4 12l7.293 7.293a1 1 0 1 1-1.414 1.414l-8-8a1 1 0 0 1 0-1.414l8-8a1 1 0 0 1 .718-.303" />
      )}
    </svg>
  );
}

export function ChevronDownIcon({ rotated = false }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      className={`icon-18 chevron-rot ${rotated ? "is-rotated" : ""}`}
      aria-hidden="true"
    >
      <path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718" />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-18" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
      <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" d="M8 2.5v4M16 2.5v4M3 9.5h18" />
    </svg>
  );
}

export function TableIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-16" aria-hidden="true">
      <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

export function TvIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-14" aria-hidden="true">
      <rect x="3" y="6" width="18" height="12.5" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" d="M9 3.5 12 6l3-2.5M8.5 21h7" />
    </svg>
  );
}

export function CommentIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-14" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        d="M5 18.5 3.5 21l1.2-4.2A7.5 7.5 0 1 1 12 19.5a7.5 7.5 0 0 1-3.4-.8z"
      />
    </svg>
  );
}

export function HeartIcon({ filled = false }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill={filled ? "currentColor" : "none"} viewBox="0 0 24 24" className="icon-16" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        d="M12 20.2s-7.5-4.6-7.5-10.1a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.1-7.5 10.1Z"
      />
    </svg>
  );
}

export function TrophyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="icon-16" aria-hidden="true">
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
        d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a2 2 0 0 0 0 4h3m8-4h3a2 2 0 0 1 0 4h-3M12 13v4m-3.5 3h7"
      />
    </svg>
  );
}

export function TeamCrest({ team, size = "md" }) {
  const gradId = `cg-${team.key || team.initial}-${size}`;
  return (
    <span className={`crest crest-${size}`} aria-hidden="true">
      <svg viewBox="0 0 32 36">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={team.color} />
            <stop offset="100%" stopColor={team.colorDark || team.color} />
          </linearGradient>
        </defs>
        <path
          d="M16 1.8 29.2 6.8v12.1c0 7.1-6.9 12.1-13.2 15.1C9.7 31 2.8 26 2.8 18.9V6.8Z"
          fill={`url(#${gradId})`}
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.4"
        />
        <path
          d="M16 3.5 27.2 7.8v10.8c0 5.8-5.5 10-11.2 12.8V3.5Z"
          fill="rgba(255,255,255,0.12)"
        />
        <path d="M6.5 9.8 16 6l9.5 3.8" fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>
      <b>{team.initial}</b>
    </span>
  );
}

export function computePollTotal(poll, userChoice) {
  const base = Object.values(poll || {}).reduce((acc, n) => acc + n, 0);
  return base + (userChoice ? 1 : 0);
}

function getPollPercentages(poll, keys, userChoice) {
  const counts = {};
  let total = 0;
  for (const k of keys) {
    const val = (poll?.[k] || 0) + (userChoice === k ? 1 : 0);
    counts[k] = val;
    total += val;
  }
  const pcts = {};
  if (!total) {
    for (const k of keys) pcts[k] = 0;
    return { pcts, total: 0 };
  }
  let assigned = 0;
  keys.forEach((k, idx) => {
    if (idx === keys.length - 1) {
      pcts[k] = Math.max(0, 100 - assigned);
    } else {
      const p = Math.round((counts[k] / total) * 100);
      pcts[k] = p;
      assigned += p;
    }
  });
  return { pcts, total };
}

export function FanPollWidget({ match, userVote, onVote, compact = false, onDark = false }) {
  const isKnockout = match.matchType === "knockout";
  const isClosed = match.status === "finished" || match.status === "cancelled";
  const showResults = Boolean(userVote) || isClosed;

  if (isKnockout) {
    const keys = ["home90", "away90", "homeET", "awayET", "homePen", "awayPen"];
    const { pcts, total } = getPollPercentages(match.poll, keys, userVote);
    const groups = [
      {
        stage: "در ۹۰ دقیقه",
        options: [
          { key: "home90", label: `برد ${match.home.name}` },
          { key: "away90", label: `برد ${match.away.name}` }
        ]
      },
      {
        stage: "وقت اضافه",
        options: [
          { key: "homeET", label: `صعود ${match.home.name}` },
          { key: "awayET", label: `صعود ${match.away.name}` }
        ]
      },
      {
        stage: "ضربات پنالتی",
        options: [
          { key: "homePen", label: `صعود ${match.home.name}` },
          { key: "awayPen", label: `صعود ${match.away.name}` }
        ]
      }
    ];

    return (
      <div className={`poll-box is-knockout ${compact ? "is-compact" : ""} ${onDark ? "is-on-dark" : ""}`}>
        <div className="poll-head">
          <div className="poll-head-stack">
            <span className="poll-title">
              {isClosed
                ? "نتیجه پیش‌بینی هواداران (بازی حذفی)"
                : userVote
                  ? "پیش‌بینی بازی حذفی (رای شما ثبت شد)"
                  : "پیش‌بینی نتیجه و نحوه صعود"}
            </span>
            <span className="poll-subtitle">مسابقه تک‌حذفی • امکان وقت اضافه و پنالتی</span>
          </div>
          <span className="poll-total">{numberFa.format(total)} رای</span>
        </div>

        <div className="knockout-stages" role="group" aria-label={`پیش‌بینی بازی حذفی ${match.home.name} و ${match.away.name}`}>
          {groups.map((grp) => (
            <div className="knockout-stage-row" key={grp.stage}>
              <span className="knockout-stage-label">{grp.stage}</span>
              <div className="knockout-stage-opts">
                {grp.options.map((opt) => {
                  const selected = userVote === opt.key;
                  const pct = pcts[opt.key] || 0;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      disabled={isClosed}
                      className={`poll-opt ${selected ? "is-selected" : ""}`}
                      aria-pressed={selected}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (!isClosed) onVote(match.id, opt.key);
                      }}
                    >
                      <span
                        className="poll-opt-fill"
                        style={{ transform: `scaleX(${showResults ? pct / 100 : 0})` }}
                        aria-hidden="true"
                      />
                      <span className="poll-opt-content is-inline">
                        <span className="poll-opt-label">{opt.label}</span>
                        {showResults && <span className="poll-opt-pct">{numberFa.format(pct)}٪</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const keys = ["home", "draw", "away"];
  const { pcts, total } = getPollPercentages(match.poll, keys, userVote);
  const options = [
    { key: "home", label: `برد ${match.home.name}`, shortLabel: match.home.name },
    { key: "draw", label: "مساوی", shortLabel: "مساوی" },
    { key: "away", label: `برد ${match.away.name}`, shortLabel: match.away.name }
  ];

  return (
    <div className={`poll-box ${compact ? "is-compact" : ""} ${onDark ? "is-on-dark" : ""}`}>
      <div className="poll-head">
        <span className="poll-title">
          {isClosed
            ? "نتیجه پیش‌بینی هواداران پیش از بازی"
            : userVote
              ? "پیش‌بینی هواداران (رای شما ثبت شد)"
              : "پیش‌بینی شما از نتیجه چیست؟"}
        </span>
        <span className="poll-total">{numberFa.format(total)} رای</span>
      </div>

      <div className="poll-options" role="group" aria-label={`پیش‌بینی بازی ${match.home.name} و ${match.away.name}`}>
        {options.map((opt) => {
          const selected = userVote === opt.key;
          const pct = pcts[opt.key] || 0;
          return (
            <button
              key={opt.key}
              type="button"
              disabled={isClosed}
              className={`poll-opt ${selected ? "is-selected" : ""}`}
              aria-pressed={selected}
              onClick={(e) => {
                e.stopPropagation();
                if (!isClosed) onVote(match.id, opt.key);
              }}
            >
              <span
                className="poll-opt-fill"
                style={{ transform: `scaleX(${showResults ? pct / 100 : 0})` }}
                aria-hidden="true"
              />
              <span className="poll-opt-content">
                <span className="poll-opt-label">{compact ? opt.shortLabel : opt.label}</span>
                {showResults && <span className="poll-opt-pct">{numberFa.format(pct)}٪</span>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
