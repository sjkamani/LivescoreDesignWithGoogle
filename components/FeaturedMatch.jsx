import React from "react";
import { kickoffTime, numberFa } from "../data.js";
import { ArrowIcon, CommentIcon, FanPollWidget, STATUS_NAMES, TeamCrest, TvIcon } from "./LiveShared.jsx";

export default function FeaturedMatch({
  match,
  competitionName,
  label = "بازی داغ روز",
  commentCount,
  userVote,
  onVote,
  onOpenMatch
}) {
  if (!match) return null;
  const scored = match.homeScore !== null && match.awayScore !== null;
  const isLive = match.status === "live";

  return (
    <section
      className={`featured-hero ${isLive ? "is-live" : ""}`}
      style={{
        "--home-glow": match.home.color,
        "--away-glow": match.away.color
      }}
      aria-label={label}
    >
      <div className="featured-ambient" aria-hidden="true" />

      <div className="featured-inner">
        <div className="featured-top">
          <div className="featured-kicker">
            <span className="featured-label">{label}</span>
            <span aria-hidden="true">•</span>
            <span>{competitionName}</span>
            {match.round && (
              <>
                <span aria-hidden="true">•</span>
                <span>{match.round}</span>
              </>
            )}
          </div>

          <div className={`featured-status ${isLive ? "is-live" : ""}`}>
            {STATUS_NAMES[match.status]}
            {match.status === "scheduled" && (
              <>
                <span aria-hidden="true">•</span>
                <time dateTime={match.kickoff}>{kickoffTime(match.kickoff)}</time>
              </>
            )}
          </div>
        </div>

        <button type="button" className="featured-match-btn" onClick={() => onOpenMatch(match.id)}>
          <div className="featured-teams">
            <div className="featured-team home">
              <bdi>{match.home.name}</bdi>
              <TeamCrest team={match.home} size="lg" />
            </div>

            <div
              className={`featured-score ${isLive ? "is-live" : ""}`}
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

            <div className="featured-team away">
              <TeamCrest team={match.away} size="lg" />
              <bdi>{match.away.name}</bdi>
            </div>
          </div>

          <div className="featured-meta-row">
            <div className="featured-meta-info">
              {match.broadcast && (
                <span className="tv-inline">
                  <TvIcon />
                  <span>{match.broadcast}</span>
                </span>
              )}
              {match.broadcast && <span aria-hidden="true">•</span>}
              <span className="tv-inline">
                <CommentIcon />
                <span>{numberFa.format(commentCount)} دیدگاه هواداران</span>
              </span>
            </div>
            <span className="featured-cta-text">
              <span>ورود به اتاق بازی</span>
              <ArrowIcon direction="left" />
            </span>
          </div>
        </button>

        <div className="featured-poll-wrap">
          <FanPollWidget match={match} userVote={userVote} onVote={onVote} compact onDark />
        </div>
      </div>
    </section>
  );
}
