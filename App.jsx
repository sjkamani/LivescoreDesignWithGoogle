import React, { useEffect, useMemo, useState } from "react";
import { competitions, getFixtures, kickoffTime, numberFa, tehranDay } from "./data.js";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import MobileBottomNav from "./components/MobileBottomNav.jsx";
import DateStrip from "./components/DateStrip.jsx";
import FeaturedMatch from "./components/FeaturedMatch.jsx";
import MatchCard from "./components/MatchCard.jsx";
import MatchDetail from "./components/MatchDetail.jsx";
import StandingsModal from "./components/StandingsPanel.jsx";
import { ChevronDownIcon, TableIcon, TrophyIcon } from "./components/LiveShared.jsx";
import "./styles.css";

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function countCommentsTree(list) {
  return (list || []).reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0);
}

export default function App() {
  const today = tehranDay();
  const [day, setDay] = useState(today);
  const [filterMode, setFilterMode] = useState("all"); // "all" | "live" | "tv"
  const [activeMatchId, setActiveMatchId] = useState(null);
  const [standingsComp, setStandingsComp] = useState(null);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });
  const [votes, setVotes] = useState(() => readStorage("tf_live_votes", {}));
  const [motmVotes, setMotmVotes] = useState(() => readStorage("tf_live_motm", {}));
  const [userComments, setUserComments] = useState(() => readStorage("tf_live_comments", {}));
  const [userReplies, setUserReplies] = useState(() => readStorage("tf_live_replies", {}));
  const [likedIds, setLikedIds] = useState(() => readStorage("tf_live_comment_likes", {}));
  const [collapsedLeagues, setCollapsedLeagues] = useState(() => readStorage("tf_collapsed_leagues", {}));
  const [updated, setUpdated] = useState(() => new Date());
  const [loading, setLoading] = useState(false);

  const demo = new URLSearchParams(location.search).get("demo");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible" && !demo) setUpdated(new Date());
    };
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [demo]);

  const navigateDay = (nextDay) => {
    setActiveMatchId(null);
    setLoading(true);
    setDay(nextDay);
    if (filterMode === "live" && nextDay !== today) {
      setFilterMode("all");
    }
    window.setTimeout(() => {
      setUpdated(new Date());
      setLoading(false);
    }, 140);
  };

  const selectFilter = (nextMode) => {
    if (nextMode === filterMode) return;
    setLoading(true);
    setFilterMode(nextMode);
    if (nextMode === "live" && day !== today) {
      setDay(today);
    }
    window.setTimeout(() => {
      setUpdated(new Date());
      setLoading(false);
    }, 120);
  };

  const resetLive = () => {
    setStandingsComp(null);
    setActiveMatchId(null);
    if (day !== today || filterMode !== "all") {
      setDay(today);
      setFilterMode("all");
    }
  };

  const handleVote = (matchId, choice) => {
    setVotes((prev) => {
      const next = { ...prev, [matchId]: choice };
      writeStorage("tf_live_votes", next);
      return next;
    });
  };

  const handleVoteMotm = (matchId, playerId) => {
    setMotmVotes((prev) => {
      const next = { ...prev, [matchId]: playerId };
      writeStorage("tf_live_motm", next);
      return next;
    });
  };

  const handleAddComment = (matchId, payload) => {
    const newComment = {
      id: `uc-${Date.now()}`,
      author: payload.author,
      side: payload.side,
      text: payload.text,
      time: "هم‌اکنون",
      likes: 0,
      replies: []
    };
    setUserComments((prev) => {
      const list = prev[matchId] || [];
      const next = { ...prev, [matchId]: [newComment, ...list] };
      writeStorage("tf_live_comments", next);
      return next;
    });
  };

  const handleAddReply = (matchId, parentId, payload) => {
    const newReply = {
      id: `ur-${Date.now()}`,
      author: payload.author,
      side: payload.side,
      text: payload.text,
      time: "هم‌اکنون",
      likes: 0
    };
    setUserReplies((prev) => {
      const key = `${matchId}::${parentId}`;
      const list = prev[key] || [];
      const next = { ...prev, [key]: [...list, newReply] };
      writeStorage("tf_live_replies", next);
      return next;
    });
  };

  const handleToggleLike = (commentId) => {
    setLikedIds((prev) => {
      const next = { ...prev };
      if (next[commentId]) {
        delete next[commentId];
      } else {
        next[commentId] = true;
      }
      writeStorage("tf_live_comment_likes", next);
      return next;
    });
  };

  const toggleLeague = (slug) => {
    setCollapsedLeagues((prev) => {
      const next = { ...prev, [slug]: !prev[slug] };
      writeStorage("tf_collapsed_leagues", next);
      return next;
    });
  };

  const openMatch = (matchId) => {
    setActiveMatchId(matchId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dayFixtures = useMemo(() => {
    if (demo === "empty") return [];
    const targetDay = filterMode === "live" ? today : day;
    return getFixtures(targetDay, today);
  }, [day, today, filterMode, demo]);

  const getMatchComments = (match) => {
    const combined = [...(userComments[match.id] || []), ...(match.seedComments || [])];
    return combined.map((c) => {
      const extraReplies = userReplies[`${match.id}::${c.id}`] || [];
      return {
        ...c,
        replies: [...(c.replies || []), ...extraReplies]
      };
    });
  };

  const counts = useMemo(() => {
    return {
      all: dayFixtures.length,
      live: dayFixtures.filter((m) => m.status === "live").length,
      tv: dayFixtures.filter((m) => Boolean(m.broadcast)).length
    };
  }, [dayFixtures]);

  const visibleMatches = useMemo(() => {
    if (filterMode === "live") return dayFixtures.filter((m) => m.status === "live");
    if (filterMode === "tv") return dayFixtures.filter((m) => Boolean(m.broadcast));
    return dayFixtures;
  }, [dayFixtures, filterMode]);

  const featuredMatch = useMemo(() => {
    if (filterMode !== "all" || !dayFixtures.length) return null;
    return dayFixtures.find((m) => m.featured) || dayFixtures[0];
  }, [dayFixtures, filterMode]);

  const activeMatch = useMemo(() => {
    if (!activeMatchId) return null;
    return dayFixtures.find((m) => m.id === activeMatchId) || null;
  }, [activeMatchId, dayFixtures]);

  const competitionNameMap = useMemo(() => {
    return Object.fromEntries(competitions.map((c) => [c.slug, c.name]));
  }, []);

  const retry = () => {
    setLoading(true);
    window.setTimeout(() => {
      setUpdated(new Date());
      setLoading(false);
    }, 260);
  };

  const emptyMessage =
    filterMode === "live"
      ? {
          title: "مسابقه زنده‌ای وجود ندارد",
          body: "در این لحظه هیچ مسابقه‌ای در جریان نیست."
        }
      : filterMode === "tv"
        ? {
            title: "بازی دارای پخش تلویزیونی ثبت نشده است",
            body: "برای این روز مسابقه‌ای با پخش زنده تلویزیونی ثبت نشده است."
          }
        : {
            title: "مسابقه‌ای پیدا نشد",
            body: "برای این روز مسابقه‌ای ثبت نشده است."
          };

  return (
    <div className="tf-page-shell">
      <SiteHeader dark={dark} onToggleDark={() => setDark((d) => !d)} onResetLive={resetLive} />

      <main className="live-main">
        <section aria-labelledby="live-scores-title" dir="rtl" className="live-section">
          <div className="live-content">
            {activeMatch ? (
              <MatchDetail
                key={activeMatch.id}
                match={activeMatch}
                competitionName={competitionNameMap[activeMatch.competition] || ""}
                day={filterMode === "live" ? today : day}
                today={today}
                userVote={votes[activeMatch.id] || null}
                userMotmId={motmVotes[activeMatch.id] || null}
                comments={getMatchComments(activeMatch)}
                likedIds={likedIds}
                onVote={handleVote}
                onVoteMotm={handleVoteMotm}
                onAddComment={handleAddComment}
                onAddReply={handleAddReply}
                onToggleLike={handleToggleLike}
                onBack={() => setActiveMatchId(null)}
              />
            ) : (
              <>
                <div className="page-head-row">
                  <h1 id="live-scores-title" className="section-title">نتایج زنده</h1>
                  {counts.live > 0 && !demo && (
                    <span className="head-live-summary">
                      {numberFa.format(counts.live)} بازی در جریان
                    </span>
                  )}
                </div>

                <DateStrip
                  day={filterMode === "live" ? today : day}
                  today={today}
                  onSelectDay={navigateDay}
                />

                <div className="filters-bar" role="group" aria-label="فیلتر بازی‌ها">
                  <button
                    type="button"
                    className={`filter-tab ${filterMode === "all" ? "active" : ""}`}
                    aria-pressed={filterMode === "all"}
                    onClick={() => selectFilter("all")}
                  >
                    <span>همه بازی‌ها</span>
                    {!demo && <span className="filter-count">{numberFa.format(counts.all)}</span>}
                  </button>
                  <button
                    type="button"
                    className={`filter-tab ${filterMode === "live" ? "active" : ""}`}
                    aria-pressed={filterMode === "live"}
                    onClick={() => selectFilter("live")}
                  >
                    <span>زنده</span>
                    {!demo && <span className="filter-count">{numberFa.format(counts.live)}</span>}
                  </button>
                  <button
                    type="button"
                    className={`filter-tab ${filterMode === "tv" ? "active" : ""}`}
                    aria-pressed={filterMode === "tv"}
                    onClick={() => selectFilter("tv")}
                  >
                    <span>پخش تلویزیونی</span>
                    {!demo && <span className="filter-count">{numberFa.format(counts.tv)}</span>}
                  </button>
                </div>

                {loading || demo === "loading" ? (
                  <div className="panel" role="status">
                    <h2>در حال دریافت نتایج</h2>
                    <p>لطفاً کمی صبر کنید.</p>
                  </div>
                ) : demo === "error" ? (
                  <div className="panel" role="alert">
                    <h2>دریافت نتایج ممکن نشد</h2>
                    <p>لطفاً دوباره تلاش کنید.</p>
                    <button
                      type="button"
                      className="retry"
                      onClick={() => {
                        history.replaceState(null, "", location.pathname);
                        location.reload();
                      }}
                    >
                      تلاش دوباره
                    </button>
                  </div>
                ) : (
                  <>
                    {demo === "stale" && (
                      <div className="panel" role="status">
                        <h2>نتایج به‌روز نیستند</h2>
                        <p>آخرین دریافت: {kickoffTime(updated.toISOString())}</p>
                        <button
                          type="button"
                          className="retry"
                          onClick={() => {
                            history.replaceState(null, "", location.pathname);
                            retry();
                          }}
                        >
                          تلاش دوباره
                        </button>
                      </div>
                    )}

                    {!visibleMatches.length ? (
                      <div className="panel" role="status">
                        <h2>{emptyMessage.title}</h2>
                        <p>{emptyMessage.body}</p>
                        {filterMode !== "all" && (
                          <button type="button" className="retry" onClick={() => selectFilter("all")}>
                            نمایش همه بازی‌های این روز
                          </button>
                        )}
                      </div>
                    ) : (
                      <>
                        {featuredMatch && (
                          <FeaturedMatch
                            match={featuredMatch}
                            competitionName={competitionNameMap[featuredMatch.competition] || ""}
                            commentCount={countCommentsTree(getMatchComments(featuredMatch))}
                            userVote={votes[featuredMatch.id] || null}
                            onVote={handleVote}
                            onOpenMatch={openMatch}
                          />
                        )}

                        <div className="competitions-stack">
                          {competitions.map((comp) => {
                            const group = visibleMatches.filter((m) => m.competition === comp.slug);
                            if (!group.length) return null;
                            const isCollapsed = Boolean(collapsedLeagues[comp.slug]);
                            const liveCount = group.filter((m) => m.status === "live").length;

                            return (
                              <section className="competition" key={comp.slug} aria-label={comp.name}>
                                <div className="league-header">
                                  <button
                                    type="button"
                                    className="league-toggle-btn"
                                    aria-expanded={!isCollapsed}
                                    onClick={() => toggleLeague(comp.slug)}
                                  >
                                    <h2 className="group-title">{comp.name}</h2>
                                    <span className="league-meta">
                                      <span>{numberFa.format(group.length)} بازی</span>
                                      {liveCount > 0 && (
                                        <>
                                          <span aria-hidden="true">•</span>
                                          <span className="league-live-meta">{numberFa.format(liveCount)} زنده</span>
                                        </>
                                      )}
                                    </span>
                                  </button>

                                  <div className="league-actions">
                                    {comp.isKnockout ? (
                                      <span className="league-cup-hint">
                                        <TrophyIcon />
                                        <span>مرحله حذفی</span>
                                      </span>
                                    ) : (
                                      <button
                                        type="button"
                                        className="league-table-btn"
                                        onClick={() => setStandingsComp(comp.slug)}
                                        aria-label={`جدول رده‌بندی ${comp.name}`}
                                      >
                                        <TableIcon />
                                        <span>جدول</span>
                                      </button>
                                    )}
                                    <button
                                      type="button"
                                      className="league-chevron-btn"
                                      aria-expanded={!isCollapsed}
                                      aria-label={isCollapsed ? `باز کردن ${comp.name}` : `بستن ${comp.name}`}
                                      onClick={() => toggleLeague(comp.slug)}
                                    >
                                      <ChevronDownIcon rotated={isCollapsed} />
                                    </button>
                                  </div>
                                </div>

                                {!isCollapsed && (
                                  <div className="match-grid">
                                    {group.map((m) => (
                                      <MatchCard
                                        key={m.id}
                                        match={m}
                                        commentCount={countCommentsTree(getMatchComments(m))}
                                        userVote={votes[m.id] || null}
                                        onOpenMatch={openMatch}
                                      />
                                    ))}
                                  </div>
                                )}
                              </section>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <StandingsModal
        competitionSlug={standingsComp}
        onChangeCompetition={setStandingsComp}
        onClose={() => setStandingsComp(null)}
      />

      <SiteFooter onResetLive={resetLive} />
      <MobileBottomNav onResetLive={resetLive} />
    </div>
  );
}
