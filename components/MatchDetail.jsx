import React, { useMemo, useState } from "react";
import {
  formatDay,
  formatSignedFa,
  getStandings,
  kickoffTime,
  numberFa
} from "../data.js";
import { ArrowIcon, FanPollWidget, STATUS_NAMES, TeamCrest, TvIcon } from "./LiveShared.jsx";
import { StandingsTable } from "./StandingsPanel.jsx";
import MatchComments from "./MatchComments.jsx";
import MatchLineupPitch, { getMotmSummary } from "./MatchLineupPitch.jsx";
import MatchH2H from "./MatchH2H.jsx";

const STAT_ROWS = [
  { key: "possession", label: "مالکیت توپ", suffix: "٪" },
  { key: "shots", label: "مجموع شوت", suffix: "" },
  { key: "shotsOnTarget", label: "شوت در چارچوب", suffix: "" },
  { key: "corners", label: "کرنر", suffix: "" },
  { key: "fouls", label: "خطا", suffix: "" }
];

function StatComparison({ stats, homeName, awayName }) {
  return (
    <div className="detail-card">
      <div className="detail-card-head">
        <h2 className="detail-card-title">آمار پایه مسابقه</h2>
        <span className="detail-card-meta">
          <span>{homeName}</span>
          <span aria-hidden="true">•</span>
          <span>{awayName}</span>
        </span>
      </div>

      <div className="stats-list">
        {STAT_ROWS.map((row) => {
          const pair = stats[row.key];
          if (!pair) return null;
          const [homeVal, awayVal] = pair;
          const sum = homeVal + awayVal || 1;
          const homePct = Math.round((homeVal / sum) * 100);
          const awayPct = 100 - homePct;
          const homeLead = homeVal > awayVal;
          const awayLead = awayVal > homeVal;

          return (
            <div className="stat-row" key={row.key}>
              <div className="stat-values">
                <span className={`stat-num ${homeLead ? "is-lead" : ""}`}>
                  {numberFa.format(homeVal)}
                  {row.suffix}
                </span>
                <span className="stat-label">{row.label}</span>
                <span className={`stat-num ${awayLead ? "is-lead" : ""}`}>
                  {numberFa.format(awayVal)}
                  {row.suffix}
                </span>
              </div>
              <div className="stat-bars" aria-hidden="true">
                <div className="stat-track stat-track-home">
                  <span
                    className={`stat-fill ${homeLead ? "is-lead" : ""}`}
                    style={{ width: `${homePct}%` }}
                  />
                </div>
                <div className="stat-track stat-track-away">
                  <span
                    className={`stat-fill ${awayLead ? "is-lead" : ""}`}
                    style={{ width: `${awayPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MatchKeyEvents({ match }) {
  const homeStarters = match.lineups?.home?.starters || [];
  const awayStarters = match.lineups?.away?.starters || [];
  const scorers = match.scorers || [];

  const assists = [
    ...homeStarters.filter((p) => p.assist > 0).map((p) => ({ side: "home", name: p.name, count: p.assist })),
    ...awayStarters.filter((p) => p.assist > 0).map((p) => ({ side: "away", name: p.name, count: p.assist }))
  ];
  const yellows = [
    ...homeStarters.filter((p) => p.yellow).map((p) => ({ side: "home", name: p.name })),
    ...awayStarters.filter((p) => p.yellow).map((p) => ({ side: "away", name: p.name }))
  ];

  if (!scorers.length && !assists.length && !yellows.length) return null;

  return (
    <div className="detail-card">
      <div className="detail-card-head">
        <h2 className="detail-card-title">رویدادهای ثبت‌شده مسابقه</h2>
        <span className="detail-card-meta">گلزنان و اخطارها</span>
      </div>

      <div className="events-cols">
        <div className="events-side">
          <div className="events-side-title">{match.home.name}</div>
          {scorers.filter((s) => s.side === "home").map((s, i) => (
            <div className="event-row" key={`hs-${i}`}>
              <span className="event-tag is-goal">گل</span>
              <span className="event-player">{s.player}</span>
              {s.note && <span className="event-note">({s.note})</span>}
            </div>
          ))}
          {assists.filter((a) => a.side === "home").map((a, i) => (
            <div className="event-row" key={`ha-${i}`}>
              <span className="event-tag is-assist">پاس گل</span>
              <span className="event-player">{a.name}</span>
            </div>
          ))}
          {yellows.filter((y) => y.side === "home").map((y, i) => (
            <div className="event-row" key={`hy-${i}`}>
              <span className="event-tag is-yellow">کارت زرد</span>
              <span className="event-player">{y.name}</span>
            </div>
          ))}
          {!scorers.some((s) => s.side === "home") &&
            !assists.some((a) => a.side === "home") &&
            !yellows.some((y) => y.side === "home") && (
              <div className="event-empty">موردی ثبت نشده</div>
            )}
        </div>

        <div className="events-side">
          <div className="events-side-title">{match.away.name}</div>
          {scorers.filter((s) => s.side === "away").map((s, i) => (
            <div className="event-row" key={`as-${i}`}>
              <span className="event-tag is-goal">گل</span>
              <span className="event-player">{s.player}</span>
              {s.note && <span className="event-note">({s.note})</span>}
            </div>
          ))}
          {assists.filter((a) => a.side === "away").map((a, i) => (
            <div className="event-row" key={`aa-${i}`}>
              <span className="event-tag is-assist">پاس گل</span>
              <span className="event-player">{a.name}</span>
            </div>
          ))}
          {yellows.filter((y) => y.side === "away").map((y, i) => (
            <div className="event-row" key={`ay-${i}`}>
              <span className="event-tag is-yellow">کارت زرد</span>
              <span className="event-player">{y.name}</span>
            </div>
          ))}
          {!scorers.some((s) => s.side === "away") &&
            !assists.some((a) => a.side === "away") &&
            !yellows.some((y) => y.side === "away") && (
              <div className="event-empty">موردی ثبت نشده</div>
            )}
        </div>
      </div>
    </div>
  );
}

const QUICK_FORM_MAP = {
  W: { short: "ب", cls: "is-win" },
  D: { short: "م", cls: "is-draw" },
  L: { short: "ش", cls: "is-loss" }
};

function MatchSummaryBridge({ match, onOpenTab }) {
  const homeForm = match.recentForm?.home || [];
  const awayForm = match.recentForm?.away || [];
  const summary = match.h2h?.summary;

  return (
    <div className="detail-card">
      <div className="detail-card-head">
        <h2 className="detail-card-title">چشم‌انداز سریع و دسترسی بخش‌ها</h2>
        {summary && (
          <span className="detail-card-meta">
            رویارویی: {numberFa.format(summary.homeWins)}–{numberFa.format(summary.draws)}–{numberFa.format(summary.awayWins)}
          </span>
        )}
      </div>

      {(homeForm.length > 0 || awayForm.length > 0) && (
        <div className="bridge-forms">
          <div className="bridge-form-item">
            <span className="bridge-team">{match.home.name}</span>
            <div className="bridge-dots">
              {homeForm.map((f, idx) => {
                const m = QUICK_FORM_MAP[f.res] || QUICK_FORM_MAP.D;
                return (
                  <span key={`bh-${idx}`} className={`bridge-dot ${m.cls}`}>{m.short}</span>
                );
              })}
            </div>
          </div>
          <div className="bridge-form-item">
            <span className="bridge-team">{match.away.name}</span>
            <div className="bridge-dots">
              {awayForm.map((f, idx) => {
                const m = QUICK_FORM_MAP[f.res] || QUICK_FORM_MAP.D;
                return (
                  <span key={`ba-${idx}`} className={`bridge-dot ${m.cls}`}>{m.short}</span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="bridge-actions">
        <button type="button" className="bridge-btn" onClick={() => onOpenTab("lineups")}>
          <span>{match.status === "scheduled" ? "ترکیب احتمالی و ستاره بازی" : "ترکیب زمین و بهترین بازیکن"}</span>
          <ArrowIcon direction="left" />
        </button>
        <button type="button" className="bridge-btn" onClick={() => onOpenTab("h2h")}>
          <span>تقابل روبرو و جزئیات فرم</span>
          <ArrowIcon direction="left" />
        </button>
      </div>
    </div>
  );
}

function PreMatchComparison({ match, standings }) {
  const homeRow = standings.find((r) => r.teamKey === match.home.key);
  const awayRow = standings.find((r) => r.teamKey === match.away.key);

  if (!homeRow || !awayRow) {
    return (
      <div className="detail-card">
        <h2 className="detail-card-title">پیش از شروع مسابقه</h2>
        <p className="detail-empty-note">
          آمار پایه و گلزنان این مسابقه هم‌زمان با آغاز بازی به وقت تهران ({kickoffTime(match.kickoff)}) در این بخش نمایش داده می‌شود.
        </p>
      </div>
    );
  }

  const rows = [
    {
      label: "رتبه در لیگ",
      home: numberFa.format(homeRow.rank),
      away: numberFa.format(awayRow.rank),
      homeLead: homeRow.rank < awayRow.rank,
      awayLead: awayRow.rank < homeRow.rank
    },
    {
      label: "امتیاز فصل",
      home: numberFa.format(homeRow.points),
      away: numberFa.format(awayRow.points),
      homeLead: homeRow.points > awayRow.points,
      awayLead: awayRow.points > homeRow.points
    },
    {
      label: "تعداد برد",
      home: numberFa.format(homeRow.won),
      away: numberFa.format(awayRow.won),
      homeLead: homeRow.won > awayRow.won,
      awayLead: awayRow.won > homeRow.won
    },
    {
      label: "تفاضل گل",
      home: formatSignedFa(homeRow.goalDiff),
      away: formatSignedFa(awayRow.goalDiff),
      homeLead: homeRow.goalDiff > awayRow.goalDiff,
      awayLead: awayRow.goalDiff > homeRow.goalDiff
    }
  ];

  return (
    <div className="detail-card">
      <div className="detail-card-head">
        <h2 className="detail-card-title">
          {match.competition === "hazfi" ? "مقایسه دو تیم در لیگ برتر" : "مقایسه دو تیم پیش از شروع"}
        </h2>
        <span className="detail-card-meta">شروع {kickoffTime(match.kickoff)}</span>
      </div>
      <div className="prematch-grid">
        {rows.map((r) => (
          <div className="prematch-row" key={r.label}>
            <span className={`prematch-val ${r.homeLead ? "is-lead" : ""}`} dir="ltr">{r.home}</span>
            <span className="prematch-label">{r.label}</span>
            <span className={`prematch-val ${r.awayLead ? "is-lead" : ""}`} dir="ltr">{r.away}</span>
          </div>
        ))}
      </div>
      <p className="detail-footnote">
        آمار جریان بازی و نام گلزنان پس از ثبت رسمی در سیستم نمایش داده می‌شود.
      </p>
    </div>
  );
}

export default function MatchDetail({
  match,
  competitionName,
  day,
  today,
  userVote,
  userMotmId,
  comments,
  likedIds,
  onVote,
  onVoteMotm,
  onAddComment,
  onAddReply,
  onToggleLike,
  onBack
}) {
  const [tab, setTab] = useState("summary");
  const [expandedArticle, setExpandedArticle] = useState(match.relatedArticles?.[0]?.id || null);

  const scored = match.homeScore !== null && match.awayScore !== null;
  const isLive = match.status === "live";
  const standingsSlug = match.competition === "hazfi" ? "iran" : match.competition;

  const standings = useMemo(() => getStandings(standingsSlug), [standingsSlug]);
  const homeScorers = useMemo(() => (match.scorers || []).filter((s) => s.side === "home"), [match.scorers]);
  const awayScorers = useMemo(() => (match.scorers || []).filter((s) => s.side === "away"), [match.scorers]);
  const motmLeader = useMemo(() => getMotmSummary(match, userMotmId).leader, [match, userMotmId]);

  const scrollToComments = () => {
    const el = document.getElementById("match-fan-pulse");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openTab = (nextTab) => {
    setTab(nextTab);
    const el = document.getElementById("match-center-tabs");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="match-detail-view">
      <div className="detail-topbar">
        <button type="button" className="back-btn" onClick={onBack}>
          <ArrowIcon direction="right" />
          <span>بازگشت به نتایج زنده</span>
        </button>
        <div className="detail-crumb">
          <span>{competitionName}</span>
          {match.round && (
            <>
              <span aria-hidden="true">•</span>
              <span>{match.round}</span>
            </>
          )}
        </div>
      </div>

      {/* Atmospheric Stadium Scoreboard */}
      <section
        className={`scoreboard-hero ${isLive ? "is-live" : ""}`}
        style={{
          "--home-glow": match.home.color,
          "--away-glow": match.away.color
        }}
        aria-label={`نتیجه ${match.home.name} و ${match.away.name}`}
      >
        <div className="scoreboard-ambient" aria-hidden="true" />
        <div className="scoreboard-inner">
          <div className="scoreboard-status-row">
            <span className={`featured-status ${isLive ? "is-live" : ""}`}>
              {STATUS_NAMES[match.status]}
              {match.status === "scheduled" && (
                <>
                  <span aria-hidden="true">•</span>
                  <time dateTime={match.kickoff}>{kickoffTime(match.kickoff)}</time>
                </>
              )}
            </span>
            <span className="scoreboard-date-light">{formatDay(day, today)}</span>
          </div>

          <div className="scoreboard-main">
            <div className="scoreboard-team home">
              <TeamCrest team={match.home} size="xl" />
              <bdi className="scoreboard-team-name">{match.home.name}</bdi>
              <span className="scoreboard-side-hint">میزبان</span>
            </div>

            <div
              className={`scoreboard-score ${isLive ? "is-live" : ""}`}
              dir="ltr"
              aria-label={
                scored
                  ? `${match.home.name} ${match.homeScore}، ${match.away.name} ${match.awayScore}`
                  : "نتیجه مشخص نیست"
              }
            >
              {scored ? (
                <>
                  <bdi>{numberFa.format(match.awayScore)}</bdi>
                  <span className="score-sep">–</span>
                  <bdi>{numberFa.format(match.homeScore)}</bdi>
                </>
              ) : (
                <span>—</span>
              )}
            </div>

            <div className="scoreboard-team away">
              <TeamCrest team={match.away} size="xl" />
              <bdi className="scoreboard-team-name">{match.away.name}</bdi>
              <span className="scoreboard-side-hint">میهمان</span>
            </div>
          </div>

          {(homeScorers.length > 0 || awayScorers.length > 0) && (
            <div className="scorers-strip" aria-label="گلزنان مسابقه">
              <div className="scorers-col home">
                {homeScorers.map((s, idx) => (
                  <div className="scorer-item" key={`h-${idx}`}>
                    <span>{s.player}</span>
                    {s.note && <span className="scorer-note">({s.note})</span>}
                  </div>
                ))}
              </div>
              <div className="scorers-divider" aria-hidden="true">گلزنان</div>
              <div className="scorers-col away">
                {awayScorers.map((s, idx) => (
                  <div className="scorer-item" key={`a-${idx}`}>
                    <span>{s.player}</span>
                    {s.note && <span className="scorer-note">({s.note})</span>}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="scoreboard-facts">
            <span>ساعت شروع: {kickoffTime(match.kickoff)}</span>
            <span aria-hidden="true">•</span>
            <span>{match.venue}</span>
            <span aria-hidden="true">•</span>
            <span className="tv-inline">
              <TvIcon />
              <span>{match.broadcast ? `پخش زنده: ${match.broadcast}` : "بدون پخش تلویزیونی"}</span>
            </span>
          </div>

          {motmLeader && (
            <button type="button" className="scoreboard-motm-strip" onClick={() => openTab("lineups")}>
              <span className="scoreboard-motm-label">
                {match.status === "scheduled" ? (
                  <>
                    ستاره پیش‌بینی‌شده هواداران: <strong>{motmLeader.player.name}</strong> ({numberFa.format(motmLeader.pct)}٪)
                  </>
                ) : (
                  <>
                    ستاره فعلی هواداران: <strong>{motmLeader.player.name}</strong> ({numberFa.format(motmLeader.pct)}٪)
                  </>
                )}
              </span>
              <span className="scoreboard-motm-cta">
                {match.status === "scheduled" ? "ترکیب احتمالی ←" : "ترکیب و رأی‌گیری ←"}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Prediction Card (supports League 3-way & Knockout 90m/ET/Penalties) */}
      <section className="detail-card" aria-label="پیش‌بینی نتیجه">
        <FanPollWidget match={match} userVote={userVote} onVote={onVote} />
      </section>

      {/* Match Center Tabs */}
      <div id="match-center-tabs" className="detail-tabs" role="tablist" aria-label="بخش‌های صفحه بازی">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "summary"}
          className={`detail-tab ${tab === "summary" ? "is-active" : ""}`}
          onClick={() => setTab("summary")}
        >
          آمار
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "lineups"}
          className={`detail-tab ${tab === "lineups" ? "is-active" : ""}`}
          onClick={() => setTab("lineups")}
        >
          ترکیب
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "h2h"}
          className={`detail-tab ${tab === "h2h" ? "is-active" : ""}`}
          onClick={() => setTab("h2h")}
        >
          رویارویی
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "standings"}
          className={`detail-tab ${tab === "standings" ? "is-active" : ""}`}
          onClick={() => setTab("standings")}
        >
          جدول
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "news"}
          className={`detail-tab ${tab === "news" ? "is-active" : ""}`}
          onClick={() => setTab("news")}
        >
          اخبار
        </button>
      </div>

      {tab === "summary" && (
        <div className="summary-stack">
          {match.stats ? (
            <>
              <StatComparison stats={match.stats} homeName={match.home.name} awayName={match.away.name} />
              <MatchKeyEvents match={match} />
            </>
          ) : (
            <PreMatchComparison match={match} standings={standings} />
          )}
          <MatchSummaryBridge match={match} onOpenTab={openTab} />
        </div>
      )}

      {tab === "lineups" && (
        <MatchLineupPitch
          match={match}
          userMotmId={userMotmId}
          onVoteMotm={onVoteMotm}
        />
      )}

      {tab === "h2h" && <MatchH2H match={match} />}

      {tab === "standings" && (
        <StandingsTable
          competitionSlug={standingsSlug}
          highlightTeams={[match.home.key, match.away.key]}
        />
      )}

      {tab === "news" && (
        <div className="detail-card">
          <div className="detail-card-head">
            <h2 className="detail-card-title">خبر رسمی بازی و مطالب مرتبط در طرفداری</h2>
          </div>

          {match.relatedArticles?.length ? (
            <div className="articles-list">
              {match.relatedArticles.map((article, idx) => {
                const isOpen = expandedArticle === article.id;
                const isOfficial = idx === 0;
                return (
                  <article className={`article-item ${isOpen ? "is-open" : ""}`} key={article.id}>
                    <button
                      type="button"
                      className="article-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setExpandedArticle(isOpen ? null : article.id)}
                    >
                      <div className="article-meta">
                        <span className="article-cat">{article.category}</span>
                        <span aria-hidden="true">•</span>
                        <span>{article.time}</span>
                      </div>
                      <h3 className="article-title">{article.title}</h3>
                    </button>
                    {isOpen && (
                      <div className="article-expanded">
                        <p className="article-summary">{article.summary}</p>
                        {isOfficial && (
                          <button type="button" className="jump-comments-btn" onClick={scrollToComments}>
                            مشاهده و ثبت دیدگاه روی این خبر ({numberFa.format(comments.reduce((a, c) => a + 1 + (c.replies?.length || 0), 0))})
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="detail-empty-note">هنوز مطلب مرتبطی برای این مسابقه ثبت نشده است.</p>
          )}
        </div>
      )}

      {/* Tarafdari Fan Pulse — Live Comments synced with Default Match News */}
      <MatchComments
        match={match}
        comments={comments}
        likedIds={likedIds}
        onAddComment={onAddComment}
        onAddReply={onAddReply}
        onToggleLike={onToggleLike}
      />
    </div>
  );
}
