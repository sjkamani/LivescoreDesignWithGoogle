import React, { useEffect } from "react";
import { competitions, formatSignedFa, getStandings, numberFa } from "../data.js";
import { TeamCrest } from "./LiveShared.jsx";

export function StandingsTable({ competitionSlug, highlightTeams = [] }) {
  const rows = getStandings(competitionSlug);
  const comp = competitions.find((c) => c.slug === competitionSlug);

  if (!rows.length) {
    return (
      <div className="panel">
        <h2>جدول رده‌بندی در دسترس نیست</h2>
        <p>اطلاعات جدول این رقابت هنوز ثبت نشده است.</p>
      </div>
    );
  }

  return (
    <div className="standings-card">
      {comp && (
        <div className="standings-subhead">
          <span>{comp.name}</span>
          <span aria-hidden="true">•</span>
          <span>{comp.season}</span>
        </div>
      )}

      <div className="standings-scroll">
        <table className="standings-table">
          <thead>
            <tr>
              <th scope="col" className="col-rank">#</th>
              <th scope="col" className="col-team">تیم</th>
              <th scope="col" className="col-num">بازی</th>
              <th scope="col" className="col-num">برد</th>
              <th scope="col" className="col-num">تفاضل</th>
              <th scope="col" className="col-pts">امتیاز</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isHighlighted = highlightTeams.includes(row.teamKey);
              return (
                <tr key={row.teamKey} className={isHighlighted ? "is-highlighted" : ""}>
                  <td className="col-rank">
                    <span className={`rank-num zone-${row.zone}`}>{numberFa.format(row.rank)}</span>
                  </td>
                  <td className="col-team">
                    <div className="table-team-cell">
                      <TeamCrest team={row.team} size="sm" />
                      <span className="table-team-name">{row.team.name}</span>
                    </div>
                  </td>
                  <td className="col-num">{numberFa.format(row.played)}</td>
                  <td className="col-num">{numberFa.format(row.won)}</td>
                  <td className="col-num" dir="ltr">{formatSignedFa(row.goalDiff)}</td>
                  <td className="col-pts">{numberFa.format(row.points)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="standings-legend">
        <span className="legend-item">
          <span className="legend-bar zone-top" aria-hidden="true" />
          <span>سهمیه و بالای جدول</span>
        </span>
        <span className="legend-item">
          <span className="legend-bar zone-relegation" aria-hidden="true" />
          <span>منطقه خطر</span>
        </span>
      </div>
    </div>
  );
}

export default function StandingsModal({ competitionSlug, onChangeCompetition, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!competitionSlug) return null;

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="جدول رده‌بندی لیگ" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" aria-hidden="true" />
        <div className="sheet-head">
          <h2 className="sheet-title">جدول رده‌بندی</h2>
          <button type="button" className="sheet-close-btn" onClick={onClose} aria-label="بستن جدول">
            بستن
          </button>
        </div>

        <div className="sheet-tabs" role="tablist" aria-label="انتخاب لیگ">
          {competitions
            .filter((comp) => !comp.isKnockout)
            .map((comp) => (
              <button
                key={comp.slug}
                type="button"
                role="tab"
                aria-selected={comp.slug === competitionSlug}
                className={`sheet-tab ${comp.slug === competitionSlug ? "is-active" : ""}`}
                onClick={() => onChangeCompetition(comp.slug)}
              >
                {comp.name}
              </button>
            ))}
        </div>

        <div className="sheet-body">
          <StandingsTable competitionSlug={competitionSlug} />
        </div>
      </div>
    </div>
  );
}
