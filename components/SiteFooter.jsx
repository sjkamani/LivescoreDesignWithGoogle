import React from "react";

const FOOTER_COLUMNS = [
  {
    title: "همراه با طرفداری",
    links: ["تبلیغات در طرفداری", "درباره ما", "ارتباط با ما", "مرام‌نامه", "DMCA"]
  },
  {
    title: "سرویس‌ها",
    links: ["آرشیو اخبار", "ویدیو", "نقل و انتقالات خارجی", "نقل و انتقالات داخلی", "سایر ورزش ها"]
  },
  {
    title: "تیم‌های داخلی",
    links: [
      "استقلال",
      "پرسپولیس",
      "تراکتورسازی تبریز",
      "سپاهان اصفهان",
      "فولاد خوزستان",
      "ذوب آهن اصفهان",
      "ملوان بندرانزلی",
      "نساجی مازندران",
      "صنعت نفت آبادان",
      "آلومینیوم اراک"
    ]
  },
  {
    title: "تیم‌های خارجی",
    links: [
      "رئال مادرید",
      "بارسلونا",
      "یوونتوس",
      "منچستریونایتد",
      "چلسی",
      "منچسترسیتی",
      "میلان",
      "اینتر",
      "لیورپول",
      "آرسنال",
      "بایرن مونیخ",
      "دورتموند"
    ]
  },
  {
    title: "رقابت‌ها",
    links: [
      "لیگ برتر انگلیس",
      "لالیگا اسپانیا",
      "سری آ ایتالیا",
      "بوندس لیگا آلمان",
      "لیگ یک فرانسه",
      "لیگ قهرمانان اروپا",
      "لیگ اروپا",
      "لیگ برتر ایران",
      "لیگ نخبگان آسیا",
      "لیگ قهرمانان آسیا"
    ]
  },
  {
    title: "سایر",
    links: ["جام جهانی", "المپیک", "جام ملت‌های آسیا", "رنکینگ فیفا"]
  }
];

function SocialIcons() {
  const prevent = (e) => e.preventDefault();
  return (
    <div className="tf-footer-social" dir="ltr">
      <div className="tf-footer-line" />
      <a href="#instagram" aria-label="instagram" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M16 3H8a5 5 0 0 0-5 5v8a5 5 0 0 0 5 5h8a5 5 0 0 0 5-5V8a5 5 0 0 0-5-5" />
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M12 16.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4" />
          <path fill="currentColor" stroke="currentColor" d="M17 6.6a.4.4 0 1 1-.001.8.4.4 0 0 1 .002-.8Z" />
        </svg>
      </a>
      <a href="#telegram" aria-label="telegram" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M11 16.5 8.5 15 21 3.974l-4.479 16.552zl-5 2.663L7 15l-4.5-2.653L21 3.974" />
        </svg>
      </a>
      <a href="#youtube" aria-label="youtube" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M17.79 5H6.21C3.886 5 2 7.09 2 9.667v4.666C2 16.911 3.885 19 6.21 19h11.58c2.325 0 4.21-2.09 4.21-4.667V9.667C22 7.089 20.115 5 17.79 5" />
          <path fill="currentColor" d="M10 9.859c0-.7.8-1.1 1.4-.7l3.6 2.2c.5.3.5 1.1 0 1.4l-3.6 2.2c-.6.4-1.4 0-1.4-.7z" />
        </svg>
      </a>
      <a href="#linkedin" aria-label="linkedin" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4" />
          <path fill="currentColor" d="m12.428 9.898.07.896q.392-.519.924-.77.531-.267 1.218-.266.784 0 1.288.308.517.294.784.91.266.601.266 1.498v4.816h-1.89v-4.76q0-.672-.294-.966-.28-.308-.924-.308-.448 0-.798.21-.337.196-.532.588v5.236h-1.89V9.898zM9.016 17.29H7.112V9.898h1.904zM7 7.966q0-.42.28-.686.294-.28.784-.28.476 0 .77.28a.88.88 0 0 1 .294.686q0 .42-.294.7-.294.266-.77.266-.49 0-.784-.266-.28-.265-.28-.7" />
        </svg>
      </a>
      <a href="#twitter" aria-label="twitter" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.274" d="M4.063 3.28h3.64L19 19.711h-3.734l-5.602-8.215zM18.953 2.906 4.016 20.271" />
        </svg>
      </a>
      <a href="#aparat" aria-label="aparat" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path fill="currentColor" d="M2.838 12.8a9.53 9.53 0 0 0 4.031 6.946l-2.135-.573a3.48 3.48 0 0 1-2.461-4.262zm16.707 6.739a3.48 3.48 0 0 1-4.263 2.46l-2.166-.58a9.53 9.53 0 0 0 7.019-4.08zm.366-14.812a3.48 3.48 0 0 1 2.46 4.263l-.59 2.203a9.53 9.53 0 0 0-4.047-7.049zm-8.402-2.25a9.53 9.53 0 0 0-6.976 3.999l.566-2.114A3.48 3.48 0 0 1 9.362 1.9z" />
          <circle cx="12.317" cy="11.942" r="0.85" fill="currentColor" stroke="currentColor" strokeWidth="0.446" transform="rotate(15 12.317 11.942)" />
          <circle cx="9.662" cy="7.343" r="1.832" fill="currentColor" stroke="currentColor" strokeWidth="1.7" transform="rotate(15 9.662 7.343)" />
          <circle cx="7.718" cy="14.598" r="1.832" fill="currentColor" stroke="currentColor" strokeWidth="1.7" transform="rotate(15 7.718 14.598)" />
          <circle cx="16.916" cy="9.287" r="1.832" fill="currentColor" stroke="currentColor" strokeWidth="1.7" transform="rotate(15 16.916 9.287)" />
          <circle cx="14.973" cy="16.541" r="1.832" fill="currentColor" stroke="currentColor" strokeWidth="1.7" transform="rotate(15 14.973 16.541)" />
        </svg>
      </a>
      <a href="#rss" aria-label="rss" className="tf-social-link" onClick={prevent}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="tf-icon-24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M17 3H7a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4" />
          <path fill="currentColor" d="M7.5 17.9a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8" />
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M6.5 11.5c4 0 7 3 7 7M6.5 7C13.4 7 18 11.6 18 18.5" />
        </svg>
      </a>
      <div className="tf-footer-line" />
    </div>
  );
}

function resolveFooterTarget(colTitle, label) {
  if (label === "ویدیو") return "video";
  if (label === "آرشیو اخبار" || label.includes("نقل و انتقالات") || label === "سایر ورزش ها") return "archive";
  if (colTitle === "تیم‌های داخلی" || colTitle === "تیم‌های خارجی") return "team";
  if (colTitle === "رقابت‌ها") return "archive";
  if (label === "رنکینگ فیفا") return "live";
  return "home";
}

export default function SiteFooter({ onResetLive, onNavigate }) {
  const goTo = (e, targetPage) => {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) return;
    if (e) e.preventDefault();
    if (onNavigate) {
      onNavigate(targetPage);
    } else if (targetPage === "live" && onResetLive) {
      onResetLive();
    }
  };

  return (
    <footer className="tf-footer">
      <SocialIcons />

      <div className="tf-footer-brand">
        <a href="?page=home" aria-label="طرفداری" className="tf-footer-logo-wrap" onClick={(e) => goTo(e, "home")}>
          <span className="tf-footer-logo-light tf-light-only">
            <span className="tf-logo-layer tf-logo-tagline">
              <img src="/brand/tagline-light.svg" alt="" className="tf-logo-img" />
            </span>
            <span className="tf-logo-layer tf-logo-wordmark">
              <img src="/brand/wordmark-light.svg" alt="" className="tf-logo-img" />
            </span>
          </span>
          <span className="tf-footer-logo-dark tf-dark-only">
            <span className="tf-mobile-mark-dark">
              <img src="/brand/mobile-mark-dark.svg" alt="" className="tf-logo-img" />
            </span>
            <span className="tf-mobile-wordmark-dark">
              <img src="/brand/mobile-wordmark-dark.svg" alt="" className="tf-logo-img" />
            </span>
          </span>
        </a>
        <p className="tf-footer-copyright">
          تمام حقوق مادی و معنوی این سایت متعلق به طرفداری است. شما می توانید از سایت طرفداری در صورت پذیرش{" "}
          <a href="?page=home" className="tf-footer-rules-link" onClick={(e) => goTo(e, "home")}>مرام‌نامه</a>{" "}
          استفاده نمایید.
        </p>
      </div>

      <div className="tf-footer-divider" />

      <nav className="tf-footer-cols" aria-label="پیوندهای پایین صفحه">
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title} className="tf-footer-col">
            <p className="tf-footer-col-title">{col.title}</p>
            <div className="tf-footer-col-links">
              {col.links.map((label) => {
                const target = resolveFooterTarget(col.title, label);
                return (
                  <a key={label} href={`?page=${target}`} className="tf-footer-link" onClick={(e) => goTo(e, target)}>
                    {label}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="tf-footer-divider" />

      <div className="tf-footer-about">
        <p className="tf-footer-about-title">طرفداری | رسانه مستقل و بزرگ‌ترین شبکه اجتماعی ورزشی</p>
        <div className="tf-footer-about-text">
          <p>طرفداری: قلب تپنده‌ی دنیای ورزش در ایران</p>
          <p>
            طرفداری یکی از محبوب‌ترین و بزرگ‌ترین وب‌سایت‌های ورزشی فارسی‌زبان است که از سال ۱۳۹۱ فعالیت خود را آغاز کرده است. این پلتفرم جامع، برای همه علاقه‌مندان به ورزش، اخبار و تحلیل‌های داغ ورزشی را در زمینه‌های مختلفی همچون فوتبال، والیبال، بسکتبال، کشتی و سایر رشته‌های ورزشی پوشش می‌دهد.
          </p>
        </div>
      </div>
    </footer>
  );
}
