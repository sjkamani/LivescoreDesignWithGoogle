import React, { useEffect, useRef, useState } from "react";

const TOP_MENUS = [
  {
    id: "competitions",
    label: "رقابت ها",
    items: [
      "لیگ برتر انگلیس",
      "لالیگا اسپانیا",
      "سری آ ایتالیا",
      "بوندس لیگا آلمان",
      "لیگ 1 فرانسه",
      "لیگ قهرمانان اروپا",
      "لیگ اروپا",
      "لیگ برتر ایران",
      "لیگ نخبگان آسیا",
      "لیگ قهرمانان آسیا"
    ]
  },
  {
    id: "teams",
    label: "تیم ها",
    items: [
      "بارسلونا",
      "رئال مادرید",
      "اتلتیکو مادرید",
      "منچسترسیتی",
      "منچستر یونایتد",
      "آرسنال",
      "پاری سن ژرمن",
      "یوونتوس",
      "لیورپول",
      "بایرن مونیخ",
      "میلان",
      "اینتر میلان",
      "استقلال",
      "پرسپولیس",
      "تراکتور",
      "سپاهان"
    ]
  },
  {
    id: "players",
    label: "بازیکنان",
    items: [
      "کریستیانو رونالدو",
      "لیونل مسی",
      "لامین یامال",
      "کیلیان امباپه",
      "ارلینگ هالند",
      "وینیسیوس جونیور",
      "عثمان دمبله"
    ]
  },
  {
    id: "transfers",
    label: "نقل و انتقالات",
    items: ["نقل و انتقالات داخلی", "نقل و انتقالات خارجی"]
  }
];

function ChevronDownIcon({ className = "tf-icon-16" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M2.98 7.999a1 1 0 0 1 1.717-.696l7.293 7.293 7.293-7.293a1 1 0 1 1 1.414 1.414l-8 8a1 1 0 0 1-1.414 0l-8-8a1 1 0 0 1-.303-.718" />
    </svg>
  );
}

function HomeGridIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
      <rect width="7.3" height="7.3" x="12.85" y="14.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
      <rect width="7.3" height="7.3" x="2.85" y="14.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
      <rect width="7.3" height="7.3" x="2.85" y="4.85" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" />
      <rect width="7.3" height="7.3" x="17.364" y="2.202" fill="none" stroke="currentColor" strokeWidth="1.7" rx="1.15" transform="rotate(45 17.364 2.202)" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 11.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6M2.5 20c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6M15 6.2c1.5.4 2.6 1.7 2.6 3.3 0 1.5-1 2.7-2.3 3.2M18 14.3c2 .7 3.5 2.6 3.5 4.9" />
    </svg>
  );
}

function FootballIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
      <path fill="currentColor" d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2M8.624 4.197l2.876 2.06V8.26l-3.06 2.192-2.033-.678-1.025-3.11a8.5 8.5 0 0 1 3.242-2.468m6.752 0a8.5 8.5 0 0 1 3.242 2.468l-1.025 3.11-2.033.678-3.06-2.192V6.257zm2.57 6.514 2.528 1.81a8.45 8.45 0 0 1-1.263 3.97l-3.305-.02-1.179-1.504 1.18-3.575zm-11.892 0 2.04.682 1.195 3.62-1.14 1.458-3.36.02a8.45 8.45 0 0 1-1.263-3.968zm4.061 4.87h3.823l1.124 1.435-1.13 3.257A8.5 8.5 0 0 1 12 20.5c-.686 0-1.349-.09-1.987-.242l-1.094-3.15z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-theme-moon" aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d="M12.21 2.405a.83.83 0 0 1-.008.871 7.008 7.008 0 0 0 8.524 10.227.834.834 0 0 1 1.115.983c-1.11 4.32-5.03 7.514-9.697 7.514-5.53 0-10.011-4.482-10.011-10.011 0-5.292 4.104-9.623 9.304-9.987a.83.83 0 0 1 .773.403m-2.177 1.51a8.343 8.343 0 1 0 9.672 11.605 8.676 8.676 0 0 1-9.672-11.605" clipRule="evenodd" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14" className="tf-theme-sun" aria-hidden="true">
      <path fill="currentColor" d="M6.993 1.16a.44.44 0 0 0-.43.444v.875a.438.438 0 1 0 .875 0v-.875a.437.437 0 0 0-.445-.444M3.18 2.743a.438.438 0 0 0-.305.751l.619.619a.438.438 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m7.627 0a.44.44 0 0 0-.301.132l-.619.619a.438.438 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751M7 3.792A3.215 3.215 0 0 0 3.792 7 3.215 3.215 0 0 0 7 10.208 3.215 3.215 0 0 0 10.21 7 3.215 3.215 0 0 0 7 3.792m0 .875A2.327 2.327 0 0 1 9.334 7 2.327 2.327 0 0 1 7 9.333 2.327 2.327 0 0 1 4.667 7 2.327 2.327 0 0 1 7 4.667M1.604 6.563a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zm9.917 0a.438.438 0 1 0 0 .875h.875a.438.438 0 1 0 0-.875zM3.795 9.755a.44.44 0 0 0-.301.132l-.619.619a.437.437 0 1 0 .62.619l.618-.619a.437.437 0 0 0-.318-.751m6.397 0a.438.438 0 0 0-.305.751l.619.619a.439.439 0 0 0 .62-.62l-.62-.618a.44.44 0 0 0-.314-.132m-3.199 1.322a.44.44 0 0 0-.43.444v.875a.437.437 0 1 0 .875 0v-.875a.44.44 0 0 0-.445-.444" />
    </svg>
  );
}

function UserIcon({ primary = false }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className={primary ? "tf-icon-24 tf-primary-color" : "tf-icon-24"} aria-hidden="true">
      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M12 11.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6M4.5 20c0-3.59 3.186-6.5 7.1-6.5h.8c3.914 0 7.1 2.91 7.1 6.5" />
    </svg>
  );
}

function HamburgerIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
      <path fill="currentColor" d="M3 4.5a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2zM3 11a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2zm0 6.5a1 1 0 1 0 0 2h18a1 1 0 1 0 0-2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24" aria-hidden="true">
      <path fill="currentColor" d="M19.491 3.485a1 1 0 0 0-.698.308L12 10.586 5.207 3.793a1 1 0 1 0-1.414 1.414L10.586 12l-6.793 6.793a1 1 0 1 0 1.414 1.414L12 13.414l6.793 6.793a1 1 0 1 0 1.414-1.414L13.414 12l6.793-6.793a1 1 0 0 0-.716-1.722" />
    </svg>
  );
}

export function DesktopLogo() {
  return (
    <span className="tf-desktop-logo">
      <span className="tf-logo-layer tf-logo-tagline tf-light-only">
        <img src="/brand/tagline-light.svg" alt="" className="tf-logo-img" />
      </span>
      <span className="tf-logo-layer tf-logo-wordmark tf-light-only">
        <img src="/brand/wordmark-light.svg" alt="" className="tf-logo-img" />
      </span>
      <span className="tf-logo-layer tf-logo-tagline tf-dark-only">
        <img src="/brand/tagline-dark.svg" alt="" className="tf-logo-img" />
      </span>
      <span className="tf-logo-layer tf-logo-wordmark tf-dark-only">
        <img src="/brand/wordmark-dark.svg" alt="" className="tf-logo-img" />
      </span>
    </span>
  );
}

function MobileLogo() {
  return (
    <span className="tf-mobile-logo">
      <img src="/brand/wordmark-light.svg" alt="" className="tf-mobile-logo-light tf-light-only" />
      <span className="tf-mobile-logo-dark tf-dark-only">
        <span className="tf-mobile-mark-dark">
          <img src="/brand/mobile-mark-dark.svg" alt="" className="tf-logo-img" />
        </span>
        <span className="tf-mobile-wordmark-dark">
          <img src="/brand/mobile-wordmark-dark.svg" alt="" className="tf-logo-img" />
        </span>
      </span>
    </span>
  );
}

function resolveMenuTarget(menuId, item) {
  if (menuId === "teams") return "team";
  if (menuId === "players") return "player";
  if (menuId === "competitions") return "archive";
  if (menuId === "transfers") return "archive";
  if (item === "لامین یامال") return "player";
  if (item === "بارسلونا") return "team";
  return "archive";
}

function pageUrl(pageId) {
  return !pageId || pageId === "live" ? "/" : `?page=${pageId}`;
}

export default function SiteHeader({
  dark,
  onToggleDark,
  onResetLive,
  currentPage = "live",
  onNavigate,
  currentUser = null,
  onOpenAuth
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const topNavRef = useRef(null);
  const userInitial = currentUser?.name?.trim()?.slice(0, 1) || "";

  useEffect(() => {
    const onPointerDown = (e) => {
      if (topNavRef.current && !topNavRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const goTo = (e, targetPage) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    setOpenMenu(null);
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(targetPage);
    } else if (targetPage === "live" && onResetLive) {
      onResetLive();
    }
  };

  return (
    <header className="tf-header">
      {/* Desktop top utility bar */}
      <nav className="tf-top-strip" aria-label="منوی اصلی">
        <div className="tf-container tf-top-strip-inner" ref={topNavRef}>
          <div className={`tf-top-backdrop ${openMenu ? "is-open" : ""}`} aria-hidden="true" onClick={() => setOpenMenu(null)} />
          <ul className="tf-top-menu">
            <li>
              <button type="button" className="tf-top-link" onClick={(e) => goTo(e, "archive")}>
                آرشیو اخبار
              </button>
            </li>

            {TOP_MENUS.map((menu) => {
              const isOpen = openMenu === menu.id;
              return (
                <li key={menu.id} className="tf-top-item-dropdown">
                  <button
                    type="button"
                    className="tf-top-link tf-top-link-dropdown"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={`submenu-${menu.id}`}
                    aria-label={`باز کردن منوی ${menu.label}`}
                    onClick={() => setOpenMenu(isOpen ? null : menu.id)}
                  >
                    <span>{menu.label}</span>
                    <ChevronDownIcon className={`tf-icon-16 tf-chevron ${isOpen ? "is-open" : ""}`} />
                  </button>

                  <div className={`tf-dropdown-wrap ${isOpen ? "is-open" : ""}`} aria-hidden={!isOpen}>
                    <div className="tf-dropdown-panel">
                      <div className="tf-dropdown-arrow" aria-hidden="true" />
                      <ul id={`submenu-${menu.id}`} className="tf-dropdown-list" dir="rtl">
                        {menu.items.map((item) => {
                          const target = resolveMenuTarget(menu.id, item);
                          return (
                            <li key={item}>
                              <a href={pageUrl(target)} className="tf-dropdown-item" onClick={(e) => goTo(e, target)}>
                                {item}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}

            <li>
              <a href={pageUrl("video")} className="tf-top-link" onClick={(e) => goTo(e, "video")}>
                ویدیو
              </a>
            </li>
            <li>
              <a href={pageUrl("home")} className="tf-top-link" onClick={(e) => goTo(e, "home")}>
                درباره طرفداری
              </a>
            </li>
          </ul>
          <div className="tf-top-spacer" />
        </div>
      </nav>

      {/* Desktop main navigation bar */}
      <div className="tf-main-bar">
        <nav className="tf-container tf-main-bar-inner" aria-label="ناوبری اصلی">
          <div className="tf-main-side tf-main-side-start">
            <a href={pageUrl("home")} className="tf-logo-link" aria-label="طرفداری" onClick={(e) => goTo(e, "home")}>
              <DesktopLogo />
            </a>
          </div>

          <div className="tf-main-center">
            <a
              href={pageUrl("home")}
              aria-current={currentPage === "home" ? "page" : undefined}
              className={`tf-nav-item ${currentPage === "home" ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "home")}
            >
              <HomeGridIcon />
              <span>خانه</span>
            </a>
            <a
              href={pageUrl("users")}
              aria-current={currentPage === "users" ? "page" : undefined}
              className={`tf-nav-item ${currentPage === "users" ? "is-active" : ""}`}
              onClick={(e) => goTo(e, "users")}
            >
              <UsersIcon />
              <span>کاربران</span>
            </a>
            <a
              href={pageUrl("live")}
              aria-current={currentPage === "live" ? "page" : undefined}
              className={`tf-nav-item ${currentPage === "live" ? "is-active" : ""}`}
              onClick={(e) => {
                goTo(e, "live");
                if (currentPage === "live" && onResetLive) onResetLive();
              }}
            >
              <FootballIcon />
              <span>نتایج زنده</span>
            </a>
          </div>

          <div className="tf-main-side tf-main-side-end">
            <button
              type="button"
              className="tf-circle-btn"
              onClick={onToggleDark}
              aria-label={dark ? "تغییر به حالت روشن" : "تغییر به حالت تاریک"}
            >
              <span className="tf-theme-icon-wrap">
                <MoonIcon />
                <SunIcon />
              </span>
            </button>
            <span className="tf-header-divider" aria-hidden="true" />
            <button
              type="button"
              className={`tf-circle-btn ${currentUser ? "is-logged-in" : ""}`}
              onClick={(e) => {
                if (!currentUser && onOpenAuth) {
                  onOpenAuth();
                } else {
                  goTo(e, "auth");
                }
              }}
              aria-label={currentUser ? `حساب کاربری ${currentUser.name}` : "ورود و ثبت نام"}
              title={currentUser ? currentUser.name : "ورود و ثبت نام"}
            >
              {currentUser ? (
                <span className="tf-user-avatar-char">{userInitial}</span>
              ) : (
                <UserIcon primary />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile fixed top bar */}
      <nav className="tf-mobile-bar" aria-label="ناوبری موبایل">
        <div className="tf-mobile-bar-start">
          <button
            type="button"
            className="tf-mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-main-menu"
            aria-label="منوی اصلی"
            onClick={() => setMobileOpen(true)}
          >
            <HamburgerIcon />
          </button>
          <a href={pageUrl("home")} className="tf-mobile-logo-link" aria-label="طرفداری" onClick={(e) => goTo(e, "home")}>
            <MobileLogo />
          </a>
        </div>

        <div className="tf-mobile-bar-end">
          <button
            type="button"
            className={`tf-circle-btn ${currentUser ? "is-logged-in" : ""}`}
            onClick={(e) => {
              if (!currentUser && onOpenAuth) {
                onOpenAuth();
              } else {
                goTo(e, "auth");
              }
            }}
            aria-label={currentUser ? `حساب کاربری ${currentUser.name}` : "ورود و ثبت نام"}
          >
            {currentUser ? (
              <span className="tf-user-avatar-char">{userInitial}</span>
            ) : (
              <UserIcon />
            )}
          </button>
        </div>

        {/* Slide-in full-screen mobile drawer */}
        <div id="mobile-main-menu" className={`tf-mobile-drawer ${mobileOpen ? "is-open" : ""}`} aria-hidden={!mobileOpen}>
          <div className="tf-mobile-drawer-head">
            <div className="tf-mobile-bar-start">
              <button
                type="button"
                className="tf-mobile-menu-btn"
                aria-label="بستن"
                onClick={() => setMobileOpen(false)}
              >
                <CloseIcon />
              </button>
              <a href={pageUrl("home")} className="tf-mobile-logo-link" aria-label="طرفداری" onClick={(e) => goTo(e, "home")}>
                <MobileLogo />
              </a>
            </div>
            <button
              type="button"
              className="tf-circle-btn"
              onClick={onToggleDark}
              aria-label={dark ? "تغییر به حالت روشن" : "تغییر به حالت تاریک"}
            >
              <span className="tf-theme-icon-wrap">
                <MoonIcon />
                <SunIcon />
              </span>
            </button>
          </div>

          <div className="tf-mobile-drawer-body">
            <a href={pageUrl("home")} className="tf-mobile-link" onClick={(e) => goTo(e, "home")}>صفحه اصلی</a>
            <button type="button" className="tf-mobile-link tf-mobile-btn-link" onClick={(e) => goTo(e, "archive")}>آرشیو اخبار</button>

            {TOP_MENUS.map((menu) => {
              const expanded = mobileAccordion === menu.id;
              return (
                <div key={menu.id}>
                  <button
                    type="button"
                    className="tf-mobile-accordion-btn"
                    aria-expanded={expanded}
                    aria-controls={`mobile-submenu-${menu.id}`}
                    onClick={() => setMobileAccordion(expanded ? null : menu.id)}
                  >
                    <span>{menu.label}</span>
                    <ChevronDownIcon className={`tf-icon-16 tf-chevron ${expanded ? "is-open" : ""}`} />
                  </button>
                  <div className={`tf-mobile-accordion-panel ${expanded ? "is-open" : ""}`} aria-hidden={!expanded}>
                    <div className="tf-mobile-accordion-inner">
                      <ul id={`mobile-submenu-${menu.id}`} className="tf-mobile-submenu">
                        {menu.items.map((item) => {
                          const target = resolveMenuTarget(menu.id, item);
                          return (
                            <li key={item}>
                              <a href={pageUrl(target)} className="tf-mobile-link" onClick={(e) => goTo(e, target)}>
                                {item}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}

            <a href={pageUrl("video")} className="tf-mobile-link" onClick={(e) => goTo(e, "video")}>ویدیو</a>
            <a href={pageUrl("home")} className="tf-mobile-link" onClick={(e) => goTo(e, "home")}>درباره طرفداری</a>
          </div>
        </div>
      </nav>
    </header>
  );
}
