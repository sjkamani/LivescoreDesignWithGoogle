import React, { useState } from "react";
import { numberFa } from "../data.js";
import { TeamCrest } from "./LiveShared.jsx";

const FORM_LABELS = {
  W: { short: "ب", full: "برد", cls: "is-win" },
  D: { short: "م", full: "مساوی", cls: "is-draw" },
  L: { short: "ش", full: "شکست", cls: "is-loss" }
};

function FormRow({ team, items, selectedIdx, onSelect }) {
  const activeItem = selectedIdx !== null && items[selectedIdx] ? items[selectedIdx] : null;
  const wins = items.filter((i) => i.res === "W").length;
  const draws = items.filter((i) => i.res === "D").length;
  const losses = items.filter((i) => i.res === "L").length;
  const formPts = wins * 3 + draws;

  return (
    <div className="form-team-block">
      <div className="form-team-row">
        <div className="form-team-id">
          <TeamCrest team={team} size="sm" />
          <div className="form-team-meta">
            <span className="form-team-name">{team.name}</span>
            <span className="form-team-record">
              {numberFa.format(formPts)} از {numberFa.format(items.length * 3)} امتیاز ({numberFa.format(wins)} برد • {numberFa.format(draws)} مساوی • {numberFa.format(losses)} شکست)
            </span>
          </div>
        </div>

        <div className="form-dots" role="group" aria-label={`فرم ۵ بازی اخیر ${team.name}`}>
          {items.map((item, idx) => {
            const meta = FORM_LABELS[item.res] || FORM_LABELS.D;
            const isSelected = selectedIdx === idx;
            const isLatest = idx === items.length - 1;
            return (
              <button
                key={`${team.key}-${idx}`}
                type="button"
                className={`form-badge ${meta.cls} ${isSelected ? "is-selected" : ""} ${isLatest ? "is-latest" : ""}`}
                aria-pressed={isSelected}
                aria-label={`${meta.full} ${item.score} مقابل ${item.opp} در ${item.date}`}
                onClick={() => onSelect(isSelected ? null : idx)}
              >
                <span>{meta.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div className="form-detail-strip" role="status">
          <span className={`form-detail-res ${(FORM_LABELS[activeItem.res] || FORM_LABELS.D).cls}`}>
            {(FORM_LABELS[activeItem.res] || FORM_LABELS.D).full}
          </span>
          <span className="form-detail-score" dir="ltr">{activeItem.score}</span>
          <span>مقابل {activeItem.opp}</span>
          <span aria-hidden="true">•</span>
          <span>{activeItem.home ? "میزبان" : "میهمان"}</span>
          <span aria-hidden="true">•</span>
          <span>{activeItem.date}</span>
          <span aria-hidden="true">•</span>
          <span>{activeItem.comp}</span>
        </div>
      )}
    </div>
  );
}

export default function MatchH2H({ match }) {
  const homeForm = match.recentForm?.home || [];
  const awayForm = match.recentForm?.away || [];
  const h2h = match.h2h;

  // Pre-select the latest match for Home so the interactive detail strip is immediately discoverable
  const [selectedHomeIdx, setSelectedHomeIdx] = useState(homeForm.length ? homeForm.length - 1 : null);
  const [selectedAwayIdx, setSelectedAwayIdx] = useState(null);

  const summary = h2h?.summary || { homeWins: 0, draws: 0, awayWins: 0, homeGoals: 0, awayGoals: 0 };
  const totalGames = summary.homeWins + summary.draws + summary.awayWins || 1;
  const homePct = Math.round((summary.homeWins / totalGames) * 100);
  const drawPct = Math.round((summary.draws / totalGames) * 100);
  const awayPct = Math.max(0, 100 - homePct - drawPct);
  const avgGoals = new Intl.NumberFormat("fa-IR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format((summary.homeGoals + summary.awayGoals) / totalGames);

  return (
    <div className="h2h-stack">
      {/* Recent 5-Match Form Card */}
      <section className="detail-card" aria-label="فرم ۵ بازی اخیر دو تیم">
        <div className="detail-card-head">
          <div>
            <h2 className="detail-card-title">فرم ۵ بازی اخیر دو تیم</h2>
            <p className="pitch-subtitle">روی هر نتیجه بزنید تا حریف و جزئیات آن بازی نمایش داده شود</p>
          </div>
          <span className="detail-card-meta">قدیمی‌تر ← جدیدترین</span>
        </div>

        <div className="form-list">
          <FormRow
            team={match.home}
            items={homeForm}
            selectedIdx={selectedHomeIdx}
            onSelect={setSelectedHomeIdx}
          />
          <FormRow
            team={match.away}
            items={awayForm}
            selectedIdx={selectedAwayIdx}
            onSelect={setSelectedAwayIdx}
          />
        </div>
      </section>

      {/* Head-to-Head Summary & Last 5 Meetings */}
      <section className="detail-card" aria-label="آمار و تاریخچه تقابل‌های روبرو">
        <div className="detail-card-head">
          <div>
            <h2 className="detail-card-title">تقابل‌های روبرو (H2H)</h2>
            <p className="pitch-subtitle">خلاصه ۱۰ دیدار رسمی اخیر و ۵ تقابل آخر دو تیم</p>
          </div>
          <span className="detail-card-meta">
            <span>{numberFa.format(summary.homeWins + summary.draws + summary.awayWins)} مسابقه</span>
            <span aria-hidden="true">•</span>
            <span>میانگین {avgGoals} گل</span>
          </span>
        </div>

        {/* 3-Way Ledger */}
        <div className="h2h-ledger">
          <div className="h2h-stat home">
            <span className="h2h-stat-num" style={{ color: match.home.color }}>
              {numberFa.format(summary.homeWins)}
            </span>
            <span className="h2h-stat-label">برد {match.home.name}</span>
            <span className="h2h-stat-goals">{numberFa.format(summary.homeGoals)} گل زده</span>
          </div>

          <div className="h2h-stat draw">
            <span className="h2h-stat-num">{numberFa.format(summary.draws)}</span>
            <span className="h2h-stat-label">تساوی</span>
            <span className="h2h-stat-goals">مجموع {numberFa.format(summary.homeGoals + summary.awayGoals)} گل</span>
          </div>

          <div className="h2h-stat away">
            <span className="h2h-stat-num" style={{ color: match.away.color }}>
              {numberFa.format(summary.awayWins)}
            </span>
            <span className="h2h-stat-label">برد {match.away.name}</span>
            <span className="h2h-stat-goals">{numberFa.format(summary.awayGoals)} گل زده</span>
          </div>
        </div>

        {/* 3-Segment Ratio Bar */}
        <div className="h2h-bar" aria-hidden="true">
          <span
            className="h2h-bar-seg"
            style={{ width: `${homePct}%`, background: match.home.color }}
          />
          <span
            className="h2h-bar-seg is-draw"
            style={{ width: `${drawPct}%` }}
          />
          <span
            className="h2h-bar-seg"
            style={{ width: `${awayPct}%`, background: match.away.color }}
          />
        </div>

        {/* 5 Recent Direct Meetings */}
        {h2h?.meetings?.length > 0 && (
          <div className="h2h-meetings">
            <h3 className="h2h-meetings-title">۵ تقابل اخیر دو تیم</h3>
            <div className="h2h-meetings-list">
              {h2h.meetings.map((m) => {
                const homeWon = m.homeScore > m.awayScore;
                const awayWon = m.awayScore > m.homeScore;
                return (
                  <div className="h2h-meeting-row" key={m.id}>
                    <div className="h2h-meeting-meta">
                      <span>{m.comp}</span>
                      <span aria-hidden="true">•</span>
                      <span>{m.date}</span>
                    </div>
                    <div className="h2h-meeting-teams">
                      <span className={`h2h-m-team home ${homeWon ? "is-winner" : ""}`}>
                        {m.homeName}
                      </span>
                      <span className="h2h-m-score" dir="ltr">
                        <bdi>{numberFa.format(m.awayScore)}</bdi>
                        <span className="score-sep">–</span>
                        <bdi>{numberFa.format(m.homeScore)}</bdi>
                      </span>
                      <span className={`h2h-m-team away ${awayWon ? "is-winner" : ""}`}>
                        {m.awayName}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
