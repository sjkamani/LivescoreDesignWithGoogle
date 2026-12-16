import React, { useMemo, useState } from "react";
import { numberFa } from "../data.js";
import { CommentIcon, HeartIcon } from "./LiveShared.jsx";

function sideMeta(side, match) {
  if (side === "home") {
    return { label: `هوادار ${match.home.name}`, color: match.home.color };
  }
  if (side === "away") {
    return { label: `هوادار ${match.away.name}`, color: match.away.color };
  }
  return { label: "بی‌طرف", color: "#5c6470" };
}

export default function MatchComments({
  match,
  comments,
  likedIds,
  onAddComment,
  onAddReply,
  onToggleLike
}) {
  const [sortBy, setSortBy] = useState("newest"); // "newest" | "popular"
  const [author, setAuthor] = useState(() => {
    try {
      return localStorage.getItem("tf_user_display_name") || "";
    } catch {
      return "";
    }
  });
  const [side, setSide] = useState("neutral");
  const [text, setText] = useState("");
  const [newsOpen, setNewsOpen] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  const totalCount = useMemo(() => {
    return comments.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0);
  }, [comments]);

  const sortedComments = useMemo(() => {
    const list = [...comments];
    if (sortBy === "popular") {
      list.sort((a, b) => {
        const aLikes = a.likes + (likedIds[a.id] ? 1 : 0);
        const bLikes = b.likes + (likedIds[b.id] ? 1 : 0);
        return bLikes - aLikes;
      });
    }
    return list;
  }, [comments, sortBy, likedIds]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) return;
    const displayName = author.trim() || "کاربر طرفداری";
    try {
      if (author.trim()) localStorage.setItem("tf_user_display_name", author.trim());
    } catch {}
    onAddComment(match.id, { author: displayName, side, text: cleaned });
    setText("");
  };

  const handleReplySubmit = (e, parentId) => {
    e.preventDefault();
    const cleaned = replyText.trim();
    if (!cleaned) return;
    const displayName = author.trim() || "کاربر طرفداری";
    try {
      if (author.trim()) localStorage.setItem("tf_user_display_name", author.trim());
    } catch {}
    onAddReply(match.id, parentId, { author: displayName, side, text: cleaned });
    setReplyText("");
    setReplyingTo(null);
  };

  return (
    <section id="match-fan-pulse" className="detail-card comments-card" aria-label="نبض هواداران طرفداری">
      <div className="detail-card-head">
        <div className="pulse-title-wrap">
          <h2 className="detail-card-title">نبض هواداران طرفداری</h2>
          <span className="pulse-count">
            <CommentIcon />
            <span>{numberFa.format(totalCount)} دیدگاه</span>
          </span>
        </div>

        <div className="sort-tabs" role="group" aria-label="مرتب‌سازی دیدگاه‌ها">
          <button
            type="button"
            className={`sort-btn ${sortBy === "newest" ? "is-active" : ""}`}
            aria-pressed={sortBy === "newest"}
            onClick={() => setSortBy("newest")}
          >
            جدیدترین
          </button>
          <button
            type="button"
            className={`sort-btn ${sortBy === "popular" ? "is-active" : ""}`}
            aria-pressed={sortBy === "popular"}
            onClick={() => setSortBy("popular")}
          >
            محبوب‌ترین
          </button>
        </div>
      </div>

      {/* Linked default match news banner */}
      {match.defaultNews && (
        <div className="linked-news-box">
          <div className="linked-news-top">
            <div className="linked-news-kicker">
              <span className="linked-news-tag">خبر اختصاصی بازی</span>
              <span aria-hidden="true">•</span>
              <span>دیدگاه‌ها مستقیماً روی خبر این بازی در طرفداری ثبت می‌شوند</span>
            </div>
            <button
              type="button"
              className="linked-news-toggle"
              aria-expanded={newsOpen}
              onClick={() => setNewsOpen((v) => !v)}
            >
              {newsOpen ? "بستن متن خبر" : "مشاهده خبر بازی"}
            </button>
          </div>
          <p className="linked-news-title">{match.defaultNews.title}</p>
          {newsOpen && <p className="linked-news-summary">{match.defaultNews.summary}</p>}
        </div>
      )}

      {/* Comment Composer */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="comment-form-meta">
          <input
            type="text"
            className="comment-name-input"
            placeholder="نام نمایشی (اختیاری)"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            maxLength={32}
            aria-label="نام نمایشی"
          />

          <div className="flair-picker" role="group" aria-label="انتخاب تیم مورد حمایت">
            <button
              type="button"
              className={`flair-btn ${side === "home" ? "is-active" : ""}`}
              style={{ "--flair-color": match.home.color }}
              onClick={() => setSide("home")}
            >
              {match.home.name}
            </button>
            <button
              type="button"
              className={`flair-btn ${side === "neutral" ? "is-active" : ""}`}
              style={{ "--flair-color": "#65676b" }}
              onClick={() => setSide("neutral")}
            >
              بی‌طرف
            </button>
            <button
              type="button"
              className={`flair-btn ${side === "away" ? "is-active" : ""}`}
              style={{ "--flair-color": match.away.color }}
              onClick={() => setSide("away")}
            >
              {match.away.name}
            </button>
          </div>
        </div>

        <textarea
          className="comment-textarea"
          rows={2}
          placeholder={`دیدگاهت درباره دیدار ${match.home.name} و ${match.away.name} رو بنویس...`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={400}
          aria-label="متن دیدگاه"
        />

        <div className="comment-form-foot">
          <span className="comment-hint">هم‌زمان در صفحه خبر این بازی منتشر می‌شود</span>
          <button type="submit" className="comment-submit-btn" disabled={!text.trim()}>
            ارسال دیدگاه
          </button>
        </div>
      </form>

      {/* Comment List */}
      {sortedComments.length ? (
        <div className="comments-list">
          {sortedComments.map((c) => {
            const meta = sideMeta(c.side, match);
            const liked = Boolean(likedIds[c.id]);
            const likeTotal = c.likes + (liked ? 1 : 0);
            const isReplying = replyingTo === c.id;

            return (
              <article className="comment-item" key={c.id}>
                <div className="comment-avatar" style={{ background: meta.color }} aria-hidden="true">
                  {c.author.slice(0, 1)}
                </div>

                <div className="comment-body">
                  <div className="comment-head">
                    <span className="comment-author">{c.author}</span>
                    <span aria-hidden="true" className="comment-dot">•</span>
                    <span className="comment-flair" style={{ color: meta.color }}>{meta.label}</span>
                    <span aria-hidden="true" className="comment-dot">•</span>
                    <span className="comment-time">{c.time}</span>
                  </div>

                  <p className="comment-text">{c.text}</p>

                  <div className="comment-actions">
                    <button
                      type="button"
                      className={`comment-action-btn ${liked ? "is-liked" : ""}`}
                      aria-pressed={liked}
                      onClick={() => onToggleLike(c.id)}
                    >
                      <HeartIcon filled={liked} />
                      <span>{numberFa.format(likeTotal)}</span>
                    </button>

                    <button
                      type="button"
                      className="comment-action-btn"
                      onClick={() => {
                        setReplyingTo(isReplying ? null : c.id);
                        setReplyText("");
                      }}
                    >
                      <span>{isReplying ? "انصراف" : "پاسخ"}</span>
                    </button>
                  </div>

                  {isReplying && (
                    <form className="reply-form" onSubmit={(e) => handleReplySubmit(e, c.id)}>
                      <input
                        type="text"
                        className="reply-input"
                        placeholder={`پاسخ به ${c.author}...`}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        maxLength={280}
                        autoFocus
                      />
                      <button type="submit" className="reply-submit-btn" disabled={!replyText.trim()}>
                        ارسال
                      </button>
                    </form>
                  )}

                  {c.replies && c.replies.length > 0 && (
                    <div className="replies-list">
                      {c.replies.map((r) => {
                        const rMeta = sideMeta(r.side, match);
                        const rLiked = Boolean(likedIds[r.id]);
                        const rLikeTotal = r.likes + (rLiked ? 1 : 0);
                        return (
                          <div className="reply-item" key={r.id}>
                            <div className="comment-avatar is-sm" style={{ background: rMeta.color }} aria-hidden="true">
                              {r.author.slice(0, 1)}
                            </div>
                            <div className="comment-body">
                              <div className="comment-head">
                                <span className="comment-author">{r.author}</span>
                                <span aria-hidden="true" className="comment-dot">•</span>
                                <span className="comment-flair" style={{ color: rMeta.color }}>{rMeta.label}</span>
                                <span aria-hidden="true" className="comment-dot">•</span>
                                <span className="comment-time">{r.time}</span>
                              </div>
                              <p className="comment-text">{r.text}</p>
                              <div className="comment-actions">
                                <button
                                  type="button"
                                  className={`comment-action-btn ${rLiked ? "is-liked" : ""}`}
                                  aria-pressed={rLiked}
                                  onClick={() => onToggleLike(r.id)}
                                >
                                  <HeartIcon filled={rLiked} />
                                  <span>{numberFa.format(rLikeTotal)}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="detail-empty-note">اولین نفری باشید که درباره این بازی دیدگاه ثبت می‌کند.</p>
      )}
    </section>
  );
}
