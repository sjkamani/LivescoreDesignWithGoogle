import React from "react";

export default function MobileBottomNav({ onResetLive, currentPage = "live", onNavigate }) {
  const goTo = (e, targetPage) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(targetPage);
    } else if (targetPage === "live" && onResetLive) {
      onResetLive();
    }
  };

  const isActive = (target) => {
    if (target === "profile") return currentPage === "profile" || currentPage === "music";
    return currentPage === target;
  };

  return (
    <>
      <div className="tf-bottom-nav-spacer" aria-hidden="true" />
      <nav aria-label="منوی پایین" className="tf-bottom-nav">
        <ul className="tf-bottom-nav-list">
          <li>
            <a
              href="?page=home"
              aria-current={isActive("home") ? "page" : undefined}
              className={`tf-bottom-nav-item ${isActive("home") ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "home")}
            >
              <span className="tf-bottom-nav-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
                  <rect width="7.3" height="7.3" x="12.85" y="14.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
                  <rect width="7.3" height="7.3" x="2.85" y="14.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
                  <rect width="7.3" height="7.3" x="2.85" y="4.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
                  <rect width="7.3" height="7.3" x="17.364" y="2.202" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" transform="rotate(45 17.364 2.202)" />
                </svg>
              </span>
              <span className="tf-bottom-nav-label">صفحه اصلی</span>
            </a>
          </li>
          <li>
            <a
              href="/"
              aria-current={isActive("live") ? "page" : undefined}
              className={`tf-bottom-nav-item ${isActive("live") ? "is-active" : ""}`}
              onClick={(e) => {
                goTo(e, "live");
                if (currentPage === "live" && onResetLive) onResetLive();
              }}
            >
              <span className="tf-bottom-nav-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
                  <path fill="currentColor" d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2M8.624 4.197l2.876 2.06V8.26l-3.06 2.192-2.033-.678-1.025-3.11a8.5 8.5 0 0 1 3.242-2.468m6.752 0a8.5 8.5 0 0 1 3.242 2.468l-1.025 3.11-2.033.678-3.06-2.192V6.257zm2.57 6.514 2.528 1.81a8.45 8.45 0 0 1-1.263 3.97l-3.305-.02-1.179-1.504 1.18-3.575zm-11.892 0 2.04.682 1.195 3.62-1.14 1.458-3.36.02a8.45 8.45 0 0 1-1.263-3.968zm4.061 4.87h3.823l1.124 1.435-1.13 3.257A8.5 8.5 0 0 1 12 20.5c-.686 0-1.349-.09-1.987-.242l-1.094-3.15z" />
                </svg>
              </span>
              <span className="tf-bottom-nav-label">نتایج زنده</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              className={`tf-bottom-nav-item ${isActive("auth") ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "auth")}
            >
              <span className="tf-bottom-nav-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M15 3H9a6 6 0 0 0-6 6v6a6 6 0 0 0 6 6h6a6 6 0 0 0 6-6V9a6 6 0 0 0-6-6M12 7.8v8.4M7.8 12h8.4" />
                </svg>
              </span>
              <span className="tf-bottom-nav-label">ارسال مطلب</span>
            </button>
          </li>
          <li>
            <a
              href="?page=users"
              aria-current={isActive("users") ? "page" : undefined}
              className={`tf-bottom-nav-item ${isActive("users") ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "users")}
            >
              <span className="tf-bottom-nav-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
                  <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 11.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6M2.5 20c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6M15 6.2c1.5.4 2.6 1.7 2.6 3.3 0 1.5-1 2.7-2.3 3.2M18 14.3c2 .7 3.5 2.6 3.5 4.9" />
                </svg>
              </span>
              <span className="tf-bottom-nav-label">کاربران</span>
            </a>
          </li>
          <li>
            <button
              type="button"
              className={`tf-bottom-nav-item ${isActive("profile") ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "profile")}
            >
              <span className="tf-bottom-nav-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
                  <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M12 3.8c-3 0-5.1 2.3-5.1 5.6v3.1c0 .7-.2 1.3-.6 1.9l-1.2 1.8c-.4.6-.1 1.5.7 1.5h12.4c.8 0 1.1-.9.7-1.5l-1.2-1.8c-.4-.6-.6-1.2-.6-1.9V9.4c0-3.3-2.1-5.6-5.1-5.6M9.6 19.2a2.4 2.4 0 0 0 4.8 0" />
                </svg>
              </span>
              <span className="tf-bottom-nav-label">اعلان ها</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
