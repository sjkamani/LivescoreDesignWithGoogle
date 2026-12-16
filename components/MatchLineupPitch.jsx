import React, { useMemo, useState } from "react";
import { numberFa } from "../data.js";
import { TeamCrest } from "./LiveShared.jsx";

function StarIcon({ filled = false }) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
      <path
        d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.34l-5.7 2.99 1.09-6.34L2.78 9.5l6.37-.93L12 2.8z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BallIcon() {
  return (
    <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
      <circle cx="8" cy="8" r="6.8" fill="#ffffff" stroke="#181c22" strokeWidth="1.2" />
      <path d="M8 4.4l2.4 1.7-.9 2.8H6.5l-.9-2.8L8 4.4z" fill="#181c22" />
    </svg>
  );
}

function formatRatingFa(val) {
  if (val === null || val === undefined) return "";
  return new Intl.NumberFormat("fa-IR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(val);
}

function computePitchCoords(starters, side, viewMode) {
  const maxRow = Math.max(...starters.map((p) => p.row), 3);

  return starters.map((player) => {
    const t = maxRow === 0 ? 0 : player.row / maxRow; // 0 = GK, 1 = striker
    let yPct;
    let xPct;

    if (viewMode === "both") {
      if (side === "home") {
        // Upper half: GK near top (7%), striker near halfway line (44%)
        yPct = 7.5 + t * 36.5;
        xPct = player.col;
      } else {
        // Lower half: GK near bottom (92.5%), striker near halfway line (56%)
        yPct = 92.5 - t * 36.5;
        xPct = 100 - player.col;
      }
    } else {
      // Single-team focused view: generous vertical spread from 13% to 85%
      yPct = side === "home" ? 13 + t * 72 : 87 - t * 72;
      xPct = side === "home" ? player.col : 100 - player.col;
    }

    return {
      ...player,
      xPct,
      yPct
    };
  });
}

export function getMotmSummary(match, userMotmId) {
  const homeStarters = match.lineups?.home?.starters || [];
  const awayStarters = match.lineups?.away?.starters || [];
  const allPlayers = [...homeStarters, ...awayStarters];
  if (!allPlayers.length) return { leader: null, candidates: [], totalVotes: 0 };

  const playerMap = Object.fromEntries(allPlayers.map((p) => [p.id, p]));
  const baseVotes = match.motm?.votes || {};
  const featuredIds = [...(match.motm?.featuredIds || [])];

  if (userMotmId && playerMap[userMotmId] && !featuredIds.includes(userMotmId)) {
    featuredIds.push(userMotmId);
  }

  const voteEntries = featuredIds
    .map((id) => {
      const player = playerMap[id];
      if (!player) return null;
      const team = player.side === "home" ? match.home : match.away;
      const votes = (baseVotes[id] || 0) + (userMotmId === id ? 1 : 0);
      return { player, team, votes };
    })
    .filter(Boolean);

  const totalVotes = voteEntries.reduce((sum, e) => sum + e.votes, 0) || 1;
  const candidates = voteEntries
    .map((entry) => ({
      ...entry,
      pct: Math.round((entry.votes / totalVotes) * 100)
    }))
    .sort((a, b) => b.votes - a.votes);

  return {
    leader: candidates[0] || null,
    candidates,
    totalVotes
  };
}

export default function MatchLineupPitch({ match, userMotmId, onVoteMotm }) {
  const [pitchFocus, setPitchFocus] = useState("both"); // "both" | "home" | "away"
  const [selectedId, setSelectedId] = useState(null);

  const homeLineup = match.lineups?.home;
  const awayLineup = match.lineups?.away;
  const isConfirmed = Boolean(match.lineups?.confirmed);
  const isScheduled = match.status === "scheduled";

  const motmSummary = useMemo(
    () => getMotmSummary(match, userMotmId),
    [match, userMotmId]
  );

  const pitchPlayers = useMemo(() => {
    if (!homeLineup || !awayLineup) return [];
    const list = [];
    if (pitchFocus === "both" || pitchFocus === "home") {
      list.push(...computePitchCoords(homeLineup.starters, "home", pitchFocus));
    }
    if (pitchFocus === "both" || pitchFocus === "away") {
      list.push(...computePitchCoords(awayLineup.starters, "away", pitchFocus));
    }
    return list;
  }, [homeLineup, awayLineup, pitchFocus]);

  const selectedPlayer = useMemo(() => {
    if (!selectedId) return null;
    const all = [...(homeLineup?.starters || []), ...(awayLineup?.starters || [])];
    return all.find((p) => p.id === selectedId) || null;
  }, [selectedId, homeLineup, awayLineup]);

  const handleFocusChange = (nextFocus) => {
    setPitchFocus(nextFocus);
    if (selectedId && nextFocus !== "both") {
      const targetSide = nextFocus === "home" ? homeLineup?.starters : awayLineup?.starters;
      const existsInTarget = (targetSide || []).some((p) => p.id === selectedId);
      if (!existsInTarget) setSelectedId(null);
    }
  };

  if (!homeLineup || !awayLineup) {
    return (
      <div className="detail-card">
        <h2 className="detail-card-title">ترکیب تیم‌ها</h2>
        <p className="detail-empty-note">ترکیب رسمی این مسابقه هنوز اعلام نشده است.</p>
      </div>
    );
  }

  const leaderId = motmSummary.leader?.player?.id || null;

  return (
    <div className="lineup-stack">
      {/* Tactical Pitch Card */}
      <section className="detail-card pitch-card" aria-label="ترکیب تاکتیکی زمین بازی">
        <div className="detail-card-head">
          <div>
            <h2 className="detail-card-title">
              {isConfirmed ? "ترکیب رسمی در زمین" : "ترکیب احتمالی پیش از بازی"}
            </h2>
            <p className="pitch-subtitle">
              برای مشاهده مشخصات یا ثبت رأی بهترین بازیکن، روی هر بازیکن در زمین بزنید
            </p>
          </div>
          <div className="pitch-focus-tabs" role="group" aria-label="نمای زمین بازی">
            <button
              type="button"
              className={`pitch-focus-btn ${pitchFocus === "both" ? "is-active" : ""}`}
              aria-pressed={pitchFocus === "both"}
              onClick={() => handleFocusChange("both")}
            >
              هر دو تیم
            </button>
            <button
              type="button"
              className={`pitch-focus-btn ${pitchFocus === "home" ? "is-active" : ""}`}
              aria-pressed={pitchFocus === "home"}
              onClick={() => handleFocusChange("home")}
            >
              {match.home.name}
            </button>
            <button
              type="button"
              className={`pitch-focus-btn ${pitchFocus === "away" ? "is-active" : ""}`}
              aria-pressed={pitchFocus === "away"}
              onClick={() => handleFocusChange("away")}
            >
              {match.away.name}
            </button>
          </div>
        </div>

        {/* Formations Header Strip */}
        <div className="formations-bar">
          <div className="formation-side home">
            <span className="formation-swatch" style={{ background: match.home.color }} />
            <span className="formation-team">{match.home.name}</span>
            <span className="formation-code" dir="ltr">{homeLineup.formation}</span>
          </div>
          <span className="formation-vs" aria-hidden="true">در برابر</span>
          <div className="formation-side away">
            <span className="formation-code" dir="ltr">{awayLineup.formation}</span>
            <span className="formation-team">{match.away.name}</span>
            <span className="formation-swatch" style={{ background: match.away.color }} />
          </div>
        </div>

        {/* Football Pitch Canvas */}
        <div className={`pitch-board ${pitchFocus !== "both" ? "is-single" : ""}`}>
          <svg
            className="pitch-markings"
            viewBox="0 0 400 620"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect x="12" y="12" width="376" height="596" rx="4" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" />
            <line x1="12" y1="310" x2="388" y2="310" stroke="rgba(255,255,255,0.26)" strokeWidth="2" />
            <circle cx="200" cy="310" r="46" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="2" />
            <circle cx="200" cy="310" r="3" fill="rgba(255,255,255,0.38)" />
            <rect x="100" y="12" width="200" height="86" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="2" />
            <rect x="150" y="12" width="100" height="32" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="2" />
            <path d="M162 98 A 42 42 0 0 0 238 98" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="2" />
            <rect x="100" y="522" width="200" height="86" fill="none" stroke="rgba(255,255,255,0.26)" strokeWidth="2" />
            <rect x="150" y="576" width="100" height="32" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="2" />
            <path d="M162 522 A 42 42 0 0 1 238 522" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="2" />
          </svg>

          {(pitchFocus === "both" || pitchFocus === "home") && (
            <span className="pitch-corner-tag is-top">{match.home.name} • {homeLineup.formation}</span>
          )}
          {(pitchFocus === "both" || pitchFocus === "away") && (
            <span className="pitch-corner-tag is-bottom">{match.away.name} • {awayLineup.formation}</span>
          )}

          {pitchPlayers.map((player) => {
            const team = player.side === "home" ? match.home : match.away;
            const isSelected = selectedId === player.id;
            const isLeader = leaderId === player.id && !isScheduled;
            const isUserPick = userMotmId === player.id;
            const isGk = player.row === 0;

            return (
              <button
                key={player.id}
                type="button"
                className={`pitch-player ${isSelected ? "is-selected" : ""} ${isLeader ? "is-leader" : ""} ${isUserPick ? "is-user-pick" : ""}`}
                style={{
                  left: `${player.xPct}%`,
                  top: `${player.yPct}%`,
                  "--kit": isGk ? "#2b3545" : team.color,
                  "--kit-dark": isGk ? "#18202c" : team.colorDark
                }}
                aria-pressed={isSelected}
                aria-label={`${player.name}، شماره ${player.number}، ${player.pos}`}
                onClick={() => setSelectedId((cur) => (cur === player.id ? null : player.id))}
              >
                <span className="pitch-node">
                  <span className="pitch-num">{numberFa.format(player.number)}</span>
                  {player.captain && <span className="pitch-cap" title="کاپیتان">C</span>}
                  {player.goals > 0 && (
                    <span className="pitch-goal-dot" title="گلزن">
                      <BallIcon />
                    </span>
                  )}
                  {player.assist > 0 && !player.goals && (
                    <span className="pitch-assist-dot" title="پاس گل">A</span>
                  )}
                  {player.yellow && <span className="pitch-yellow-card" title="کارت زرد" />}
                  {player.rating !== null && (
                    <span className={`pitch-rating ${player.rating >= 8.0 ? "is-high" : ""}`}>
                      {formatRatingFa(player.rating)}
                    </span>
                  )}
                </span>
                <span className="pitch-name">{player.shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Pitch Legend */}
        <div className="pitch-legend" aria-label="راهنمای نشان‌های ترکیب">
          <span className="pitch-legend-item">
            <span className="legend-dot is-cap">C</span>
            <span>کاپیتان</span>
          </span>
          {!isScheduled && (
            <>
              <span className="pitch-legend-item">
                <BallIcon />
                <span>گل</span>
              </span>
              <span className="pitch-legend-item">
                <span className="legend-dot is-assist">A</span>
                <span>پاس گل</span>
              </span>
              <span className="pitch-legend-item">
                <span className="legend-card-yellow" aria-hidden="true" />
                <span>کارت زرد</span>
              </span>
              <span className="pitch-legend-item">
                <span className="legend-rating-high">۸٫۰+</span>
                <span>نمره برتر</span>
              </span>
            </>
          )}
        </div>

        {/* Selected Player Quick Inspector */}
        {selectedPlayer && (() => {
          const team = selectedPlayer.side === "home" ? match.home : match.away;
          const votedForSelected = userMotmId === selectedPlayer.id;
          return (
            <div className="player-focus-bar" role="region" aria-label="جزئیات بازیکن انتخاب‌شده">
              <div className="player-focus-info">
                <span
                  className="player-focus-num"
                  style={{ background: team.color }}
                >
                  {numberFa.format(selectedPlayer.number)}
                </span>
                <div className="player-focus-text">
                  <div className="player-focus-name">
                    <span>{selectedPlayer.name}</span>
                    {selectedPlayer.captain && <span className="player-focus-sub">• کاپیتان</span>}
                    {leaderId === selectedPlayer.id && !isScheduled && (
                      <span className="player-focus-sub">• پیشتاز ستاره زمین</span>
                    )}
                  </div>
                  <div className="player-focus-meta">
                    <span>{team.name}</span>
                    <span aria-hidden="true">•</span>
                    <span>{selectedPlayer.pos}</span>
                    {selectedPlayer.goals > 0 && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span>{numberFa.format(selectedPlayer.goals)} گل</span>
                      </>
                    )}
                    {selectedPlayer.assist > 0 && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span>{numberFa.format(selectedPlayer.assist)} پاس گل</span>
                      </>
                    )}
                    {selectedPlayer.yellow && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span>کارت زرد</span>
                      </>
                    )}
                    {selectedPlayer.rating !== null && (
                      <>
                        <span aria-hidden="true">•</span>
                        <span>امتیاز {formatRatingFa(selectedPlayer.rating)}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className={`player-focus-vote ${votedForSelected ? "is-voted" : ""}`}
                onClick={() => onVoteMotm(match.id, selectedPlayer.id)}
              >
                <StarIcon filled={votedForSelected} />
                <span>
                  {votedForSelected
                    ? "انتخاب شما ثبت شد"
                    : isScheduled
                      ? "انتخاب به‌عنوان ستاره بازی"
                      : "رأی به بهترین بازیکن زمین"}
                </span>
              </button>
            </div>
          );
        })()}
      </section>

      {/* Man of the Match (MOTM) Voting Card */}
      <section className="detail-card motm-card" aria-label="رأی‌گیری بهترین بازیکن زمین">
        <div className="detail-card-head">
          <div>
            <h2 className="detail-card-title">
              {isScheduled ? "ستاره کلیدی پیش از بازی از نگاه هواداران" : "بهترین بازیکن زمین (MOTM)"}
            </h2>
            <p className="pitch-subtitle">
              {isScheduled
                ? "به نظرت کدام بازیکن سرنوشت این مسابقه را رقم می‌زند؟"
                : "به بازیکن برتر مسابقه رأی بده یا از روی زمین بازیکن دلخواهت را انتخاب کن"}
            </p>
          </div>
          <span className="detail-card-meta">
            {numberFa.format(motmSummary.totalVotes)} رأی
          </span>
        </div>

        <div className="motm-list">
          {motmSummary.candidates.map((item, idx) => {
            const isPicked = userMotmId === item.player.id;
            const isFirst = idx === 0;
            const pctLabel =
              item.pct === 0 && item.votes > 0
                ? "کمتر از ۱٪"
                : `${numberFa.format(item.pct)}٪`;
            const barWidth = item.pct === 0 && item.votes > 0 ? 4 : item.pct;
            return (
              <button
                key={item.player.id}
                type="button"
                className={`motm-row ${isPicked ? "is-picked" : ""} ${isFirst ? "is-first" : ""}`}
                style={{ "--club-color": item.team.color }}
                aria-pressed={isPicked}
                onClick={() => onVoteMotm(match.id, item.player.id)}
              >
                <span className="motm-fill" style={{ width: `${barWidth}%` }} aria-hidden="true" />
                <span className="motm-row-main">
                  <span className="motm-jersey" style={{ background: item.team.color }}>
                    {numberFa.format(item.player.number)}
                  </span>
                  <span className="motm-player-info">
                    <span className="motm-player-name">
                      <span>{item.player.name}</span>
                      {isFirst && (
                        <span className="motm-leader-mark">
                          <StarIcon filled />
                          <span>پیشتاز</span>
                        </span>
                      )}
                    </span>
                    <span className="motm-player-sub">
                      <span>{item.team.name}</span>
                      <span aria-hidden="true">•</span>
                      <span>{item.player.pos}</span>
                      {item.player.goals > 0 && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span>{numberFa.format(item.player.goals)} گل</span>
                        </>
                      )}
                      {item.player.assist > 0 && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span>{numberFa.format(item.player.assist)} پاس گل</span>
                        </>
                      )}
                      {item.player.rating !== null && (
                        <>
                          <span aria-hidden="true">•</span>
                          <span>نمره {formatRatingFa(item.player.rating)}</span>
                        </>
                      )}
                    </span>
                  </span>
                </span>
                <span className="motm-row-stat">
                  <span className="motm-pct">{pctLabel}</span>
                  <span className="motm-vote-action">
                    {isPicked ? "رأی شما" : "ثبت رأی"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Coaches & Substitutes Bench */}
      <section className="detail-card" aria-label="سرمربیان و نیمکت ذخیره">
        <div className="detail-card-head">
          <h2 className="detail-card-title">سرمربیان و نیمکت ذخیره</h2>
        </div>

        <div className="bench-grid">
          <div className="bench-col">
            <div className="bench-team-head">
              <TeamCrest team={match.home} size="sm" />
              <div>
                <div className="bench-team-name">{match.home.name}</div>
                <div className="bench-coach">سرمربی: {homeLineup.coach}</div>
              </div>
            </div>
            <ul className="bench-list">
              {homeLineup.bench.map((sub) => (
                <li className="bench-item" key={sub.id}>
                  <span className="bench-num">{numberFa.format(sub.number)}</span>
                  <span className="bench-name">{sub.name}</span>
                  <span className="bench-pos">{sub.pos}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bench-col">
            <div className="bench-team-head">
              <TeamCrest team={match.away} size="sm" />
              <div>
                <div className="bench-team-name">{match.away.name}</div>
                <div className="bench-coach">سرمربی: {awayLineup.coach}</div>
              </div>
            </div>
            <ul className="bench-list">
              {awayLineup.bench.map((sub) => (
                <li className="bench-item" key={sub.id}>
                  <span className="bench-num">{numberFa.format(sub.number)}</span>
                  <span className="bench-name">{sub.name}</span>
                  <span className="bench-pos">{sub.pos}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
