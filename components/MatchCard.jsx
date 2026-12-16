import React from "react";
import { kickoffTime, numberFa } from "../data.js";
import { CommentIcon, computePollTotal, STATUS_NAMES, TeamCrest, TvIcon } from "./LiveShared.jsx";

export default function MatchCard({ match, commentCount, userVote, onOpenMatch }) {
  const scored = match.homeScore !== null && match.awayScore !== null;
  const isLive = match.status === "live";
  const isKnockout = match.matchType === "knockout";
  const totalVotes = computePollTotal(match.poll, userVote);

  return (
    <article
      className={`match-card ${isLive ? "is-live" : ""}`}
      style={{ "--home-tint": match.home.color, "--away-tint": match.away.color }}
      aria-label={`${match.home.name} و ${match.away.name}`}
    >
      <button type="button" className="match-card-trigger" onClick={() => onOpenMatch(match.id)}>
        <div className="match-meta">
          <span className="match-context">
            {match.round && <span>{match.round}</span>}
            {isKnockout && (
              <>
                <span aria-hidden="true">•</span>
                <span className="knockout-kicker">حذفی</span>
              </>
            )}
            {match.broadcast && (
              <>
                <span aria-hidden="true">•</span>
                <span className="tv-inline">
                  <TvIcon />
                  <span>{match.broadcast}</span>
                </span>
              </>
            )}
          </span>

          <span className={`status ${isLive ? "is-live" : ""}`}>
            {STATUS_NAMES[match.status]}
            {match.status === "scheduled" && (
              <>
                <span aria-hidden="true">•</span>
                <time dateTime={match.kickoff}>{kickoffTime(match.kickoff)}</time>
              </>
            )}
          </span>
        </div>

        <div className="teams">
          <div className="team home">
            <bdi>{match.home.name}</bdi>
            <TeamCrest team={match.home} />
          </div>

          <div
            className={`score ${isLive ? "is-live" : ""}`}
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
              "—"
            )}
          </div>

          <div className="team away">
            <TeamCrest team={match.away} />
            <bdi>{match.away.name}</bdi>
          </div>
        </div>

        <div className="match-card-foot">
          <span className="match-foot-meta">
            <span className="tv-inline">
              <CommentIcon />
              <span>{numberFa.format(commentCount)} دیدگاه</span>
            </span>
            <span aria-hidden="true">•</span>
            <span>{userVote ? "رای ثبت شد" : `${numberFa.format(totalVotes)} پیش‌بینی`}</span>
          </span>
          <span className="match-foot-link">اتاق بازی</span>
        </div>
      </button>
    </article>
  );
}
