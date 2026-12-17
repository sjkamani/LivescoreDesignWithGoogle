import React, { useEffect, useMemo, useRef, useState } from "react";
import { competitions, getFixtures, numberFa, tehranDay } from "../data.js";
import {
  extractNodeId,
  feeds,
  getArticleById,
  getRelatedArticles,
  headlines,
  HOME_POLLS,
  library,
  newsPanels,
  normalize,
  SECTION_ORDER,
  sections
} from "../editorialData.js";
import { HeartIcon } from "./LiveShared.jsx";
import MatchCard from "./MatchCard.jsx";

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

export function pageHref(pageId, opts) {
  const options = typeof opts === "string" ? { demo: opts } : opts || {};
  if (options.demo) return `?page=live&demo=${encodeURIComponent(options.demo)}`;
  if (!pageId || pageId === "live") return window.location.pathname || "/";
  if (pageId === "news" && options.articleId) {
    return `?page=news&article=${encodeURIComponent(options.articleId)}`;
  }
  return `?page=${encodeURIComponent(pageId)}`;
}

export function handleSpaClick(e, onNavigate, pageId, opts) {
  if (!onNavigate || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  e.preventDefault();
  onNavigate(pageId, opts);
}

export function imageFallback({ currentTarget: img }) {
  img.onerror = null;
  img.src = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
  img.alt = "";
  img.style.background = "linear-gradient(145deg,#293443,#14202d)";
  img.style.border = "none";
}

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "right" ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TarafdariMark() {
  return (
    <div className="access-mark" aria-hidden="true">
      <svg viewBox="0 0 65.588 64.948" width="46" height="46" fill="#ff8300">
        <path d="M51.143 13.799a32.8 32.8 0 0 1 13.591 20.692l-6.115 3.168q-.611-2.852-1.829-5.588-2.345 1.85-5.308 1.85-4.749 0-7.799-3.046-3.049-3.047-3.05-7.792 0-4.746 3.05-7.795 2.912-2.909 7.367-3.044zm-44.234 9.57L.737 26.567a32.8 32.8 0 0 1 10.67-18.308l5.164 4.442q-.974.887-1.91 1.894 2.757.543 4.863 2.65 3.049 3.047 3.049 7.794 0 4.746-3.049 7.794-3.05 3.049-7.8 3.048-4.748 0-7.798-3.048-.893-.893-1.564-1.908-.232-.376-.378-.651a11 11 0 0 1-.486-1.019q-.274-.623-.441-1.26-.167-.638-.243-1.298v-.01q-.076-.664-.076-1.337v-.009q0-.976.171-1.914" />
        <path d="M32.473 64.948q-6.517 0-12.502-2.503a32.9 32.9 0 0 1-10.354-6.921q-4.431-4.416-6.995-10.341T.054 32.681q0-4.96 1.547-9.826l5.308-2.75q-1.29 4.544-1.29 9.512 0 4.781 1.419 9.216a30 30 0 0 0 4.027 8.18 30 30 0 0 0 6.136 6.469q3.575 2.771 7.835 4.217 2.275.774 4.651 1.12a10.4 10.4 0 0 1-1.693-1.345q-3.05-3.048-3.049-7.794 0-4.748 3.049-7.795t7.799-3.048q4.749 0 7.799 3.048t3.049 7.795q0 4.745-3.049 7.794a10.5 10.5 0 0 1-1.716 1.361q.485-.062.966-.145.65-.108 1.258-.23 4.585-1.153 8.431-3.963 3.922-2.86 6.727-7.018 2.861-4.242 4.303-9.383l6.115-3.168q.237 1.363.368 2.749l.044.452q.135 1.44.135 2.893 0 6.774-2.536 12.712-2.467 5.777-7.064 10.22-4.637 4.48-10.674 6.915-6.21 2.502-13.26 2.502M60.27 16.588q-.384-.664-.794-1.31a30 30 0 0 0-3.356-4.383 29.8 29.8 0 0 0-7.775-6.068A30 30 0 0 0 38.94 1.8q-1.577-.295-3.19-.414a10.4 10.4 0 0 1 3.749 2.345q3.049 3.049 3.05 7.794t-3.05 7.795q-3.05 3.048-7.799 3.047-4.749 0-7.799-3.047-3.049-3.049-3.049-7.795t3.049-7.794a10.4 10.4 0 0 1 3.591-2.29 30 30 0 0 0-4.964.938 30.2 30.2 0 0 0-7.619 3.433q-2.838 1.791-5.222 4.133L6.663 7.362Q11.174 3.457 17.07 1.37 22.874-.683 29.027-.683h.008q1.028 0 2.049.06 1.078.062 2.138.187a32.8 32.8 0 0 1 11.791 3.229q5.758 2.797 10.425 7.454 2.517 2.51 4.47 5.398z" />
      </svg>
      <svg viewBox="0 0 46.845 7.175" width="70" height="12" fill="currentColor">
        <path d="M5.118 5.239a1.8 1.8 0 0 1-.482-.054q-.206-.058-.344-.163a.7.7 0 0 1-.203-.274 1 1 0 0 1-.065-.379.8.8 0 0 1-.16.21q-.232.226-.56.342a2.5 2.5 0 0 1-.392.094l-.358.021a3 3 0 0 1-.345.004 2 2 0 0 1-.3-.043q-.311-.066-.605-.191a2 2 0 0 1-.521-.332 1.7 1.7 0 0 1-.366-.471 1.3 1.3 0 0 1-.141-.612q0-.325.126-.587t.323-.468.438-.36q.247-.155.493-.284a4 4 0 0 1 .481-.205l.475-.162-.438-.195a3 3 0 0 1-.45-.23q-.231-.136-.405-.269t-.24-.223L1.17.916l-.047-.05L.09.406.564-.46.71-.38l.402.212q.257.137.554.296t.58.313q.281.154.517.28l.366.197c.08.043.133.073.16.09a3 3 0 0 1 .402.248q.203.148.362.328t.253.392q.095.212.095.457 0 .353-.087.648a1.4 1.4 0 0 1-.243.479q-.156.195-.377.31-.217.118-.474.162.138-.03.282-.072a1 1 0 0 0 .275-.134q.127-.09.207-.24.079-.152.079-.397 0-.227-.098-.414a1.4 1.4 0 0 0-.249-.339 2 2 0 0 0-.316-.259 2.3 2.3 0 0 0-.29-.166l-.485-.24q-.243-.12-.525-.267L1.883.913a1.4 1.4 0 0 0 .344.234 5 5 0 0 0 .561.242q.301.107.602.212t.532.22q.232.115.377.266a.56.56 0 0 1 .145.403v1.18a.75.75 0 0 0 .069.342.54.54 0 0 0 .18.213q.11.074.244.104a1.1 1.1 0 0 0 .257.03h.054v.88h-.13zm-2.362-.982a1.34 1.34 0 0 0 .587-.14.51.51 0 0 0 .246-.48 1.5 1.5 0 0 0-.094-.54.63.63 0 0 0-.366-.35 6 6 0 0 0-.627-.208 6 6 0 0 0-.706-.126q-.232.104-.351.31a1 1 0 0 0-.12.482q0 .212.094.396a.9.9 0 0 0 .272.327q.177.14.43.235t.584.094zM9.222 2.214l.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087H5.266v-.897h2.85c.03 0 .071-.004.124-.01a.46.46 0 0 0 .307-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.05-.262 9 9 0 0 0-.142-.63zM7.863.767l.652-.655.667.662-.66.655zM13.68 5.239h-.061q-.468 0-.811-.17-.34-.168-.558-.5-.054.17-.177.302a1 1 0 0 1-.279.198q-.16.08-.348.122a1.7 1.7 0 0 1-.373.044H9.17v-.897h1.908a.5.5 0 0 0 .123-.018.5.5 0 0 0 .167-.08.48.48 0 0 0 .141-.172.7.7 0 0 0 .058-.306V2.747h.902v1.015q0 .295.148.436.148.136.47.136h.594v.905zM15.875 3.63q-.184 0-.427.147-.239.14-.464.33-.224.185-.398.36a2 2 0 0 0-.218.234h1.684a.44.44 0 0 0 .257-.076.6.6 0 0 0 .185-.187.8.8 0 0 0 .109-.248 1 1 0 0 0 .032-.252.27.27 0 0 0-.08-.177.5.5 0 0 0-.184-.108 1 1 0 0 0-.239-.036 2 2 0 0 0-.257.014m-2.709 1.609v-.897h.543q.09-.24.254-.45a4 4 0 0 1 .394-.425l-.362-.637.826-.342.264.51q.257-.175.565-.28.311-.109.685-.108.394 0 .64.115t.385.291a.9.9 0 0 1 .184.386 2 2 0 0 1 .048.406q0 .317-.124.616a1.6 1.6 0 0 1-.333.529 1.7 1.7 0 0 1-.496.364q-.283.14-.605.14h-2.868zM15.495 1.152l.652-.655.666.662-.66.656z" />
        <path d="M19.862 5.239h-1.883v-.897h1.477a1 1 0 0 0 .124-.01.45.45 0 0 0 .163-.055.4.4 0 0 0 .14-.14q.062-.097.062-.256 0-.237-.116-.443a4 4 0 0 0-.264-.392 4 4 0 0 0-.271-.313 1.4 1.4 0 0 1-.149-.18l.677-.644q.25.252.482.521.235.27.416.544.182.27.287.55.105.277.105.544 0 .482-.196.795-.192.313-.51.49-.319.173-.732.226-.41.057-.873.06m1.532-4.634-.087-.145.67-.665.58.78-3.835 1.66v-.825l2.676-.81zM27.808.458l-2.847.76.268.932a1 1 0 0 1 .272.248q.105.144.16.342a2.5 2.5 0 0 1 .068.526 7 7 0 0 1 .014.439 3 3 0 0 1-.08.662 2.2 2.2 0 0 1-.278.64 2 2 0 0 1-.573.57 2.5 2.5 0 0 1-.949.363q-.31.057-.637.072a6 6 0 0 1-.663.014l-.597-.032q-.283-.021-.493-.05l.207-.865q.213.025.43.047.218.026.446.026.228.004.453-.008.225-.007.438-.036a1.5 1.5 0 0 0 .453-.133 1 1 0 0 0 .358-.277q.152-.18.236-.435.083-.26.083-.613 0-.424-.112-.676a.62.62 0 0 0-.319-.313 1.3 1.3 0 0 0-.47-.094q-.272-.007-.566-.007a.5.5 0 0 0-.257.094.6.6 0 0 0-.152.133.4.4 0 0 0-.054.111h.032q.366 0 .641.109.276.107.456.298t.272.45a1.6 1.6 0 0 1 .09.544q0 .424-.148.72a1.3 1.3 0 0 1-.402.475q-.253.184-.587.266a3 3 0 0 1-.713.083 2.5 2.5 0 0 1-.503-.047 1.3 1.3 0 0 1-.41-.159.8.8 0 0 1-.278-.266.75.75 0 0 1-.102-.4.8.8 0 0 1 .069-.342q.069-.151.185-.26.119-.11.275-.172.16-.064.337-.065.242 0 .445.069.206.064.355.183.149.12.232.285a.8.8 0 0 1 .083.36q0 .05-.007.094t-.018.086q.069-.06.101-.18.037-.119.037-.273 0-.22-.102-.389a.8.8 0 0 0-.264-.263 1.1 1.1 0 0 0-.359-.144 1.6 1.6 0 0 0-.38-.047q-.322 0-.597.098a.9.9 0 0 0-.38.284q.007-.303.105-.569t.278-.468.427-.37q.257-.15.638-.15m2.94 3.43h-.1q-.284 0-.544-.054a2 2 0 0 1-.482-.155 1.6 1.6 0 0 1-.395-.274 1.4 1.4 0 0 1-.278-.392 1 1 0 0 1-.225.238 1.4 1.4 0 0 1-.293.169 1.8 1.8 0 0 1-.33.104 2 2 0 0 1-.326.033q-.29 0-.55-.101a1.4 1.4 0 0 1-.453-.285 1.4 1.4 0 0 1-.311-.453 1.5 1.5 0 0 1-.113-.601q0-.39.149-.685a1.7 1.7 0 0 1 .395-.514q.246-.224.565-.378.321-.159.666-.274l-.087-.346.884-.205.659 2.55a.86.86 0 0 0 .188.377q.13.14.282.22.157.075.316.104.162.025.282.025h.101zm-2.23-1.79a.7.7 0 0 0 .01-.24 1 1 0 0 0-.028-.18 3 3 0 0 0-.07-.25l-.086-.298q-.58.184-.88.418a.7.7 0 0 0-.297.572.48.48 0 0 0 .213.41.6.6 0 0 0 .218.098.6.6 0 0 0 .235.014q.271-.04.453-.158a.57.57 0 0 0 .232-.386" />
        <path d="m32.699 2.214.029.119q.026.094.054.23.03.134.058.3.033.165.058.334.03.166.043.324.018.159.018.277 0 .371-.123.645-.123.27-.322.446a1.3 1.3 0 0 1-.449.263q-.247.087-.496.087h-.963v-.897h.988q.044 0 .123-.01a.457.457 0 0 0 .308-.23.6.6 0 0 0 .062-.304 3.526 3.526 0 0 0-.047-.436 6 6 0 0 0-.051-.262 9 9 0 0 0-.141-.63zM31.34.767l.652-.655.666.662-.66.655zM35.575 5.238q-.398 0-.684-.05a1.8 1.8 0 0 1-.482-.14.9.9 0 0 1-.315-.246 1.1 1.1 0 0 1-.177-.345 2 2 0 0 1-.084-.447 8 8 0 0 1-.018-.554V.046h.902v3.41q0 .288.018.46.023.174.105.27a.46.46 0 0 0 .257.127q.175.028.478.028z" />
        <path d="M38.237 5.231q-.663 0-1.05-.342-.2.184-.442.267a1.5 1.5 0 0 1-.5.082h-.815v-.896h.815a1 1 0 0 0 .123-.014.4.4 0 0 0 .163-.069.5.5 0 0 0 .145-.165.64.64 0 0 0 .061-.306V2.75h.902v1.022q0 .295.137.432.142.133.46.133.044 0 .124-.014a.485.485 0 0 0 .308-.245.65.65 0 0 0 .061-.306V2.751h.898v1.022q0 .295.141.436.146.137.468.137a.487.487 0 0 0 .29-.097.5.5 0 0 0 .137-.173.66.66 0 0 0 .058-.303 3.038 3.038 0 0 0-.047-.425 5 5 0 0 0-.044-.252 11 11 0 0 0-.137-.601l.85-.277.03.115.05.223a7 7 0 0 1 .123.623q.03.162.047.32.02.156.019.274 0 .368-.123.645-.12.273-.316.457-.195.18-.441.27-.247.09-.496.093-.674 0-1.065-.352-.2.182-.442.266-.24.08-.492.08M43.983 5.019a2.6 2.6 0 0 1-.185.892 2 2 0 0 1-.45.677q-.285.282-.69.432-.407.152-.917.152h-.45v-.897h.45q.348 0 .601-.072a.96.96 0 0 0 .417-.23.96.96 0 0 0 .242-.414q.08-.252.08-.616V2.75h.902z" />
      </svg>
    </div>
  );
}

export function Feature({ onNavigate }) {
  const [index, setIndex] = useState(0);
  const item = headlines[index];
  const articleId = extractNodeId(item.url);

  return (
    <div className="td-feature">
      <a
        href={pageHref("news", { articleId })}
        onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
      >
        <img onError={imageFallback} referrerPolicy="no-referrer" src={item.image} alt="" />
        <h1>{item.title}</h1>
      </a>
      <div>
        {headlines.map((s, i) => (
          <button
            key={s.url}
            type="button"
            aria-label={s.title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export function ContentRow({ s, page, onNavigate }) {
  const articleId = extractNodeId(s.url);
  const sub =
    s.meta ||
    (page === "video"
      ? "▶ تماشا و مطالعه در طرفداری"
      : s.title.includes("آهنگ")
        ? "♫ شنیدن و دیدگاه در طرفداری"
        : "مطالعه خبر در طرفداری");

  return (
    <a
      className="td-row"
      href={pageHref("news", { articleId })}
      onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
    >
      {s.image ? (
        <img onError={imageFallback} referrerPolicy="no-referrer" src={s.image} loading="lazy" alt="" />
      ) : (
        <span aria-hidden="true">♫</span>
      )}
      <span>
        <strong>{s.title}</strong>
        <small>{sub}</small>
      </span>
    </a>
  );
}

export function FilterChips({ options, value, onChange }) {
  return options.map((f) => (
    <button type="button" key={f} aria-pressed={value === f} onClick={() => onChange(f)}>
      {f}
    </button>
  ));
}

export function SearchField({ value, onChange }) {
  return (
    <input
      type="search"
      aria-label="جست‌وجو در مطالب"
      placeholder="جست‌وجو در مطالب…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function AdSpace({ type }) {
  return (
    <div className={`ad-space ${type}`} aria-label="جایگاه نمایشی تبلیغات">
      <span>تبلیغات</span>
    </div>
  );
}

export function HeadlinePanel({ index, onNavigate, highlightKeywords = [], filterKeywords = null }) {
  const [choice, choose] = useState(index);
  const [name] = newsPanels[index];
  const [, rawRows] = newsPanels[choice];
  const footPage = index === 5 ? "users" : "archive";

  const rows = useMemo(() => {
    let list = rawRows;
    if (filterKeywords && filterKeywords.length > 0) {
      list = rawRows.filter(([, text]) => filterKeywords.some((kw) => text.includes(kw)));
    } else if (highlightKeywords.length > 0) {
      list = [...rawRows].sort((a, b) => {
        const am = highlightKeywords.some((kw) => a[1].includes(kw)) ? 1 : 0;
        const bm = highlightKeywords.some((kw) => b[1].includes(kw)) ? 1 : 0;
        return bm - am;
      });
    }
    return list;
  }, [rawRows, filterKeywords, highlightKeywords]);

  return (
    <section className="stream">
      <h2>
        {name}
        {index === 0 && (
          <select
            aria-label="فیلتر آخرین اخبار"
            value={choice}
            onChange={(e) => choose(Number(e.target.value))}
          >
            {newsPanels.slice(0, 5).map(([label], i) => (
              <option value={i} key={label}>
                {i ? label : "همه"}
              </option>
            ))}
          </select>
        )}
      </h2>
      <div className="stream-body" key={choice}>
        {rows.length === 0 ? (
          <div className="stream-empty">خبری منطبق با تیم‌های انتخابی در این بخش ثبت نشده است.</div>
        ) : (
          rows.map(([id, text]) => {
            const articleId = String(id);
            const isMatch = highlightKeywords.length > 0 && highlightKeywords.some((kw) => text.includes(kw));
            return (
              <a
                key={id}
                className={isMatch ? "is-fav-match" : undefined}
                href={pageHref("news", { articleId })}
                onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
              >
                {text}
              </a>
            );
          })
        )}
      </div>
      <a
        className="stream-foot"
        href={pageHref(footPage)}
        onClick={(e) => handleSpaClick(e, onNavigate, footPage)}
      >
        مشاهده مطالب بیشتر
      </a>
    </section>
  );
}

function Discussion({ article, onCountChange, currentUser = null, onRequireAuth, onNotify }) {
  const [userCommentsMap, setUserCommentsMap] = useState(() => readStorage("tf_article_comments", {}));
  const [userRepliesMap, setUserRepliesMap] = useState(() => readStorage("tf_article_replies", {}));
  const [likedIds, setLikedIds] = useState(() => readStorage("tf_article_likes", {}));
  const [draft, setDraft] = useState("");
  const [replyTarget, setReplyTarget] = useState(null);
  const inputRef = useRef(null);

  const posts = useMemo(() => {
    const localList = userCommentsMap[article.id] || [];
    const combined = [...localList, ...(article.seedComments || [])];
    return combined.map((c) => ({
      ...c,
      replies: [...(c.replies || []), ...(userRepliesMap[`${article.id}::${c.id}`] || [])]
    }));
  }, [article, userCommentsMap, userRepliesMap]);

  const totalCount = useMemo(
    () => posts.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0),
    [posts]
  );

  useEffect(() => {
    onCountChange?.(totalCount);
  }, [totalCount, onCountChange]);

  const commitComment = (userObj, cleanText, targetReply) => {
    const displayAuthor = userObj?.name || "هوادار طرفداری";
    if (targetReply) {
      const replyItem = {
        id: `ar-${Date.now()}`,
        name: displayAuthor,
        time: "همین حالا",
        text: cleanText,
        likes: 0
      };
      setUserRepliesMap((prev) => {
        const key = `${article.id}::${targetReply.id}`;
        const next = { ...prev, [key]: [...(prev[key] || []), replyItem] };
        writeStorage("tf_article_replies", next);
        return next;
      });
    } else {
      const commentItem = {
        id: `ac-${Date.now()}`,
        name: displayAuthor,
        time: "همین حالا",
        text: cleanText,
        likes: 0,
        replies: []
      };
      setUserCommentsMap((prev) => {
        const next = { ...prev, [article.id]: [commentItem, ...(prev[article.id] || [])] };
        writeStorage("tf_article_comments", next);
        return next;
      });
    }
    setDraft("");
    setReplyTarget(null);
    onNotify?.(targetReply ? "پاسخ شما ثبت شد" : "دیدگاه شما ثبت شد");
  };

  const submitComment = (e) => {
    e.preventDefault();
    const cleanText = draft.trim();
    if (!currentUser) {
      onRequireAuth?.("برای ارسال دیدگاه درباره این مطلب وارد حساب کاربری شوید.", (userObj) => {
        if (cleanText) commitComment(userObj, cleanText, replyTarget);
      });
      return;
    }
    if (!cleanText) return;
    commitComment(currentUser, cleanText, replyTarget);
  };

  const toggleLike = (commentId) => {
    setLikedIds((prev) => {
      const next = { ...prev };
      if (next[commentId]) {
        delete next[commentId];
      } else {
        next[commentId] = true;
      }
      writeStorage("tf_article_likes", next);
      return next;
    });
  };

  return (
    <section id="comments" className="stream discussion">
      <h2>
        دیدگاه‌ها <small>{numberFa.format(totalCount)} دیدگاه</small>
      </h2>
      <form onSubmit={submitComment}>
        {currentUser && (
          <div className="td-comment-author-bar">
            <span>
              ارسال دیدگاه با حساب <strong>{currentUser.name}</strong>
            </span>
          </div>
        )}
        {replyTarget && (
          <button type="button" className="td-reply-banner" onClick={() => setReplyTarget(null)}>
            پاسخ به {replyTarget.name} ×
          </button>
        )}
        <textarea
          aria-label="دیدگاه شما"
          placeholder={
            replyTarget
              ? `پاسخ به ${replyTarget.name}...`
              : "دیدگاه خود را درباره این مطلب بنویسید..."
          }
          maxLength={1024}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          ref={inputRef}
        />
        <div className="td-discussion-actions">
          <span dir="ltr">{draft.length} / 1024</span>
          <button type="submit" disabled={Boolean(currentUser) && !draft.trim()}>
            {replyTarget ? "ارسال پاسخ" : "ارسال دیدگاه"}
          </button>
        </div>
      </form>
      <div aria-live="polite">
        {posts.map((post) => {
          const isLiked = Boolean(likedIds[post.id]);
          const likeCount = (post.likes || 0) + (isLiked ? 1 : 0);

          return (
            <div key={post.id} className="comment">
              <header>
                <b>{post.name}</b>
                <small>{post.time}</small>
              </header>
              <p>{post.text}</p>
              <div className="td-comment-tools">
                <button
                  type="button"
                  onClick={() => {
                    if (!currentUser) {
                      onRequireAuth?.("برای پاسخ دادن به دیدگاه‌ها وارد حساب کاربری شوید.", () => {
                        setReplyTarget({ id: post.id, name: post.name });
                        window.setTimeout(() => inputRef.current?.focus(), 60);
                      });
                      return;
                    }
                    setReplyTarget({ id: post.id, name: post.name });
                    inputRef.current?.focus();
                  }}
                >
                  پاسخ دادن
                </button>
                <button
                  type="button"
                  className={`td-like-btn ${isLiked ? "is-liked" : ""}`}
                  aria-pressed={isLiked}
                  onClick={() => toggleLike(post.id)}
                >
                  <HeartIcon filled={isLiked} />
                  <span>{numberFa.format(likeCount)}</span>
                </button>
              </div>

              {post.replies?.length > 0 && (
                <div className="td-comment-replies">
                  {post.replies.map((rep) => {
                    const repLiked = Boolean(likedIds[rep.id]);
                    const repCount = (rep.likes || 0) + (repLiked ? 1 : 0);
                    return (
                      <div key={rep.id} className="td-reply-item">
                        <header>
                          <b>{rep.name}</b>
                          <small>{rep.time}</small>
                        </header>
                        <p>{rep.text}</p>
                        <button
                          type="button"
                          className={`td-like-btn ${repLiked ? "is-liked" : ""}`}
                          aria-pressed={repLiked}
                          onClick={() => toggleLike(rep.id)}
                        >
                          <HeartIcon filled={repLiked} />
                          <span>{numberFa.format(repCount)}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function EditorialPreview({ articleId, onNavigate, currentUser = null, onRequireAuth, onNotify }) {
  const article = useMemo(() => getArticleById(articleId), [articleId]);
  const related = useMemo(() => getRelatedArticles(article.id, 4), [article.id]);
  const [commentCount, setCommentCount] = useState(() => (article.seedComments || []).length);

  return (
    <div dir="rtl" className="td-preview">
      <div className="td-columns">
        <div>
          <article className="td-card">
            <div className="td-pad">
              <div className="td-article-crumb">
                <a href={pageHref("home")} onClick={(e) => handleSpaClick(e, onNavigate, "home")}>
                  صفحه اصلی
                </a>{" "}
                /{" "}
                <a
                  href={pageHref(article.isVideo ? "video" : "archive")}
                  onClick={(e) => handleSpaClick(e, onNavigate, article.isVideo ? "video" : "archive")}
                >
                  {article.category}
                </a>
              </div>

              {article.image ? (
                <div className="td-article-media">
                  <img onError={imageFallback} referrerPolicy="no-referrer" src={article.image} alt={article.title} />
                  {(article.isVideo || article.isMusic) && (
                    <span className="td-article-media-tag">
                      {article.isVideo ? "▶ گزارش ویدیویی" : "♫ قطعه موسیقی"}
                    </span>
                  )}
                </div>
              ) : (
                <div className="td-article-cover-placeholder" aria-hidden="true">
                  <span>{article.category}</span>
                </div>
              )}

              <h1>{article.title}</h1>
              <div className="byline">
                <span>{article.views}</span>
                <time>{article.date}</time>
                <a href="#comments">دیدگاه ({numberFa.format(commentCount)})</a>
              </div>
              <div className="author-row">
                <span>{article.author}</span>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  خبر اصلی در طرفداری
                </a>
              </div>
              <div className="news-lead">{article.lead}</div>
              <AdSpace type="in-story" />
            </div>

            <div className="td-pad td-copy">
              {article.blocks.map(([Tag, value], index) => (
                <Tag key={index}>{value}</Tag>
              ))}
            </div>
          </article>

          <section className="tagline">
            <b>برچسب‌ها و موضوعات مرتبط</b>
            <div>
              {article.tags.map((tag) => (
                <a
                  key={`${tag.page}-${tag.label}`}
                  href={pageHref(tag.page)}
                  onClick={(e) => handleSpaClick(e, onNavigate, tag.page)}
                >
                  {tag.label}
                </a>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section className="td-card td-pad td-related-box" aria-label="مطالب مرتبط">
              <h2>مطالب پیشنهادی</h2>
              <div className="td-related-grid">
                {related.map((rel) => {
                  const relId = extractNodeId(rel.id || rel.url);
                  return (
                    <a
                      key={relId}
                      className="td-related-card"
                      href={pageHref("news", { articleId: relId })}
                      onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId: relId })}
                    >
                      {rel.image ? (
                        <img onError={imageFallback} referrerPolicy="no-referrer" loading="lazy" src={rel.image} alt="" />
                      ) : (
                        <div className="td-home-card-cover" aria-hidden="true">
                          <span>{rel.category}</span>
                        </div>
                      )}
                      <div>
                        <strong>{rel.title}</strong>
                        <small>{rel.category}</small>
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          <AdSpace type="inline-ad" />
          <Discussion
            key={article.id}
            article={article}
            onCountChange={setCommentCount}
            currentUser={currentUser}
            onRequireAuth={onRequireAuth}
            onNotify={onNotify}
          />
        </div>

        <aside className="news-side">
          <AdSpace type="banner" />
          <HeadlinePanel index={0} onNavigate={onNavigate} />
          <HeadlinePanel index={5} onNavigate={onNavigate} />
          <section className="stream">
            <h2>وبگردی</h2>
            <AdSpace type="web" />
          </section>
        </aside>
      </div>
    </div>
  );
}

export function MemberPage({ profile, onNavigate }) {
  const [follow, setFollow] = useState(false);
  const [more, setMore] = useState(false);

  return (
    <div dir="rtl" className="td-preview member">
      <div
        className="member-banner"
        style={{
          backgroundImage:
            "url(https://www.tarafdari.com/images/avatar/avatar-default-square.jpg),linear-gradient(120deg,#323b4c,#1c2330)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className="member-bar">
        <h1>trackbaz</h1>
        <button type="button" aria-pressed={follow} onClick={() => setFollow(!follow)}>
          {follow ? "دنبال می‌کنید" : "دنبال کردن"}
        </button>
        <a
          aria-current={profile ? "page" : undefined}
          href={pageHref("profile")}
          onClick={(e) => handleSpaClick(e, onNavigate, "profile")}
        >
          پروفایل
        </a>
        <a
          aria-current={!profile ? "page" : undefined}
          href={pageHref("music")}
          onClick={(e) => handleSpaClick(e, onNavigate, "music")}
        >
          موزیک
        </a>
        <a href="#recent">آخرین مطالب</a>
      </div>

      <div className="member-grid">
        <aside>
          <section className="td-card">
            <h3>عملکرد در طرفداری</h3>
            <dl>
              <dt>امتیاز</dt>
              <dd>۱۱٬۱۵۰</dd>
              <dt>عضویت از</dt>
              <dd>۱۶ روز قبل</dd>
              <dt>آخرین حضور</dt>
              <dd>۱۴ روز قبل</dd>
              <dt>مجموع بازدید از مطالب</dt>
              <dd>۵٬۱۲۱</dd>
            </dl>
          </section>
          {["دنبال‌کنندگان", "دنبال‌شده‌ها"].map((t) => (
            <details key={t} className="td-card">
              <summary>{t} · ۰</summary>
              <p className="td-pad">فهرست خالی است</p>
            </details>
          ))}
          <section id="recent" className="td-card td-list">
            <h3>آخرین مطالب</h3>
            {feeds.music.map((s) => {
              const articleId = extractNodeId(s.url);
              return (
                <a
                  key={s.url}
                  href={pageHref("news", { articleId })}
                  onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
                >
                  {s.title}
                </a>
              );
            })}
          </section>
        </aside>

        {!profile && (
          <section className="td-card">
            {feeds.music.slice(0, more ? 8 : 5).map((s) => (
              <ContentRow key={s.url} s={s} page="music" onNavigate={onNavigate} />
            ))}
            {!more && (
              <button type="button" onClick={() => setMore(true)}>
                نمایش بیشتر
              </button>
            )}
          </section>
        )}
      </div>
    </div>
  );
}

function UserPost({ s, onNavigate, currentUser = null, onRequireAuth, onNotify }) {
  const [follow, setFollow] = useState(false);
  const music = feeds.music.some((m) => m.url === s.url);
  const articleId = extractNodeId(s.url);

  return (
    <article className="td-card user-card">
      <div>
        {music ? (
          <a href={pageHref("profile")} onClick={(e) => handleSpaClick(e, onNavigate, "profile")}>
            trackbaz
          </a>
        ) : (
          <span>مطالب کاربران</span>
        )}
        <button
          type="button"
          aria-pressed={Boolean(currentUser && follow)}
          onClick={() => {
            const toggle = () => {
              const nextVal = !follow;
              setFollow(nextVal);
              onNotify?.(nextVal ? "به فهرست دنبال‌شده‌ها اضافه شد" : "از فهرست دنبال‌شده‌ها حذف شد", nextVal ? "success" : "info");
            };
            if (onRequireAuth) {
              onRequireAuth("برای دنبال کردن کاربران طرفداری وارد حساب کاربری شوید.", toggle);
            } else {
              toggle();
            }
          }}
        >
          {currentUser && follow ? "دنبال می‌کنید ✓" : "+ دنبال کردن"}
        </button>
      </div>
      <a
        href={pageHref("news", { articleId })}
        onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
      >
        <strong>{s.title}</strong>
        <img alt="" referrerPolicy="no-referrer" src={s.image} onError={imageFallback} />
      </a>
    </article>
  );
}

export function AccessPreview({ currentUser = null, onLogin, onLogout, onNavigate }) {
  const [step, setStep] = useState(1);
  const [identifier, setIdentifier] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [code, setCode] = useState("۱۲۳۴۵");
  const [errorMsg, setErrorMsg] = useState("");

  if (currentUser) {
    return (
      <div className="access">
        <section className="td-auth td-auth-signed">
          <TarafdariMark />
          <h1>حساب کاربری شما فعال است</h1>
          <p className="td-auth-welcome">
            خوش آمدید، <strong>{currentUser.name}</strong>
          </p>
          <div className="td-auth-meta">{currentUser.identifier}</div>
          <button
            type="button"
            onClick={() => onNavigate?.("home")}
          >
            بازگشت به صفحه اصلی و شرکت در نظرسنجی‌ها
          </button>
          <button
            type="button"
            className="td-auth-secondary"
            onClick={() => onLogout?.()}
          >
            خروج از حساب کاربری
          </button>
        </section>
      </div>
    );
  }

  const handleStepOne = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMsg("لطفاً شماره موبایل یا ایمیل خود را وارد کنید.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleStepTwo = (e) => {
    e.preventDefault();
    if (!code.trim()) {
      setErrorMsg("لطفاً کد تأیید را وارد کنید.");
      return;
    }
    setErrorMsg("");
    onLogin?.({
      name: displayName.trim() || "هوادار طرفداری",
      identifier: identifier.trim()
    });
  };

  const quickGuestLogin = () => {
    onLogin?.({
      name: displayName.trim() || "کاربر طرفداری",
      identifier: identifier.trim() || "fan@tarafdari.com"
    });
  };

  return (
    <div className="access">
      <section className="td-auth">
        <TarafdariMark />
        <h1>ورود | ثبت‌نام</h1>
        <p>
          {step === 2
            ? `کد تأیید برای ${identifier} آماده است (کد پیش‌فرض: ۱۲۳۴۵)`
            : "برای شرکت در نظرسنجی‌ها، ثبت دیدگاه و فعالیت در طرفداری وارد شوید."}
        </p>

        {step === 1 ? (
          <form onSubmit={handleStepOne}>
            <label>
              نام نمایشی (اختیاری)
              <span className="access-field">
                <input
                  type="text"
                  placeholder="مثلاً: آرش بلوگرانا"
                  maxLength={32}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </span>
            </label>
            <label>
              شماره موبایل یا ایمیل
              <span className="access-field">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="6" y="2" width="12" height="20" rx="3" />
                  <path d="M10 18h4" />
                </svg>
                <input
                  type="text"
                  dir="ltr"
                  placeholder="0912... یا email@example.com"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </span>
            </label>
            {errorMsg && <div className="td-auth-error">{errorMsg}</div>}
            <button type="submit">ادامه و دریافت کد</button>
            <button type="button" className="td-auth-secondary" onClick={quickGuestLogin}>
              ورود سریع با حساب آزمایشی
            </button>
          </form>
        ) : (
          <form onSubmit={handleStepTwo}>
            <label>
              کد تأیید
              <span className="access-field">
                <input
                  type="text"
                  dir="ltr"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </span>
            </label>
            {errorMsg && <div className="td-auth-error">{errorMsg}</div>}
            <button type="submit">تأیید و ورود به سایت</button>
            <button type="button" className="td-auth-secondary" onClick={() => setStep(1)}>
              ویرایش شماره یا ایمیل
            </button>
          </form>
        )}

        <p className="terms">ورود یا ثبت‌نام شما به منزله‌ی پذیرش قوانین و مقررات و حریم خصوصی طرفداری است.</p>
      </section>
      <p>با عضویت می‌توانید در نظرسنجی‌ها رأی دهید، نظر بگذارید و در شبکه‌ی اجتماعی طرفداری فعالیت کنید.</p>
    </div>
  );
}

function PollsArchivePage({ onNavigate }) {
  const [catFilter, setCatFilter] = useState("همه");
  const categories = ["همه", "فوتبال اروپا", "فوتبال ایران", "جام حذفی و ملی"];
  const archived = useMemo(
    () =>
      HOME_POLLS.filter(
        (p) => p.status === "closed" && (catFilter === "همه" || p.category === catFilter)
      ),
    [catFilter]
  );

  const totalVotesSum = useMemo(
    () =>
      archived.reduce(
        (acc, p) => acc + p.options.reduce((sum, opt) => sum + opt.baseVotes, 0),
        0
      ),
    [archived]
  );

  return (
    <div dir="rtl" className="td-preview td-polls-archive">
      <div className="td-columns">
        <section className="td-card td-pad">
          <div className="td-article-crumb">
            <a href={pageHref("home")} onClick={(e) => handleSpaClick(e, onNavigate, "home")}>
              صفحه اصلی
            </a>{" "}
            / آرشیو نظرسنجی‌ها
          </div>

          <div className="td-polls-arch-head">
            <div>
              <h1>آرشیو نظرسنجی‌های طرفداری</h1>
              <p className="td-polls-arch-sub">
                مرور نتایج نهایی و آرای ثبت‌شده در نظرسنجی‌های پیشین جامعه هواداران ({numberFa.format(totalVotesSum)} رأی ثبت‌شده)
              </p>
            </div>
            <a
              className="td-polls-arch-back"
              href={pageHref("home")}
              onClick={(e) => handleSpaClick(e, onNavigate, "home")}
            >
              بازگشت به نظرسنجی‌های فعال ←
            </a>
          </div>

          <div className="chip-line">
            <FilterChips options={categories} value={catFilter} onChange={setCatFilter} />
          </div>

          {archived.length === 0 ? (
            <div className="td-meta">نظرسنجی بسته‌شده‌ای در این دسته‌بندی وجود ندارد.</div>
          ) : (
            <div className="td-polls-arch-list">
              {archived.map((poll) => {
                const total = poll.options.reduce((sum, o) => sum + o.baseVotes, 0) || 1;
                const maxVotes = Math.max(...poll.options.map((o) => o.baseVotes));

                return (
                  <article key={poll.id} className="td-polls-arch-card">
                    <div className="td-polls-arch-meta">
                      <span>
                        {poll.category} · {poll.closedAt}
                      </span>
                      <span className="td-polls-arch-total">{numberFa.format(total)} رأی</span>
                    </div>
                    <h2>{poll.question}</h2>
                    <div className="td-polls-arch-opts">
                      {poll.options.map((opt) => {
                        const pct = Math.round((opt.baseVotes / total) * 100);
                        const isWinner = opt.baseVotes === maxVotes;
                        return (
                          <div
                            key={opt.id}
                            className={`td-polls-arch-opt ${isWinner ? "is-winner" : ""}`}
                          >
                            <span
                              className="td-polls-arch-fill"
                              style={{ transform: `scaleX(${pct / 100})` }}
                              aria-hidden="true"
                            />
                            <span className="td-polls-arch-row">
                              <span>
                                <strong>{opt.label}</strong>
                                {isWinner && <small className="td-polls-arch-win"> · نتیجه اول</small>}
                              </span>
                              <span className="td-polls-arch-pct">
                                {numberFa.format(pct)}٪ ({numberFa.format(opt.baseVotes)})
                              </span>
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="news-side">
          <AdSpace type="banner" />
          <HeadlinePanel index={0} onNavigate={onNavigate} />
        </aside>
      </div>
    </div>
  );
}

export function Browse({ page, onNavigate, currentUser, onRequireAuth, onNotify, onLogin, onLogout }) {
  const [term, setTerm] = useState("");
  const [limit, setLimit] = useState(5);
  const [kind, setKind] = useState("همه");

  if (page === "polls") {
    return <PollsArchivePage onNavigate={onNavigate} />;
  }

  const profile = page === "profile";
  if (profile || page === "music") {
    return <MemberPage profile={profile} onNavigate={onNavigate} />;
  }

  const category = ["team", "player", "video"].includes(page);
  const list = page === "search" ? library : feeds[page] || [];
  const items = list.filter(
    (s) =>
      normalize(s.title).includes(normalize(term)) &&
      (kind === "همه" ||
        ((page === "player" ? kind === "خبر" : true) &&
          (kind === "ویدیو"
            ? feeds.video.some((v) => v.url === s.url)
            : kind === "موسیقی"
              ? s.title.includes("آهنگ")
              : !s.title.includes("آهنگ") && !feeds.video.some((v) => v.url === s.url))))
  );
  const filters =
    page === "search"
      ? ["همه", "مطالب", "ویدیو", "موسیقی"]
      : page === "player"
        ? ["همه", "خبر", "ویدیو", "عکس", "موسیقی کاربری", "ویدیو کاربری", "عکس کاربری", "مقاله کاربری", "سوال کاربری"]
        : [];

  return (
    <div dir="rtl" className={`td-preview ${category ? "topic" : ""}`}>
      {page === "auth" ? (
        <AccessPreview
          currentUser={currentUser}
          onLogin={onLogin}
          onLogout={onLogout}
          onNavigate={onNavigate}
        />
      ) : (
        <div className="td-columns">
          <section className="td-card td-pad">
            {category && (
              <div className="crumb">
                <a href={pageHref("home")} onClick={(e) => handleSpaClick(e, onNavigate, "home")}>
                  صفحه اصلی
                </a>{" "}
                / {sections[page]}
              </div>
            )}
            <h1>{page === "archive" ? "اخبار ورزشی" : sections[page]}</h1>
            {page === "video" && <p>دسته‌بندی</p>}
            {page === "team" && (
              <p>
                دسته‌بندی ·{" "}
                <a href={pageHref("player")} onClick={(e) => handleSpaClick(e, onNavigate, "player")}>
                  لامین یامال
                </a>
              </p>
            )}
            {page === "player" && (
              <p>
                برچسب ·{" "}
                <a href={pageHref("team")} onClick={(e) => handleSpaClick(e, onNavigate, "team")}>
                  بارسلونا
                </a>
              </p>
            )}

            {page === "search" && (
              <SearchField
                value={term}
                onChange={(v) => {
                  setTerm(v);
                  setLimit(5);
                }}
              />
            )}
            {filters.length > 0 && (
              <div className="chip-line">
                <FilterChips
                  options={filters}
                  value={kind}
                  onChange={(v) => {
                    setKind(v);
                    setLimit(5);
                  }}
                />
              </div>
            )}
            {(page === "search" || !items.length) && (
              <div aria-live="polite" className="td-meta">
                {items.length ? `${items.length.toLocaleString("fa-IR")} مطلب` : "مطلبی در این نمونه پیدا نشد"}
              </div>
            )}
            <div className="td-items">
              {items.slice(0, limit).map((s) =>
                page === "users" ? (
                  <UserPost
                    key={s.url}
                    s={s}
                    onNavigate={onNavigate}
                    currentUser={currentUser}
                    onRequireAuth={onRequireAuth}
                    onNotify={onNotify}
                  />
                ) : (
                  <ContentRow key={s.url} s={s} page={page} onNavigate={onNavigate} />
                )
              )}
            </div>
            {limit < items.length && (
              <button type="button" onClick={() => setLimit((n) => n + 5)}>
                نمایش بیشتر
              </button>
            )}
          </section>

          <aside className="td-card td-pad td-list">
            <h2>{page === "video" ? "اخبار ورزشی" : "آخرین ویدیوها"}</h2>
            {page === "users" && (
              <a
                href={pageHref("news", { articleId: extractNodeId(feeds.video[0].url) })}
                onClick={(e) =>
                  handleSpaClick(e, onNavigate, "news", { articleId: extractNodeId(feeds.video[0].url) })
                }
              >
                <img onError={imageFallback} referrerPolicy="no-referrer" src={feeds.video[0].image} alt="" />
                {feeds.video[0].title}
              </a>
            )}
            {(page === "video" ? feeds.archive : page === "users" ? feeds.video.slice(1) : feeds.video)
              .slice(0, 4)
              .map((s) => {
                const articleId = extractNodeId(s.url);
                return (
                  <a
                    key={s.url}
                    href={pageHref("news", { articleId })}
                    onClick={(e) => handleSpaClick(e, onNavigate, "news", { articleId })}
                  >
                    {s.title}
                  </a>
                );
              })}
            <a
              href={pageHref(page === "video" ? "archive" : "video")}
              onClick={(e) => handleSpaClick(e, onNavigate, page === "video" ? "archive" : "video")}
            >
              مشاهده همه
            </a>
          </aside>
        </div>
      )}
    </div>
  );
}

export function Gallery({ dark, toggle, onNavigate, onOpenLiveMatch }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("خبر");
  const [follow, setFollow] = useState(false);
  const [pos, setPos] = useState(0);
  const matches = getFixtures(tehranDay(), tehranDay()).slice(0, 3);
  const activePreviewMatch = matches[pos] || matches[0];
  const compName = activePreviewMatch
    ? competitions.find((c) => c.slug === activePreviewMatch.competition)?.name || ""
    : "";
  const results = (kind === "خبر" ? headlines : kind === "ویدیو" ? feeds.video : feeds.music).filter((s) =>
    normalize(s.title).includes(normalize(query))
  );
  const colors = [
    ["صفحه", "page"],
    ["کارت", "surface"],
    ["متن", "text"],
    ["متن فرعی", "muted"],
    ["مرز", "border"],
    ["تأکید", "accent"]
  ];

  return (
    <div dir="rtl" className="td-preview kit">
      <div className="kit-top">
        <h1 className="section-title">گالری اجزای طرفداری</h1>
        <button type="button" onClick={toggle} aria-pressed={dark}>
          حالت تاریک
        </button>
      </div>

      <div className="kit-grid">
        <section className="td-card td-pad">
          <h2>رنگ‌های رابط</h2>
          <div className="kit-colors">
            {colors.map(([name, key]) => (
              <div key={key}>
                <i style={{ background: `var(--${key})` }} />
                {name}
                <code dir="ltr">--{key}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="td-card td-pad">
          <h2>تایپوگرافی · IRANSansX</h2>
          {[
            [20, 900],
            [18, 800],
            [16, 700],
            [14, 500],
            [12, 400]
          ].map(([size, weight]) => (
            <div className="kit-type" key={size}>
              <span style={{ fontWeight: weight, fontSize: size }}>اخبار فوتبال ایران</span>
              <code dir="ltr">
                {size}px / {weight}
              </code>
            </div>
          ))}
        </section>

        <section className="td-card td-pad">
          <h2>فیلتر، جست‌وجو و کارت محتوا</h2>
          <FilterChips options={["خبر", "ویدیو", "موسیقی"]} value={kind} onChange={setKind} />
          <SearchField value={query} onChange={setQuery} />
          <div aria-live="polite">
            {results.length ? (
              results
                .slice(0, 2)
                .map((s) => (
                  <ContentRow
                    key={s.url}
                    s={s}
                    page={kind === "ویدیو" ? "video" : "news"}
                    onNavigate={onNavigate}
                  />
                ))
            ) : (
              <p>مطلبی پیدا نشد</p>
            )}
          </div>
        </section>

        <section className="td-card td-pad">
          <h2>دکمه، آیکون و کارت بازی</h2>
          <button type="button" aria-pressed={follow} onClick={() => setFollow(!follow)}>
            {follow ? "دنبال می‌کنید" : "دنبال کردن"}
          </button>
          <button type="button" disabled>
            غیرفعال
          </button>
          <div className="kit-top">
            <button
              type="button"
              className="icon-btn"
              aria-label="بازی قبلی"
              onClick={() => setPos((pos + matches.length - 1) % matches.length)}
            >
              <Arrow direction="right" />
            </button>
            <span>{compName || "وضعیت بازی"}</span>
            <button
              type="button"
              className="icon-btn"
              aria-label="بازی بعدی"
              onClick={() => setPos((pos + 1) % matches.length)}
            >
              <Arrow direction="left" />
            </button>
          </div>
          {activePreviewMatch && (
            <MatchCard
              match={activePreviewMatch}
              commentCount={(activePreviewMatch.seedComments || []).length}
              userVote={null}
              onOpenMatch={(id) => onOpenLiveMatch(id)}
            />
          )}
          <div className="kit-links">
            <a href={pageHref("auth")} onClick={(e) => handleSpaClick(e, onNavigate, "auth")}>
              فرم ورود
            </a>
            <a href={pageHref("live", "empty")} onClick={(e) => handleSpaClick(e, onNavigate, "live", { demo: "empty" })}>
              وضعیت خالی
            </a>
            <a href={pageHref("live", "error")} onClick={(e) => handleSpaClick(e, onNavigate, "live", { demo: "error" })}>
              خطا
            </a>
            <a href={pageHref("live", "loading")} onClick={(e) => handleSpaClick(e, onNavigate, "live", { demo: "loading" })}>
              بارگذاری
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

export function PreviewNav({ page, onNavigate }) {
  return (
    <nav className="td-nav" aria-label="صفحات نمونه">
      {SECTION_ORDER.filter(([id]) => id !== "search").map(([id, label]) => (
        <a
          key={id}
          href={pageHref(id)}
          aria-current={page === id ? "page" : undefined}
          onClick={(e) => handleSpaClick(e, onNavigate, id)}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
