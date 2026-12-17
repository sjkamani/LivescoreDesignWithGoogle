import React, { useEffect, useMemo, useRef, useState } from "react";
import { formatDay, formatShortDay, numberFa, shiftDay } from "../data.js";
import { ArrowIcon, CalendarIcon } from "./LiveShared.jsx";

const persianParts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "numeric",
  day: "numeric"
});
const persianLabel = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
  timeZone: "Asia/Tehran",
  month: "long",
  year: "numeric"
});

function parts(day) {
  const p = persianParts.formatToParts(new Date(day + "T12:00:00Z"));
  const get = (type) => Number(p.find((x) => x.type === type).value);
  return { year: get("year"), month: get("month"), day: get("day") };
}
function monthStart(day) {
  return shiftDay(day, 1 - parts(day).day);
}
function monthStep(day, delta) {
  const start = monthStart(day);
  return monthStart(shiftDay(start, delta > 0 ? 32 : -1));
}

function CalendarPopup({ selected, today, onSelect, onClose }) {
  const [month, setMonth] = useState(() => monthStart(selected));
  const root = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (!root.current?.contains(e.target)) onClose();
    };
    const escape = (e) => {
      if (e.key === "Escape") onClose(true);
    };
    const initial = root.current?.querySelector(".cal-day.chosen, .cal-day.is-today") || root.current?.querySelector("button");
    initial?.focus({ preventScroll: true });
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [onClose]);

  const days = [];
  for (let i = 0; i < 32; i++) {
    const day = shiftDay(month, i);
    if (i && parts(day).day === 1) break;
    days.push(day);
  }
  const offset = (new Date(month + "T12:00:00Z").getUTCDay() + 1) % 7;

  return (
    <div ref={root} className="calendar" role="dialog" aria-label="انتخاب تاریخ شمسی">
      <div className="calendar-head">
        <button type="button" className="icon-btn" onClick={() => setMonth(monthStep(month, -1))} aria-label="ماه قبل">
          <ArrowIcon direction="right" />
        </button>
        <strong>{persianLabel.format(new Date(month + "T12:00:00Z"))}</strong>
        <button type="button" className="icon-btn" onClick={() => setMonth(monthStep(month, 1))} aria-label="ماه بعد">
          <ArrowIcon direction="left" />
        </button>
      </div>

      <div className="calendar-grid">
        {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((n, i) => (
          <span className="weekday" key={i}>
            {n}
          </span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={"blank" + i} />
        ))}
        {days.map((day) => {
          const isChosen = day === selected;
          const isToday = day === today;
          return (
            <button
              type="button"
              key={day}
              className={`cal-day ${isChosen ? "chosen" : ""} ${isToday ? "is-today" : ""}`}
              aria-current={isToday ? "date" : undefined}
              onClick={() => onSelect(day)}
            >
              <span>{numberFa.format(parts(day).day)}</span>
              {isToday && <span className="cal-today-mark" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <div className="calendar-footer">
        <span className="cal-today-hint">امروز با حاشیه نارنجی مشخص شده است</span>
        <button
          type="button"
          className="cal-today-btn"
          onClick={() => {
            setMonth(monthStart(today));
            onSelect(today);
          }}
        >
          برو به امروز
        </button>
      </div>
    </div>
  );
}

export default function DateStrip({ day, today, onSelectDay }) {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const strip = useRef(null);
  const calendarTrigger = useRef(null);
  const closeCalendar = React.useCallback((restoreFocus = false) => {
    setCalendarOpen(false);
    if (restoreFocus) calendarTrigger.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    const row = strip.current;
    const selected = row?.querySelector('[aria-selected="true"]');
    if (!selected || row.scrollWidth <= row.clientWidth) return;
    const a = row.getBoundingClientRect();
    const b = selected.getBoundingClientRect();
    row.scrollBy?.({ left: b.left + b.width / 2 - a.left - a.width / 2, behavior: "auto" });
  }, [day]);

  // Always center the selected day in the middle of the 7-day strip
  const stripDays = useMemo(() => {
    return [-3, -2, -1, 0, 1, 2, 3].map((offset) => shiftDay(day, offset));
  }, [day]);

  return (
    <div className="date-strip-shell">
      <div className="date-strip-top">
        <div className="date-strip-current">
          <span className="date-strip-full">{formatDay(day, today)}</span>
          {day !== today && (
            <button type="button" className="today-jump-btn" onClick={() => onSelectDay(today)}>
              بازگشت به امروز
            </button>
          )}
        </div>
        <div className="date-wrap">
          <button
            ref={calendarTrigger}
            type="button"
            className={`calendar-trigger ${calendarOpen ? "is-open" : ""}`}
            onClick={() => setCalendarOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={calendarOpen}
            aria-label="باز کردن تقویم شمسی"
          >
            <CalendarIcon />
            <span>تقویم</span>
          </button>
          {calendarOpen && (
            <CalendarPopup
              selected={day}
              today={today}
              onSelect={(d) => {
                closeCalendar(true);
                onSelectDay(d);
              }}
              onClose={closeCalendar}
            />
          )}
        </div>
      </div>

      <div className="date-strip-row">
        <button
          type="button"
          className="date-step-btn"
          onClick={() => onSelectDay(shiftDay(day, -1))}
          aria-label="روز قبل"
        >
          <ArrowIcon direction="right" />
        </button>

        <div ref={strip} className="date-days-scroll no-scrollbar" role="tablist" aria-label="انتخاب سریع روز هفته">
          {stripDays.map((d) => {
            const info = formatShortDay(d, today);
            const active = d === day;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                className={`date-day-btn ${active ? "is-active" : ""} ${info.isToday ? "is-today" : ""}`}
                onClick={() => onSelectDay(d)}
              >
                <span className="date-day-name">{info.weekday}</span>
                <span className="date-day-num">{info.dayNum}</span>
                {info.isToday && !active && <span className="date-today-bar" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="date-step-btn"
          onClick={() => onSelectDay(shiftDay(day, 1))}
          aria-label="روز بعد"
        >
          <ArrowIcon direction="left" />
        </button>
      </div>
    </div>
  );
}
