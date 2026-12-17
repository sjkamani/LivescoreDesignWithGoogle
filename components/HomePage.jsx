import React, { useMemo, useRef, useState } from "react";
import { competitions, getFixtures, kickoffTime, numberFa, tehranDay } from "../data.js";
import { FanPollWidget, TeamCrest } from "./LiveShared.jsx";
import FeaturedMatch from "./FeaturedMatch.jsx";
import MatchCard from "./MatchCard.jsx";
import { getMotmSummary } from "./MatchLineupPitch.jsx";
import {
  extractNodeId,
  feeds,
  getLatestNewsMeta,
  headlines,
  HOME_POLLS,
  newsPanels
} from "../editorialData.js";
import { handleSpaClick, imageFallback, pageHref } from "./EditorialPages.jsx";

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

/* Reusable mouse-drag scroll for horizontal rails (touch uses native inertial swipe) */
function useDragScroll() {
  const ref = useRef(null);
  const stateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScroll: 0,
    suppressClick: false
  });
  const [dragging, setDragging] = useState(false);

  const onPointerDown = (e) => {
    if (e.pointerType === "touch" || e.button !== 0) return;
    if (e.target.closest("button, input, textarea, select")) return;
    const el = ref.current;
    if (!el) return;
    stateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      suppressClick: false
    };
  };

  const onPointerMove = (e) => {
    const st = stateRef.current;
    const el = ref.current;
    if (!st.active || !el) return;
    const dx = e.clientX - st.startX;
    if (!st.moved && Math.abs(dx) > 6) {
      st.moved = true;
      st.suppressClick = true;
      setDragging(true);
      try {
        el.setPointerCapture?.(e.pointerId);
      } catch {}
    }
    if (st.moved) {
      el.scrollLeft = st.startScroll - dx;
    }
  };

  const endDrag = (e) => {
    const st = stateRef.current;
    const el = ref.current;
    if (!st.active) return;
    const hadMoved = st.moved;
    st.active = false;
    st.moved = false;
    setDragging(false);
    if (hadMoved) {
      try {
        el?.releasePointerCapture?.(e.pointerId);
      } catch {}
      window.setTimeout(() => {
        stateRef.current.suppressClick = false;
      }, 60);
    }
  };

  const onClickCapture = (e) => {
    if (stateRef.current.suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      stateRef.current.suppressClick = false;
    }
  };

  return {
    ref,
    dragging,
    dragProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
      onDragStart: (e) => e.preventDefault()
    }
  };
}

/* Reusable swipe/drag gesture with subtle physical resistance for single-frame Hero slider */
function useSwipeStep({ onPrev, onNext }) {
  const swipeRef = useRef({ active: false, startX: 0, startY: 0, suppressClick: false });
  const [dragState, setDragState] = useState({ dragging: false, offset: 0 });

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    swipeRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      suppressClick: false
    };
  };

  const onPointerMove = (e) => {
    const st = swipeRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      const clamped = Math.max(-22, Math.min(22, dx * 0.22));
      setDragState({ dragging: true, offset: clamped });
    }
  };

  const finishSwipe = (e) => {
    const st = swipeRef.current;
    if (!st.active) return;
    st.active = false;
    setDragState({ dragging: false, offset: 0 });
    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      st.suppressClick = true;
      if (dx < 0) onNext?.();
      else onPrev?.();
      window.setTimeout(() => {
        swipeRef.current.suppressClick = false;
      }, 60);
    }
  };

  const onPointerCancel = () => {
    swipeRef.current.active = false;
    setDragState({ dragging: false, offset: 0 });
  };

  const onClickCapture = (e) => {
    if (swipeRef.current.suppressClick) {
      e.preventDefault();
      e.stopPropagation();
      swipeRef.current.suppressClick = false;
    }
  };

  return {
    dragging: dragState.dragging,
    dragOffset: dragState.offset,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishSwipe,
      onPointerCancel,
      onClickCapture,
      onDragStart: (e) => e.preventDefault()
    }
  };
}

function SliderArrowIcon({ direction }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "prev" ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownSvg({ flipped = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`td-home-chevron-icon ${flipped ? "is-flipped" : ""}`}
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CarouselControls({ onPrev, onNext, prevLabel, nextLabel, extraClass = "" }) {
  return (
    <div className={`td-home-carousel-nav ${extraClass}`}>
      <button type="button" className="td-home-nav-pill" aria-label={prevLabel} onClick={onPrev}>
        <SliderArrowIcon direction="prev" />
      </button>
      <button type="button" className="td-home-nav-pill" aria-label={nextLabel} onClick={onNext}>
        <SliderArrowIcon direction="next" />
      </button>
    </div>
  );
}

/* 1. Lead Hero Slider — Clean full-bleed photo frame with directional crossfade & spring dots */
function HeroSlider({ onNavigate }) {
  const [index, setIndex] = useState(0);
  const [slideDir, setSlideDir] = useState("next");
  const total = headlines.length;
  const item = headlines[index] || headlines[0];
  const articleId = extractNodeId(item.url);

  const prev = () => {
    setSlideDir("prev");
    setIndex((i) => (i + total - 1) % total);
  };
  const next = () => {
    setSlideDir("next");
    setIndex((i) => (i + 1) % total);
  };
  const swipe = useSwipeStep({ onPrev: prev, onNext: next });

  return (
    <section className="td-home-hero" aria-label="تیتر یک طرفداری">
      <div
        className={`td-home-hero-slider ${swipe.dragging ? "is-swiping" : ""}`}
        style={swipe.dragOffset ? { "--hero-drag-x": `${swipe.dragOffset}px` } : undefined}
        {...swipe.handlers}
      >
        <a
          key={`media-${item.url}`}
          className={`td-home-hero-link is-dir-${slideDir}`}
          href={pageHref("news", { articleId })}
          onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
        >
          <img onError={imageFallback} referrerPolicy="no-referrer" src={item.image} alt={item.title} />
          <div className="td-home-hero-scrim" aria-hidden="true" />
        </a>

        <button
          type="button"
          className="td-home-hero-edge is-prev"
          aria-label="تیتر قبلی"
          onClick={prev}
        >
          <SliderArrowIcon direction="prev" />
        </button>

        <button
          type="button"
          className="td-home-hero-edge is-next"
          aria-label="تیتر بعدی"
          onClick={next}
        >
          <SliderArrowIcon direction="next" />
        </button>

        <div className="td-home-hero-bottom">
          <a
            key={`title-${item.url}`}
            className="td-home-hero-headline-link"
            href={pageHref("news", { articleId })}
            onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
          >
            <h1>{item.title}</h1>
          </a>

          <div className="td-home-hero-dots" role="tablist" aria-label="انتخاب خبر تیتر یک">
            {headlines.map((h, i) => (
              <button
                key={h.url}
                type="button"
                role="tab"
                className={`td-home-hero-dot ${i === index ? "is-active" : ""}`}
                aria-label={h.title}
                aria-selected={i === index}
                onClick={() => {
                  setSlideDir(i >= index ? "next" : "prev");
                  setIndex(i);
                }}
              >
                <span className="td-home-hero-dot-pill" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 2. Latest News Box — Draggable + arrow-navigable topic bar, 3-tier visual differentiation, centered CTAs */
function LatestNewsBox({ onNavigate }) {
  const [panelIdx, setPanelIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const tabsDrag = useDragScroll();

  const panelTabs = useMemo(
    () => newsPanels.slice(0, 5).map(([label], i) => ({ index: i, label: i === 0 ? "همه اخبار" : label })),
    []
  );

  const panelName = newsPanels[panelIdx]?.[0] || "آخرین اخبار";
  const allRows = newsPanels[panelIdx]?.[1] || [];
  const defaultLimit = 10;
  const maxLimit = Math.min(allRows.length, 20);
  const visibleRows = showAll ? allRows.slice(0, maxLimit) : allRows.slice(0, defaultLimit);
  const hasMore = maxLimit > defaultLimit;

  const scrollTabs = (dir) => {
    const el = tabsDrag.ref.current;
    if (!el) return;
    const step = 180;
    el.scrollBy({ left: dir === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="td-home-latest" aria-label="آخرین اخبار">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>آخرین اخبار</h2>
          <span className="td-home-head-sub">تازه‌ترین خبرها، گزارش‌های فوری و تحلیل‌های روز</span>
        </div>
        <a
          className="td-home-more-link"
          href={pageHref("archive")}
          onClick={(e) => handleSpaClick(e, onNavigate, "archive")}
        >
          آرشیو کامل ←
        </a>
      </div>

      <div className="td-home-latest-panel">
        <div className="td-home-tabs-bar">
          <button
            type="button"
            className="td-home-tabs-arrow"
            aria-label="موضوعات قبلی"
            onClick={() => scrollTabs("prev")}
          >
            <SliderArrowIcon direction="prev" />
          </button>

          <div
            ref={tabsDrag.ref}
            className={`td-home-underline-tabs no-scrollbar ${tabsDrag.dragging ? "is-dragging" : ""}`}
            role="tablist"
            aria-label="فیلتر سرویس آخرین اخبار"
            {...tabsDrag.dragProps}
          >
            {panelTabs.map((t) => {
              const active = panelIdx === t.index;
              return (
                <button
                  key={t.label}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`td-home-utab-btn ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setPanelIdx(t.index);
                    setShowAll(false);
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="td-home-tabs-arrow"
            aria-label="موضوعات بعدی"
            onClick={() => scrollTabs("next")}
          >
            <SliderArrowIcon direction="next" />
          </button>
        </div>

        <div key={panelIdx} className="td-home-latest-grid td-news-grid-in">
          {visibleRows.map(([id, text], idx) => {
            const meta = getLatestNewsMeta(id, text, panelName, idx);
            const isLeadRow = idx < 4;
            const hasThumb = isLeadRow && Boolean(meta.image);
            return (
              <a
                key={id}
                style={{ "--row-idx": Math.min(idx, 9) }}
                className={`td-home-latest-item ${isLeadRow ? "is-lead" : ""} ${idx % 2 === 1 ? "is-alt" : ""}`}
                href={pageHref("news", { articleId: meta.id })}
                onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId: meta.id })}
              >
                {hasThumb ? (
                  <div className="td-home-latest-thumb">
                    <img
                      onError={imageFallback}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      src={meta.image}
                      alt=""
                    />
                  </div>
                ) : (
                  <span
                    className={`td-home-latest-marker ${isLeadRow ? "is-lead" : ""}`}
                    aria-hidden="true"
                  />
                )}

                <div className="td-home-latest-content">
                  <div className="td-home-latest-meta">
                    {meta.urgentLabel && (
                      <span className={`td-home-urgent-text ${meta.urgentLabel === "فوری" ? "is-breaking" : "is-hot"}`}>
                        {meta.urgentLabel}
                      </span>
                    )}
                    {meta.urgentLabel && <span aria-hidden="true">·</span>}
                    <span>{meta.topicLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{meta.contentType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{meta.timeLabel}</span>
                  </div>
                  <span className="td-home-latest-title">{text}</span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="td-home-latest-foot">
          {hasMore && (
            <button
              type="button"
              className="td-home-expand-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((s) => !s)}
            >
              <span>{showAll ? "نمایش کمتر اخبار" : "نمایش خبرهای بیشتر"}</span>
              <ChevronDownSvg flipped={showAll} />
            </button>
          )}
          <a
            className="td-home-archive-link"
            href={pageHref("archive")}
            onClick={(e) => handleSpaClick(e, onNavigate, "archive")}
          >
            مشاهده همه خبرهای روز ←
          </a>
        </div>
      </div>
    </section>
  );
}

/* 3. Editorial Picks Slider — No filters, smooth drag & unified symmetrical arrows */
function EditorialPicksSlider({ onNavigate }) {
  const railDrag = useDragScroll();

  const items = useMemo(() => {
    const merged = [...headlines.slice(0, 4), ...feeds.archive, ...feeds.team.slice(0, 4)];
    const seen = new Set();
    return merged
      .filter((item) => {
        const id = extractNodeId(item.id || item.url);
        if (!id || seen.has(id)) return false;
        seen.add(id);
        return true;
      })
      .slice(0, 12);
  }, []);

  const scrollRail = (dir) => {
    const el = railDrag.ref.current;
    if (!el) return;
    const step = Math.max(260, Math.min(el.clientWidth * 0.82, 580));
    el.scrollBy({ left: dir === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="td-home-editorial" aria-label="برگزیده تحریریه">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>برگزیده تحریریه</h2>
          <span className="td-home-head-sub">گزارش‌های تحلیلی، مصاحبه‌ها و پرونده‌های منتخب</span>
        </div>

        <CarouselControls
          onPrev={() => scrollRail("prev")}
          onNext={() => scrollRail("next")}
          prevLabel="مشاهده موارد قبلی برگزیده تحریریه"
          nextLabel="مشاهده موارد بعدی برگزیده تحریریه"
        />
      </div>

      <div className="td-home-rail-shell">
        <div
          ref={railDrag.ref}
          className={`td-home-ed-rail no-scrollbar ${railDrag.dragging ? "is-dragging" : ""}`}
          {...railDrag.dragProps}
        >
          {items.map((item) => {
            const articleId = extractNodeId(item.id || item.url);
            return (
              <a
                key={articleId}
                className="td-home-ed-card"
                href={pageHref("news", { articleId })}
                onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
              >
                <div className="td-home-ed-thumb">
                  {item.image ? (
                    <img onError={imageFallback} referrerPolicy="no-referrer" loading="lazy" src={item.image} alt="" />
                  ) : (
                    <div className="td-home-card-cover" aria-hidden="true">
                      <span>گزارش تحریریه</span>
                    </div>
                  )}
                </div>
                <div className="td-home-ed-body">
                  <strong>{item.title}</strong>
                  <span className="td-home-sec-meta">{item.meta || "تحریریه طرفداری · خواندنی"}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* 4. Live Scores Spotlight — Featured Match of the Day in exact Live Scores card + 2 closest matches */
function HomeLiveMatches({
  onNavigate,
  onOpenLiveMatch,
  liveVotes = {},
  onVoteMatch,
  onRequireAuth,
  onNotify
}) {
  const today = tehranDay();

  const compMap = useMemo(() => Object.fromEntries(competitions.map((c) => [c.slug, c.name])), []);
  const userComments = useMemo(() => readStorage("tf_live_comments", {}), []);
  const userReplies = useMemo(() => readStorage("tf_live_replies", {}), []);

  const { featuredMatch, secondaryMatches, liveCount } = useMemo(() => {
    const list = [...getFixtures(today, today)];
    const priority = { live: 0, scheduled: 1, finished: 2, cancelled: 3 };
    const sorted = list.sort((a, b) => {
      const pa = priority[a.status] ?? 9;
      const pb = priority[b.status] ?? 9;
      if (pa !== pb) return pa - pb;
      if (a.status === "live") {
        if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
        return String(a.kickoff || "").localeCompare(String(b.kickoff || ""));
      }
      if (a.status === "scheduled") {
        const cmp = String(a.kickoff || "").localeCompare(String(b.kickoff || ""));
        if (cmp !== 0) return cmp;
        return Boolean(b.featured) - Boolean(a.featured);
      }
      return String(b.kickoff || "").localeCompare(String(a.kickoff || ""));
    });

    const spotlight = sorted.find((m) => m.featured) || sorted[0] || null;
    const rest = sorted.filter((m) => m.id !== spotlight?.id).slice(0, 2);
    const liveNum = list.filter((m) => m.status === "live").length;

    return { featuredMatch: spotlight, secondaryMatches: rest, liveCount: liveNum };
  }, [today]);

  const countComments = (match) => {
    if (!match) return 0;
    const combined = [...(userComments[match.id] || []), ...(match.seedComments || [])];
    return combined.reduce(
      (sum, c) => sum + 1 + (c.replies?.length || 0) + (userReplies[`${match.id}::${c.id}`]?.length || 0),
      0
    );
  };

  const handleHomeFeaturedVote = (matchId, choice) => {
    onRequireAuth?.("برای ثبت رأی در نظرسنجی این بازی ابتدا وارد حساب کاربری شوید.", () => {
      onVoteMatch?.(matchId, choice);
      onNotify?.("رأی شما برای بازی مهم روز ثبت شد");
    });
  };

  return (
    <section className="td-home-matches" aria-label="نتایج زنده و بازی‌های مهم امروز">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>نتایج زنده و بازی‌های پیش‌رو</h2>
          <span className="td-home-head-sub">
            {liveCount > 0
              ? `${numberFa.format(liveCount)} بازی در جریان و نزدیک‌ترین دیدارهای امروز`
              : "نزدیک‌ترین دیدارهای امروز در برنامه"}
          </span>
        </div>
        <a
          className="td-home-more-link"
          href={pageHref("live")}
          onClick={(e) => handleSpaClick(e, onNavigate, "live")}
        >
          همه نتایج زنده ←
        </a>
      </div>

      {!featuredMatch ? (
        <div className="td-home-empty">امروز مسابقه‌ای ثبت نشده است.</div>
      ) : (
        <div className="td-home-matches-stack">
          <FeaturedMatch
            match={featuredMatch}
            competitionName={compMap[featuredMatch.competition] || "رقابت‌های فوتبال"}
            commentCount={countComments(featuredMatch)}
            userVote={liveVotes[featuredMatch.id] || null}
            onVote={handleHomeFeaturedVote}
            onOpenMatch={(id) => onOpenLiveMatch?.(id)}
          />

          {secondaryMatches.length > 0 && (
            <div className="td-home-match-grid is-two-col">
              {secondaryMatches.map((m) => (
                <div key={m.id} className="td-home-match-slot">
                  <div className="td-home-match-league-label">
                    <span>{compMap[m.competition] || "رقابت‌های فوتبال"}</span>
                  </div>
                  <MatchCard
                    match={m}
                    commentCount={countComments(m)}
                    userVote={liveVotes[m.id] || null}
                    onOpenMatch={(id) => onOpenLiveMatch?.(id)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="td-home-center-action">
        <a
          className="td-home-live-cta"
          href={pageHref("live")}
          onClick={(e) => handleSpaClick(e, onNavigate, "live")}
        >
          مشاهده کامل نتایج زنده و جدول لیگ‌ها ←
        </a>
      </div>
    </section>
  );
}

/* 5. Videos & Match Highlights — Far-left header CTA + stadium cinema surface + mobile drag controls */
function HomeVideosSection({ onNavigate }) {
  const videoDrag = useDragScroll();

  const scrollVideos = (dir) => {
    const el = videoDrag.ref.current;
    if (!el) return;
    const step = Math.max(250, Math.min(el.clientWidth * 0.85, 520));
    el.scrollBy({ left: dir === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="td-home-videos td-home-video-band" aria-label="ویدیوها و خلاصه بازی‌های روز">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>ویدیوها و خلاصه بازی‌های روز</h2>
          <span className="td-home-head-sub">خلاصه مسابقات و صحنه‌های دیدنی فوتبال</span>
        </div>

        <a
          className="td-home-more-link is-edge-left"
          href={pageHref("video")}
          onClick={(e) => handleSpaClick(e, onNavigate, "video")}
        >
          همه ویدیوها ←
        </a>
      </div>

      <div className="td-home-rail-shell is-video">
        <div
          ref={videoDrag.ref}
          className={`td-home-video-grid no-scrollbar ${videoDrag.dragging ? "is-dragging" : ""}`}
          {...videoDrag.dragProps}
        >
          {feeds.video.slice(0, 8).map((v) => {
            const articleId = extractNodeId(v.url);
            return (
              <a
                key={v.url}
                className="td-home-video-card"
                href={pageHref("news", { articleId })}
                onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
              >
                <div className="td-home-video-thumb">
                  <img onError={imageFallback} referrerPolicy="no-referrer" loading="lazy" src={v.image} alt="" />
                  <div className="td-home-video-scrim" aria-hidden="true" />
                  <span className="td-home-play-badge" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8.5 6.2a.8.8 0 0 1 1.2-.68l9.2 5.8a.8.8 0 0 1 0 1.36l-9.2 5.8A.8.8 0 0 1 8.5 17.8z" />
                    </svg>
                  </span>
                </div>
                <div className="td-home-video-body">
                  <strong>{v.title}</strong>
                  <span className="td-home-sec-meta">{v.meta || "ویدیو · طرفداری"}</span>
                </div>
              </a>
            );
          })}
        </div>
      </div>

      <div className="td-home-rail-footer is-mobile-only">
        <CarouselControls
          onPrev={() => scrollVideos("prev")}
          onNext={() => scrollVideos("next")}
          prevLabel="ویدیوهای قبلی"
          nextLabel="ویدیوهای بعدی"
        />
      </div>
    </section>
  );
}

/* 6. User Posts Slider — Far-left "شبکه کاربران ←", "+ دنبال کردن" button with AuthModal + toast */
function UserPostsSpotlightSlider({ onNavigate, currentUser, onRequireAuth, onNotify }) {
  const posts = feeds.users;
  const railDrag = useDragScroll();
  const [followedUsers, setFollowedUsers] = useState(() => readStorage("tf_home_followed_users", {}));

  const applyToggleFollow = (key, authorLabel) => {
    setFollowedUsers((prev) => {
      const nextVal = !prev[key];
      const next = { ...prev, [key]: nextVal };
      writeStorage("tf_home_followed_users", next);
      onNotify?.(
        nextVal ? `${authorLabel} به دنبال‌شده‌ها اضافه شد` : `${authorLabel} از دنبال‌شده‌ها حذف شد`,
        nextVal ? "success" : "info"
      );
      return next;
    });
  };

  const handleFollowClick = (key, authorLabel) => {
    onRequireAuth?.("برای دنبال کردن نویسندگان و کاربران طرفداری وارد حساب کاربری شوید.", () => {
      applyToggleFollow(key, authorLabel);
    });
  };

  const scrollUsers = (dir) => {
    const el = railDrag.ref.current;
    if (!el) return;
    const step = Math.max(270, Math.min(el.clientWidth * 0.85, 620));
    el.scrollBy({ left: dir === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="td-home-users-section td-home-users-band" aria-label="مطالب برگزیده کاربران">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>مطالب برگزیده کاربران</h2>
          <span className="td-home-head-sub">یادداشت‌ها، تحلیل‌ها و آثار جامعه هواداران طرفداری</span>
        </div>

        <a
          className="td-home-more-link is-edge-left"
          href={pageHref("users")}
          onClick={(e) => handleSpaClick(e, onNavigate, "users")}
        >
          شبکه کاربران ←
        </a>
      </div>

      <div className="td-home-rail-shell">
        <div
          ref={railDrag.ref}
          className={`td-home-users-rail no-scrollbar ${railDrag.dragging ? "is-dragging" : ""}`}
          {...railDrag.dragProps}
        >
          {posts.map((post, idx) => {
            const articleId = extractNodeId(post.url);
            const isMusic = feeds.music.some((m) => m.url === post.url);
            const authorLabel = isMusic ? "trackbaz" : `کاربر ${numberFa.format(idx + 1)}`;
            const followKey = isMusic ? "trackbaz" : articleId;
            const isFollowing = Boolean(currentUser && followedUsers[followKey]);

            return (
              <article key={post.url} className="td-home-user-card">
                <div className="td-home-user-card-head">
                  <div className="td-home-author-id">
                    <span className="td-home-avatar-circle" aria-hidden="true">
                      {isMusic ? "T" : numberFa.format(idx + 1)}
                    </span>
                    <div>
                      {isMusic ? (
                        <a href={pageHref("profile")} onClick={(e) => handleSpaClick(e, onNavigate, "profile")}>
                          {authorLabel}
                        </a>
                      ) : (
                        <strong>{authorLabel}</strong>
                      )}
                      <span>{isMusic ? "آثار موسیقی" : "یادداشت هواداری"}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isFollowing}
                    className={`td-home-follow-btn ${isFollowing ? "is-following" : ""}`}
                    onClick={() => handleFollowClick(followKey, authorLabel)}
                  >
                    <span key={isFollowing ? "following" : "follow"} className="td-home-follow-text">
                      {isFollowing ? "دنبال می‌کنید ✓" : "+ دنبال کردن"}
                    </span>
                  </button>
                </div>

                <a
                  className="td-home-user-card-link"
                  href={pageHref("news", { articleId })}
                  onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
                >
                  <div className="td-home-user-card-media">
                    <img onError={imageFallback} referrerPolicy="no-referrer" loading="lazy" src={post.image} alt="" />
                    <span className="td-home-user-kind-tag">
                      {isMusic ? "♫ موسیقی" : "یادداشت هواداری"}
                    </span>
                  </div>
                  <h3>{post.title}</h3>
                  <span className="td-home-user-card-foot">مطالعه و گفتگو ←</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>

      <div className="td-home-rail-footer">
        <CarouselControls
          onPrev={() => scrollUsers("prev")}
          onNext={() => scrollUsers("next")}
          prevLabel="مطالب کاربری قبلی"
          nextLabel="مطالب کاربری بعدی"
        />
      </div>
    </section>
  );
}

const FAN_REACTIONS = [
  { id: "thriller", label: "هیجان و ریتم بالا", baseOffset: 42 },
  { id: "attacking", label: "نمایش هجومی", baseOffset: 31 },
  { id: "tactical", label: "نبرد تاکتیکی", baseOffset: 24 },
  { id: "keeper", label: "درخشش دروازه‌بان", baseOffset: 19 }
];

function getFallbackMotmList(match) {
  if (!match) return { totalVotes: 0, candidates: [] };
  const summary = getMotmSummary(match, null);
  if (summary.candidates.length > 0) {
    return summary;
  }

  const scorers = (match.scorers || []).map((s, idx) => ({
    player: { id: `sc-${match.id}-${idx}`, name: s.player, number: 10 + idx, pos: "ستاره بازی" },
    team: s.side === "home" ? match.home : match.away,
    votes: 38 - idx * 8
  }));

  if (scorers.length > 0) {
    const total = scorers.reduce((sum, e) => sum + e.votes, 0) || 1;
    return {
      totalVotes: total,
      candidates: scorers.map((e) => ({ ...e, pct: Math.round((e.votes / total) * 100) }))
    };
  }

  const synth = [
    {
      player: { id: `m-${match.id}-h1`, name: `مهاجم برتر ${match.home.name}`, number: 9, pos: "مهاجم" },
      team: match.home,
      votes: 44
    },
    {
      player: { id: `m-${match.id}-a1`, name: `کاپیتان ${match.away.name}`, number: 10, pos: "هافبک" },
      team: match.away,
      votes: 36
    },
    {
      player: { id: `m-${match.id}-h2`, name: `دروازه‌بان ${match.home.name}`, number: 1, pos: "دروازه‌بان" },
      team: match.home,
      votes: 22
    }
  ];
  const total = synth.reduce((sum, e) => sum + e.votes, 0);
  return {
    totalVotes: total,
    candidates: synth.map((e) => ({ ...e, pct: Math.round((e.votes / total) * 100) }))
  };
}

/* 7. Matchday Fan Pulse — 100% Moderation-Free Structured Interactions (Prediction, Winner, MOTM, Quick Reactions) */
function HomeMatchFanPulse({
  onOpenLiveMatch,
  currentUser,
  onRequireAuth,
  onNotify,
  liveVotes = {},
  motmVotes = {},
  onVoteMatch,
  onVoteMotm
}) {
  const today = tehranDay();
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedMatchId, setSelectedMatchId] = useState(null);
  const [predictions, setPredictions] = useState(() => readStorage("tf_home_predictions", {}));
  const [reactionsMap, setReactionsMap] = useState(() => readStorage("tf_home_reactions", {}));
  const [draftScores, setDraftScores] = useState({});

  const tabsDrag = useDragScroll();
  const matchRailDrag = useDragScroll();

  const compMap = useMemo(() => Object.fromEntries(competitions.map((c) => [c.slug, c.name])), []);
  const allMatches = useMemo(() => {
    const list = [...getFixtures(today, today)];
    const order = { live: 0, finished: 1, scheduled: 2 };
    return list.sort((a, b) => (order[a.status] ?? 9) - (order[b.status] ?? 9));
  }, [today]);

  const filteredMatches = useMemo(() => {
    if (statusFilter === "all") return allMatches;
    return allMatches.filter((m) => m.status === statusFilter);
  }, [allMatches, statusFilter]);

  const activeMatch = useMemo(() => {
    if (!filteredMatches.length) return null;
    return filteredMatches.find((m) => m.id === selectedMatchId) || filteredMatches[0];
  }, [filteredMatches, selectedMatchId]);

  const statusText = (m) =>
    m.status === "live"
      ? "در حال برگزاری"
      : m.status === "finished"
        ? "برگزار شده"
        : `در برنامه · ${kickoffTime(m.kickoff)}`;

  const activeMatchId = activeMatch?.id;
  const savedPred = activeMatchId && currentUser ? predictions[activeMatchId] || null : null;
  const currentDraft = activeMatchId
    ? draftScores[activeMatchId] ||
      savedPred || {
        home: activeMatch.homeScore ?? 1,
        away: activeMatch.awayScore ?? 1
      }
    : { home: 1, away: 1 };

  const adjustDraft = (sideKey, delta) => {
    if (!activeMatchId) return;
    setDraftScores((prev) => {
      const base = prev[activeMatchId] ||
        savedPred || {
          home: activeMatch.homeScore ?? 1,
          away: activeMatch.awayScore ?? 1
        };
      const nextVal = Math.max(0, Math.min(12, Number(base[sideKey] || 0) + delta));
      return {
        ...prev,
        [activeMatchId]: { ...base, [sideKey]: nextVal }
      };
    });
  };

  const submitScorePrediction = () => {
    if (!activeMatchId) return;
    onRequireAuth?.("برای ثبت پیش‌بینی نتیجه این بازی وارد حساب کاربری شوید.", () => {
      setPredictions((prev) => {
        const next = {
          ...prev,
          [activeMatchId]: {
            home: currentDraft.home,
            away: currentDraft.away,
            savedAt: Date.now()
          }
        };
        writeStorage("tf_home_predictions", next);
        return next;
      });
      onNotify?.(
        `پیش‌بینی ${numberFa.format(currentDraft.home)} – ${numberFa.format(currentDraft.away)} ثبت شد`
      );
    });
  };

  const toggleFanReaction = (reactionId, reactionLabel) => {
    if (!activeMatchId) return;
    onRequireAuth?.("برای ثبت واکنش سریع هواداری وارد حساب کاربری شوید.", () => {
      setReactionsMap((prev) => {
        const currentMatchReacts = prev[activeMatchId] || {};
        const willActivate = !currentMatchReacts[reactionId];
        const nextMatchReacts = {
          ...currentMatchReacts,
          [reactionId]: willActivate
        };
        const next = { ...prev, [activeMatchId]: nextMatchReacts };
        writeStorage("tf_home_reactions", next);
        onNotify?.(
          willActivate ? `واکنش «${reactionLabel}» ثبت شد` : `واکنش «${reactionLabel}» برداشته شد`,
          willActivate ? "success" : "info"
        );
        return next;
      });
    });
  };

  const handleWinnerVote = (matchId, choice) => {
    onRequireAuth?.("برای ثبت رأی برنده مسابقه وارد حساب کاربری شوید.", () => {
      onVoteMatch?.(matchId, choice);
      onNotify?.("رأی برنده بازی ثبت شد");
    });
  };

  const handleMotmPick = (playerId, playerName) => {
    if (!activeMatchId) return;
    onRequireAuth?.("برای انتخاب بهترین بازیکن زمین وارد حساب کاربری شوید.", () => {
      onVoteMotm?.(activeMatchId, playerId);
      onNotify?.(playerName ? `رأی شما برای ${playerName} ثبت شد` : "بهترین بازیکن زمین ثبت شد");
    });
  };

  const activeMotmData = useMemo(() => {
    if (!activeMatch) return { totalVotes: 0, candidates: [] };
    const userPick = currentUser ? motmVotes[activeMatch.id] || null : null;
    const base = getMotmSummary(activeMatch, userPick);
    if (base.candidates.length > 0) return base;
    return getFallbackMotmList(activeMatch);
  }, [activeMatch, motmVotes, currentUser]);

  const activeMatchScored =
    activeMatch && activeMatch.homeScore !== null && activeMatch.awayScore !== null;

  const activeMatchReactionTotal = useMemo(() => {
    if (!activeMatch) return 0;
    const userFlags = currentUser ? reactionsMap[activeMatch.id] || {} : {};
    return FAN_REACTIONS.reduce(
      (sum, r, idx) =>
        sum + r.baseOffset + ((activeMatch.id.charCodeAt(0) + idx * 7) % 19) + (userFlags[r.id] ? 1 : 0),
      0
    );
  }, [activeMatch, reactionsMap, currentUser]);

  const consensusScore = useMemo(() => {
    if (!activeMatch) return { home: 1, away: 1 };
    if (activeMatch.status === "finished") {
      return { home: activeMatch.homeScore ?? 2, away: activeMatch.awayScore ?? 1 };
    }
    if (activeMatch.status === "live") {
      return {
        home: Math.max(activeMatch.homeScore ?? 1, 1),
        away: activeMatch.awayScore ?? 1
      };
    }
    const seed = activeMatch.id.charCodeAt(0) % 3;
    return seed === 0 ? { home: 2, away: 1 } : seed === 1 ? { home: 1, away: 1 } : { home: 2, away: 0 };
  }, [activeMatch]);

  return (
    <section className="td-home-fanpulse" aria-label="نبض هواداران مسابقات">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>نبض هواداران مسابقات</h2>
          <span className="td-home-head-sub">
            پیش‌بینی نتیجه، رأی برنده، انتخاب بهترین بازیکن و واکنش سریع هواداری
          </span>
        </div>
      </div>

      <div
        ref={tabsDrag.ref}
        className={`td-home-underline-tabs no-scrollbar ${tabsDrag.dragging ? "is-dragging" : ""}`}
        role="group"
        aria-label="فیلتر وضعیت مسابقات در نبض هواداران"
        {...tabsDrag.dragProps}
      >
        {[
          ["all", "همه بازی‌ها"],
          ["live", "در حال برگزاری"],
          ["finished", "برگزار شده"],
          ["scheduled", "در برنامه"]
        ].map(([key, label]) => {
          const active = statusFilter === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              className={`td-home-utab-btn ${active ? "is-active" : ""}`}
              onClick={() => {
                setStatusFilter(key);
                setSelectedMatchId(null);
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="td-home-pulse-layout">
        <div
          ref={matchRailDrag.ref}
          className={`td-home-pulse-list no-scrollbar ${matchRailDrag.dragging ? "is-dragging" : ""}`}
          role="tablist"
          aria-label="انتخاب مسابقه"
          {...matchRailDrag.dragProps}
        >
          {filteredMatches.map((m) => {
            const isSelected = activeMatch?.id === m.id;
            const isScored = m.homeScore !== null && m.awayScore !== null;
            const totalPoll =
              (m.pollBase?.a || 40) +
              (m.pollBase?.draw || 20) +
              (m.pollBase?.b || 35) +
              (liveVotes[m.id] ? 1 : 0);
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`td-home-pulse-match ${isSelected ? "is-active" : ""}`}
                style={{ "--home-tint": m.home.color, "--away-tint": m.away.color }}
                onClick={() => setSelectedMatchId(m.id)}
              >
                <div className="td-home-pulse-match-top">
                  <span>{compMap[m.competition] || "مسابقه"}</span>
                  <span className={m.status === "live" ? "is-live-text" : ""}>
                    {isSelected ? "در حال نمایش" : statusText(m)}
                  </span>
                </div>
                <div className="td-home-pulse-match-mid">
                  <span className="td-home-pulse-team">
                    <TeamCrest team={m.home} size="sm" />
                    <span>{m.home.name}</span>
                  </span>
                  <span className="td-home-pulse-score" dir="ltr">
                    {isScored
                      ? `${numberFa.format(m.awayScore)} – ${numberFa.format(m.homeScore)}`
                      : kickoffTime(m.kickoff)}
                  </span>
                  <span className="td-home-pulse-team">
                    <TeamCrest team={m.away} size="sm" />
                    <span>{m.away.name}</span>
                  </span>
                </div>
                <div className="td-home-pulse-match-foot">
                  <span>{numberFa.format(totalPoll)} رأی و مشارکت</span>
                  {isSelected && <span className="td-home-pulse-active-cue">انتخاب‌شده ▾</span>}
                </div>
              </button>
            );
          })}
        </div>

        {activeMatch && (
          <div
            key={activeMatch.id}
            className="td-home-pulse-stage td-pulse-stage-in"
            style={{ "--home-tint": activeMatch.home.color, "--away-tint": activeMatch.away.color }}
          >
            <div className="td-home-pulse-banner">
              <div className="td-home-pulse-banner-meta">
                <span>{compMap[activeMatch.competition]}</span>
                <span aria-hidden="true">·</span>
                <span className={activeMatch.status === "live" ? "is-live-text" : ""}>
                  {statusText(activeMatch)}
                </span>
              </div>

              <div className="td-home-pulse-scoreboard">
                <div className="td-home-pulse-club">
                  <TeamCrest team={activeMatch.home} size="md" />
                  <strong>{activeMatch.home.name}</strong>
                </div>

                <div className={`td-home-pulse-main-score ${activeMatch.status === "live" ? "is-live" : ""}`} dir="ltr">
                  {activeMatchScored
                    ? `${numberFa.format(activeMatch.awayScore)} – ${numberFa.format(activeMatch.homeScore)}`
                    : kickoffTime(activeMatch.kickoff)}
                </div>

                <div className="td-home-pulse-club">
                  <TeamCrest team={activeMatch.away} size="md" />
                  <strong>{activeMatch.away.name}</strong>
                </div>
              </div>

              <div className="td-home-pulse-banner-foot">
                <span>مشارکت امن هواداران · {numberFa.format(activeMatchReactionTotal)} واکنش ثبت‌شده</span>
                <button
                  type="button"
                  className="td-home-outline-btn"
                  onClick={() => onOpenLiveMatch?.(activeMatch.id)}
                >
                  ورود به اتاق بازی ←
                </button>
              </div>
            </div>

            <div className="td-home-pulse-grid">
              {/* Widget 1: Exact Score Prediction */}
              <div className="td-home-pulse-box">
                <div className="td-home-pulse-box-head">
                  <h3>پیش‌بینی نتیجه دقیق</h3>
                  <span className="td-home-pulse-box-sub" dir="ltr">
                    پیش‌بینی غالب هواداران: {numberFa.format(consensusScore.away)}–{numberFa.format(consensusScore.home)}
                  </span>
                </div>

                <div className="td-home-score-stepper-row">
                  <div className="td-home-score-team">
                    <span className="td-home-score-team-name">{activeMatch.home.name}</span>
                    <div className="td-home-stepper-ctrl">
                      <button
                        type="button"
                        className="td-home-step-btn"
                        aria-label={`کاهش گل ${activeMatch.home.name}`}
                        onClick={() => adjustDraft("home", -1)}
                      >
                        −
                      </button>
                      <span
                        key={`${activeMatchId}-h-${currentDraft.home}`}
                        className="td-home-step-val td-digit-pop"
                        aria-live="polite"
                      >
                        {numberFa.format(currentDraft.home)}
                      </span>
                      <button
                        type="button"
                        className="td-home-step-btn"
                        aria-label={`افزایش گل ${activeMatch.home.name}`}
                        onClick={() => adjustDraft("home", 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <span className="td-home-score-vs" aria-hidden="true">–</span>

                  <div className="td-home-score-team">
                    <span className="td-home-score-team-name">{activeMatch.away.name}</span>
                    <div className="td-home-stepper-ctrl">
                      <button
                        type="button"
                        className="td-home-step-btn"
                        aria-label={`کاهش گل ${activeMatch.away.name}`}
                        onClick={() => adjustDraft("away", -1)}
                      >
                        −
                      </button>
                      <span
                        key={`${activeMatchId}-a-${currentDraft.away}`}
                        className="td-home-step-val td-digit-pop"
                        aria-live="polite"
                      >
                        {numberFa.format(currentDraft.away)}
                      </span>
                      <button
                        type="button"
                        className="td-home-step-btn"
                        aria-label={`افزایش گل ${activeMatch.away.name}`}
                        onClick={() => adjustDraft("away", 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="td-home-pred-foot">
                  <button type="button" className="td-home-submit-btn" onClick={submitScorePrediction}>
                    {savedPred ? "به‌روزرسانی پیش‌بینی" : "ثبت پیش‌بینی نتیجه"}
                  </button>
                  {savedPred && (
                    <span key={savedPred.savedAt} className="td-home-pred-saved td-saved-pop">
                      ثبت‌شده: {activeMatch.home.name} {numberFa.format(savedPred.home)} –{" "}
                      {numberFa.format(savedPred.away)} {activeMatch.away.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Widget 2: Match Winner / Outcome Vote */}
              <div className="td-home-pulse-box">
                <div className="td-home-pulse-box-head">
                  <h3>رأی برنده بازی</h3>
                  <span className="td-home-pulse-box-sub">نتیجه از نگاه هواداران</span>
                </div>
                <FanPollWidget
                  match={activeMatch}
                  userVote={currentUser ? liveVotes[activeMatch.id] || null : null}
                  onVote={handleWinnerVote}
                />
              </div>

              {/* Widget 3: Man of the Match Vote */}
              <div className="td-home-pulse-box">
                <div className="td-home-pulse-box-head">
                  <h3>انتخاب بهترین بازیکن زمین</h3>
                  <span className="td-home-pulse-box-sub">
                    {numberFa.format(activeMotmData.totalVotes)} رأی
                  </span>
                </div>
                <div className="td-home-motm-list">
                  {activeMotmData.candidates.slice(0, 4).map((entry) => {
                    const userPicked = currentUser && motmVotes[activeMatch.id] === entry.player.id;
                    return (
                      <button
                        key={entry.player.id}
                        type="button"
                        aria-pressed={Boolean(userPicked)}
                        className={`td-home-motm-item ${userPicked ? "is-picked" : ""}`}
                        onClick={() => handleMotmPick(entry.player.id, entry.player.name)}
                      >
                        <span
                          className="td-home-motm-fill"
                          style={{ transform: `scaleX(${entry.pct / 100})` }}
                          aria-hidden="true"
                        />
                        <span className="td-home-motm-row">
                          <span className="td-home-motm-player">
                            <span
                              className="td-home-motm-num"
                              style={{ background: entry.team?.color || "var(--brand-primary)" }}
                            >
                              {numberFa.format(entry.player.number || 10)}
                            </span>
                            <span>
                              <strong>{entry.player.name}</strong>
                              <small>{entry.team?.name}</small>
                            </span>
                          </span>
                          <span className="td-home-motm-pct">{numberFa.format(entry.pct)}٪</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Widget 4: Quick Fan Reactions (Moderation-Free) */}
              <div className="td-home-pulse-box">
                <div className="td-home-pulse-box-head">
                  <h3>واکنش سریع هواداری</h3>
                  <span className="td-home-pulse-box-sub">حس‌وحال مسابقه با یک ضربه</span>
                </div>
                <div className="td-home-react-grid">
                  {FAN_REACTIONS.map((react, idx) => {
                    const isActive = Boolean(currentUser && reactionsMap[activeMatch.id]?.[react.id]);
                    const count =
                      react.baseOffset +
                      ((activeMatch.id.charCodeAt(0) + idx * 7) % 19) +
                      (isActive ? 1 : 0);
                    return (
                      <button
                        key={react.id}
                        type="button"
                        aria-pressed={isActive}
                        className={`td-home-react-btn ${isActive ? "is-active" : ""}`}
                        onClick={() => toggleFanReaction(react.id, react.label)}
                      >
                        <span className="td-home-react-label">{react.label}</span>
                        <span key={`${react.id}-${count}`} className="td-home-react-count td-digit-pop">
                          {numberFa.format(count)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* 8. Active Polls Section — Zero static auth box, zero closed-polls clutter, direct CTA to Poll Archive (?page=polls) */
function HomePollsHub({ currentUser, onRequireAuth, onNavigate, onNotify }) {
  const [categoryFilter, setCategoryFilter] = useState("همه");
  const [votesMap, setVotesMap] = useState(() => readStorage("tf_home_polls_votes", {}));
  const [revealResults, setRevealResults] = useState({});
  const [pollNotesMap, setPollNotesMap] = useState(() => readStorage("tf_home_poll_notes", {}));
  const [noteDrafts, setNoteDrafts] = useState({});
  const [suggestedPolls, setSuggestedPolls] = useState(() => readStorage("tf_home_poll_suggestions", []));
  const [suggestTitle, setSuggestTitle] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);

  const chipsDrag = useDragScroll();
  const categories = ["همه", "فوتبال اروپا", "فوتبال ایران"];

  const activePolls = useMemo(() => {
    return HOME_POLLS.filter(
      (p) =>
        p.status === "active" &&
        (categoryFilter === "همه" || p.category === categoryFilter)
    );
  }, [categoryFilter]);

  const castVote = (pollId, optionId) => {
    onRequireAuth?.("برای ثبت رأی در نظرسنجی‌ها وارد حساب کاربری شوید.", () => {
      setVotesMap((prev) => {
        const next = { ...prev, [pollId]: optionId };
        writeStorage("tf_home_polls_votes", next);
        return next;
      });
      onNotify?.("رأی شما در نظرسنجی ثبت شد");
    });
  };

  const addPollNote = (e, pollId) => {
    e.preventDefault();
    const text = (noteDrafts[pollId] || "").trim();
    if (!currentUser) {
      onRequireAuth?.("برای ثبت دلیل انتخاب در نظرسنجی وارد حساب کاربری شوید.", (user) => {
        if (!text) return;
        setPollNotesMap((prev) => {
          const item = { id: `upn-${Date.now()}`, author: user.name, text, time: "هم‌اکنون" };
          const next = { ...prev, [pollId]: [item, ...(prev[pollId] || [])] };
          writeStorage("tf_home_poll_notes", next);
          return next;
        });
        setNoteDrafts((prev) => ({ ...prev, [pollId]: "" }));
        onNotify?.("دیدگاه کوتاه شما در نظرسنجی ثبت شد");
      });
      return;
    }
    if (!text) return;
    setPollNotesMap((prev) => {
      const item = { id: `upn-${Date.now()}`, author: currentUser.name, text, time: "هم‌اکنون" };
      const next = { ...prev, [pollId]: [item, ...(prev[pollId] || [])] };
      writeStorage("tf_home_poll_notes", next);
      return next;
    });
    setNoteDrafts((prev) => ({ ...prev, [pollId]: "" }));
    onNotify?.("دیدگاه کوتاه شما در نظرسنجی ثبت شد");
  };

  const submitSuggestion = (e) => {
    e.preventDefault();
    if (!suggestTitle.trim()) return;
    onRequireAuth?.("برای پیشنهاد نظرسنجی جدید وارد حساب کاربری شوید.", (user) => {
      setSuggestedPolls((prev) => {
        const next = [
          { id: `sug-${Date.now()}`, title: suggestTitle.trim(), author: user.name, time: "هم‌اکنون" },
          ...prev
        ];
        writeStorage("tf_home_poll_suggestions", next);
        return next;
      });
      setSuggestTitle("");
      onNotify?.("پیشنهاد نظرسنجی جدید ثبت شد");
    });
  };

  return (
    <section className="td-home-polls" aria-label="بخش نظرسنجی‌های طرفداری">
      <div className="td-home-section-head">
        <div className="td-home-head-title">
          <h2>نظرسنجی‌های طرفداری</h2>
          <span className="td-home-head-sub">
            رأی‌گیری فعال جامعه کاربران · برای مرور نظرسنجی‌های پیشین به آرشیو بروید
          </span>
        </div>

        <a
          className="td-home-more-link is-edge-left"
          href={pageHref("polls")}
          onClick={(e) => handleSpaClick(e, onNavigate, "polls")}
        >
          آرشیو نظرسنجی‌ها ←
        </a>
      </div>

      <div className="td-home-polls-controls">
        <div
          ref={chipsDrag.ref}
          className={`td-home-fav-inline no-scrollbar ${chipsDrag.dragging ? "is-dragging" : ""}`}
          role="group"
          aria-label="فیلتر موضوعی نظرسنجی‌ها"
          {...chipsDrag.dragProps}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={categoryFilter === cat}
              className={`td-home-chip-btn ${categoryFilter === cat ? "is-active" : ""}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="td-home-outline-btn"
          onClick={() => {
            onRequireAuth?.("برای پیشنهاد موضوع نظرسنجی جدید وارد حساب کاربری شوید.", () => {
              setSuggestOpen((v) => !v);
            });
          }}
        >
          {suggestOpen && currentUser ? "بستن فرم پیشنهاد" : "پیشنهاد نظرسنجی جدید"}
        </button>
      </div>

      {suggestOpen && currentUser && (
        <form className="td-home-poll-suggest" onSubmit={submitSuggestion}>
          <div className="td-home-pulse-input-row">
            <input
              type="text"
              aria-label="عنوان نظرسنجی پیشنهادی"
              placeholder="موضوع یا سوال نظرسنجی پیشنهادی خود را بنویسید..."
              maxLength={180}
              value={suggestTitle}
              onChange={(e) => setSuggestTitle(e.target.value)}
            />
            <button type="submit" className="td-home-submit-btn" disabled={!suggestTitle.trim()}>
              ثبت پیشنهاد
            </button>
          </div>
          {suggestedPolls.length > 0 && (
            <div className="td-home-suggest-list">
              <span>پیشنهادهای ثبت‌شده شما:</span>
              {suggestedPolls.slice(0, 3).map((s) => (
                <div key={s.id} className="td-home-suggest-item">
                  <span>{s.title}</span>
                  <small>{s.time}</small>
                </div>
              ))}
            </div>
          )}
        </form>
      )}

      {activePolls.length === 0 ? (
        <div className="td-home-empty">در این دسته‌بندی نظرسنجی فعالی ثبت نشده است.</div>
      ) : (
        <div className="td-home-polls-grid">
          {activePolls.map((poll) => {
            const userVote = currentUser ? votesMap[poll.id] || null : null;
            const showResults = Boolean(userVote) || Boolean(revealResults[poll.id]);
            const totalVotes =
              poll.options.reduce((sum, o) => sum + o.baseVotes, 0) + (userVote ? 1 : 0);
            const notes = [...(pollNotesMap[poll.id] || []), ...(poll.seedNotes || [])];

            return (
              <article key={poll.id} className="td-home-poll-card">
                <div className="td-home-poll-head">
                  <span>
                    {poll.category} · {poll.deadline}
                  </span>
                  <span className="td-home-poll-total">{numberFa.format(totalVotes)} رای</span>
                </div>

                <h3>{poll.question}</h3>

                <div className="td-home-poll-options" role="group" aria-label={poll.question}>
                  {poll.options.map((opt) => {
                    const isSelected = userVote === opt.id;
                    const count = opt.baseVotes + (isSelected ? 1 : 0);
                    const pct = totalVotes ? Math.round((count / totalVotes) * 100) : 0;

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isSelected}
                        className={`td-home-poll-opt ${isSelected ? "is-selected" : ""}`}
                        onClick={() => castVote(poll.id, opt.id)}
                      >
                        <span
                          className="td-home-poll-fill"
                          style={{ transform: `scaleX(${showResults ? pct / 100 : 0})` }}
                          aria-hidden="true"
                        />
                        <span className="td-home-poll-row">
                          <span className="td-home-poll-label">{opt.label}</span>
                          {showResults && (
                            <span className="td-home-poll-pct">
                              {numberFa.format(pct)}٪ ({numberFa.format(count)})
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="td-home-poll-meta-row">
                  <span>
                    {userVote
                      ? "رأی شما ثبت شد · امکان تغییر گزینه فعال است"
                      : "برای ثبت رأی یکی از گزینه‌ها را انتخاب کنید"}
                  </span>
                  {!userVote && (
                    <button
                      type="button"
                      className="td-home-text-btn"
                      onClick={() =>
                        setRevealResults((prev) => ({ ...prev, [poll.id]: !prev[poll.id] }))
                      }
                    >
                      {revealResults[poll.id] ? "پنهان کردن نتایج" : "مشاهده نتایج فعلی"}
                    </button>
                  )}
                </div>

                <div className="td-home-poll-notes">
                  <form
                    className="td-home-poll-note-form"
                    onSubmit={(e) => addPollNote(e, poll.id)}
                  >
                    <input
                      type="text"
                      aria-label="دلیل انتخاب شما در نظرسنجی"
                      placeholder="دلیل انتخاب یا دیدگاه کوتاه شما..."
                      maxLength={200}
                      value={noteDrafts[poll.id] || ""}
                      onChange={(e) =>
                        setNoteDrafts((prev) => ({ ...prev, [poll.id]: e.target.value }))
                      }
                    />
                    <button
                      type="submit"
                      className="td-home-outline-btn"
                      disabled={Boolean(currentUser) && !(noteDrafts[poll.id] || "").trim()}
                    >
                      ثبت نظر
                    </button>
                  </form>

                  {notes.length > 0 && (
                    <div className="td-home-poll-notes-list">
                      {notes.slice(0, 2).map((n) => (
                        <div key={n.id} className="td-home-poll-note-item">
                          <strong>{n.author}:</strong> <span>{n.text}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="td-home-center-action">
        <a
          className="td-home-archive-cta"
          href={pageHref("polls")}
          onClick={(e) => handleSpaClick(e, onNavigate, "polls")}
        >
          مشاهده آرشیو کامل نظرسنجی‌های طرفداری ←
        </a>
      </div>
    </section>
  );
}

export default function HomePage({
  onNavigate,
  onOpenLiveMatch,
  currentUser = null,
  onRequireAuth,
  onNotify,
  liveVotes = {},
  motmVotes = {},
  onVoteMatch,
  onVoteMotm
}) {
  return (
    <div className="td-preview td-home" dir="rtl">
      <HeroSlider onNavigate={onNavigate} />

      <LatestNewsBox onNavigate={onNavigate} />

      <EditorialPicksSlider onNavigate={onNavigate} />

      <HomeLiveMatches
        onNavigate={onNavigate}
        onOpenLiveMatch={onOpenLiveMatch}
        liveVotes={liveVotes}
        onVoteMatch={onVoteMatch}
        onRequireAuth={onRequireAuth}
        onNotify={onNotify}
      />

      <HomeVideosSection onNavigate={onNavigate} />

      <UserPostsSpotlightSlider
        onNavigate={onNavigate}
        currentUser={currentUser}
        onRequireAuth={onRequireAuth}
        onNotify={onNotify}
      />

      <HomeMatchFanPulse
        onOpenLiveMatch={onOpenLiveMatch}
        currentUser={currentUser}
        onRequireAuth={onRequireAuth}
        onNotify={onNotify}
        liveVotes={liveVotes}
        motmVotes={motmVotes}
        onVoteMatch={onVoteMatch}
        onVoteMotm={onVoteMotm}
      />

      <HomePollsHub
        currentUser={currentUser}
        onRequireAuth={onRequireAuth}
        onNavigate={onNavigate}
        onNotify={onNotify}
      />
    </div>
  );
}
