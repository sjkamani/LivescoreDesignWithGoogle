import React, { useEffect, useMemo, useRef, useState } from "react";
import { competitions, getFixtures, kickoffTime, numberFa, tehranDay } from "./data.js";
import SiteHeader from "./components/SiteHeader.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import MobileBottomNav from "./components/MobileBottomNav.jsx";
import DateStrip from "./components/DateStrip.jsx";
import FeaturedMatch from "./components/FeaturedMatch.jsx";
import MatchCard from "./components/MatchCard.jsx";
import MatchDetail from "./components/MatchDetail.jsx";
import StandingsModal from "./components/StandingsPanel.jsx";
import AuthModal from "./components/AuthModal.jsx";
import { ChevronDownIcon, TableIcon, TrophyIcon } from "./components/LiveShared.jsx";
import { Browse, EditorialPreview, Gallery, PreviewNav } from "./components/EditorialPages.jsx";
import HomePage from "./components/HomePage.jsx";
import { getArticleById, isValidPage, sections } from "./editorialData.js";
import "./styles.css";
import "./livescore-unslop.css";

function readPageFromLocation() {
  try {
    const raw = new URLSearchParams(window.location.search).get("page");
    return isValidPage(raw) ? raw : "live";
  } catch {
    return "live";
  }
}

function readDemoFromLocation() {
  try {
    return new URLSearchParams(window.location.search).get("demo");
  } catch {
    return null;
  }
}

function readArticleFromLocation() {
  try {
    return new URLSearchParams(window.location.search).get("article");
  } catch {
    return null;
  }
}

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
  const [page, setPage] = useState(readPageFromLocation);
  const [demo, setDemo] = useState(readDemoFromLocation);
  const [articleId, setArticleId] = useState(readArticleFromLocation);
  const [currentUser, setCurrentUser] = useState(() => readStorage("tf_auth_user", null));
  const [authModal, setAuthModal] = useState({ open: false, reason: "" });
  const [toast, setToast] = useState(null);
  const pendingAuthActionRef = useRef(null);
  const toastTimerRef = useRef(null);
  const [updated, setUpdated] = useState(() => new Date());
  const [loading, setLoading] = useState(false);

  const dismissToast = () => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  };

  const notify = (message, tone = "success") => {
    if (!message) return;
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const openAuthModal = (reason = "", afterLogin = null) => {
    pendingAuthActionRef.current = typeof afterLogin === "function" ? afterLogin : null;
    setAuthModal({ open: true, reason });
  };

  const closeAuthModal = () => {
    pendingAuthActionRef.current = null;
    setAuthModal({ open: false, reason: "" });
  };

  const requireAuth = (reason, action) => {
    if (currentUser) {
      action?.(currentUser);
      return true;
    }
    openAuthModal(reason, action);
    return false;
  };

  const handleLogin = (payload) => {
    const cleanName = (payload?.name || "").trim() || "هوادار طرفداری";
    const cleanIdentifier = (payload?.identifier || "").trim() || "member@tarafdari.com";
    const userObj = {
      name: cleanName,
      identifier: cleanIdentifier,
      loggedInAt: Date.now()
    };
    writeStorage("tf_auth_user", userObj);
    setCurrentUser(userObj);
    const queued = pendingAuthActionRef.current;
    pendingAuthActionRef.current = null;
    setAuthModal({ open: false, reason: "" });
    if (queued) {
      window.setTimeout(() => queued(userObj), 0);
    } else {
      notify(`خوش آمدید، ${cleanName}`);
    }
    return userObj;
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("tf_auth_user");
    } catch {}
    setCurrentUser(null);
    notify("از حساب کاربری خارج شدید", "info");
  };

  useEffect(() => {
    if (page === "news") {
      const article = getArticleById(articleId);
      document.title = `${article.title} | طرفداری`;
    } else {
      document.title = `${sections[page] || sections.live} | طرفداری`;
    }
  }, [page, articleId]);

  useEffect(() => {
    const onPopState = () => {
      setPage(readPageFromLocation());
      setDemo(readDemoFromLocation());
      setArticleId(readArticleFromLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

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
    setDemo(null);
    setArticleId(null);
    if (day !== today || filterMode !== "all") {
      setDay(today);
      setFilterMode("all");
    }
    if (window.location.search) {
      window.history.pushState(null, "", window.location.pathname || "/");
    }
    setPage("live");
  };

  const navigatePage = (nextPage, opts = {}) => {
    const target = isValidPage(nextPage) ? nextPage : "live";
    const nextDemo = opts.demo || null;
    const nextArticle = target === "news" && opts.articleId ? String(opts.articleId) : null;
    const params = new URLSearchParams();
    if (target !== "live") params.set("page", target);
    if (nextDemo) params.set("demo", nextDemo);
    if (nextArticle) params.set("article", nextArticle);
    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname || "/";
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState(null, "", nextUrl);
    }
    setStandingsComp(null);
    if (target === "live") {
      if (opts.matchId) {
        setDay(today);
        setFilterMode("all");
        setActiveMatchId(opts.matchId);
      } else if (!opts.preserveMatch) {
        setActiveMatchId(null);
      }
    } else {
      setActiveMatchId(null);
    }
    setDemo(nextDemo);
    setArticleId(nextArticle);
    setPage(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      <SiteHeader
        dark={dark}
        onToggleDark={() => setDark((d) => !d)}
        onResetLive={resetLive}
        currentPage={page}
        onNavigate={navigatePage}
        currentUser={currentUser}
        onOpenAuth={() => openAuthModal("برای دسترسی به امکانات کاربری وارد شوید یا ثبت‌نام کنید.")}
      />

      <main className="live-main" data-page={page}>
        {page === "gallery" ? (
          <Gallery
            dark={dark}
            toggle={() => setDark((d) => !d)}
            onNavigate={navigatePage}
            onOpenLiveMatch={(matchId) => navigatePage("live", { matchId })}
          />
        ) : page === "home" ? (
          <HomePage
            onNavigate={navigatePage}
            onOpenLiveMatch={(matchId) => navigatePage("live", { matchId })}
            currentUser={currentUser}
            onRequireAuth={requireAuth}
            onNotify={notify}
            liveVotes={votes}
            motmVotes={motmVotes}
            onVoteMatch={handleVote}
            onVoteMotm={handleVoteMotm}
          />
        ) : page === "news" ? (
          <EditorialPreview
            articleId={articleId}
            onNavigate={navigatePage}
            currentUser={currentUser}
            onRequireAuth={requireAuth}
            onNotify={notify}
          />
        ) : page !== "live" && isValidPage(page) ? (
          <Browse
            page={page}
            onNavigate={navigatePage}
            currentUser={currentUser}
            onRequireAuth={requireAuth}
            onNotify={notify}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        ) : (
        <section aria-labelledby="live-scores-title" dir="rtl" className="live-section live-unslop">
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
                        window.history.replaceState(null, "", window.location.pathname || "/");
                        setDemo(null);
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
                            window.history.replaceState(null, "", window.location.pathname || "/");
                            setDemo(null);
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
                            label="بازی منتخب"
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
        )}
      </main>

      <StandingsModal
        competitionSlug={standingsComp}
        onChangeCompetition={setStandingsComp}
        onClose={() => setStandingsComp(null)}
      />

      <AuthModal
        open={authModal.open}
        reason={authModal.reason}
        currentUser={currentUser}
        onClose={closeAuthModal}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {toast && (
        <div
          key={toast.id}
          className={`td-toast ${toast.tone === "info" ? "is-info" : "is-success"}`}
          role="status"
          aria-live="polite"
          dir="rtl"
        >
          <span className="td-toast-icon" aria-hidden="true">
            {toast.tone === "info" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.1" />
                <path d="M12 10v6M12 7.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="m5 12.5 4.5 4.5 9.5-9.5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className="td-toast-msg">{toast.message}</span>
          <button
            type="button"
            className="td-toast-close"
            aria-label="بستن اعلان"
            onClick={dismissToast}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      <PreviewNav page={page} onNavigate={navigatePage} />
      <SiteFooter onResetLive={resetLive} onNavigate={navigatePage} />
      <MobileBottomNav onResetLive={resetLive} currentPage={page} onNavigate={navigatePage} />
    </div>
  );
}
