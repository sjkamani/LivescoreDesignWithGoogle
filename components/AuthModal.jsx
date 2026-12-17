import React, { useEffect, useRef, useState } from "react";

export default function AuthModal({
  open,
  reason = "",
  currentUser = null,
  onClose,
  onLogin,
  onLogout
}) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [step, setStep] = useState(1);
  const [displayName, setDisplayName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("۱۲۳۴۵");
  const [errorMsg, setErrorMsg] = useState("");
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg("");
    setStep(1);
    const timer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 40);

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const finishAuth = (nameVal, idVal) => {
    onLogin?.({
      name: (nameVal || "").trim() || "هوادار طرفداری",
      identifier: (idVal || "").trim() || "fan@tarafdari.com"
    });
  };

  const handleStepOne = (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setErrorMsg("لطفاً شماره موبایل یا ایمیل خود را وارد کنید.");
      return;
    }
    if (mode === "register" && !displayName.trim()) {
      setErrorMsg("برای ثبت‌نام، یک نام نمایشی کوتاه انتخاب کنید.");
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
    finishAuth(displayName, identifier);
  };

  const handleInstantLogin = () => {
    finishAuth(displayName || "کاربر طرفداری", identifier || "fan@tarafdari.com");
  };

  return (
    <div
      className="td-auth-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="td-auth-modal"
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="td-auth-modal-title"
      >
        <div className="td-auth-modal-head">
          <div className="td-auth-modal-brand">
            <span className="td-auth-modal-logo" aria-hidden="true">
              <svg viewBox="0 0 65.588 64.948" width="28" height="28" fill="#ff8300">
                <path d="M51.143 13.799a32.8 32.8 0 0 1 13.591 20.692l-6.115 3.168q-.611-2.852-1.829-5.588-2.345 1.85-5.308 1.85-4.749 0-7.799-3.046-3.049-3.047-3.05-7.792 0-4.746 3.05-7.795 2.912-2.909 7.367-3.044zm-44.234 9.57L.737 26.567a32.8 32.8 0 0 1 10.67-18.308l5.164 4.442q-.974.887-1.91 1.894 2.757.543 4.863 2.65 3.049 3.047 3.049 7.794 0 4.746-3.049 7.794-3.05 3.049-7.8 3.048-4.748 0-7.798-3.048-.893-.893-1.564-1.908-.232-.376-.378-.651a11 11 0 0 1-.486-1.019q-.274-.623-.441-1.26-.167-.638-.243-1.298v-.01q-.076-.664-.076-1.337v-.009q0-.976.171-1.914" />
                <path d="M32.473 64.948q-6.517 0-12.502-2.503a32.9 32.9 0 0 1-10.354-6.921q-4.431-4.416-6.995-10.341T.054 32.681q0-4.96 1.547-9.826l5.308-2.75q-1.29 4.544-1.29 9.512 0 4.781 1.419 9.216a30 30 0 0 0 4.027 8.18 30 30 0 0 0 6.136 6.469q3.575 2.771 7.835 4.217 2.275.774 4.651 1.12a10.4 10.4 0 0 1-1.693-1.345q-3.05-3.048-3.049-7.794 0-4.748 3.049-7.795t7.799-3.048q4.749 0 7.799 3.048t3.049 7.795q0 4.745-3.049 7.794a10.5 10.5 0 0 1-1.716 1.361q.485-.062.966-.145.65-.108 1.258-.23 4.585-1.153 8.431-3.963 3.922-2.86 6.727-7.018 2.861-4.242 4.303-9.383l6.115-3.168q.237 1.363.368 2.749l.044.452q.135 1.44.135 2.893 0 6.774-2.536 12.712-2.467 5.777-7.064 10.22-4.637 4.48-10.674 6.915-6.21 2.502-13.26 2.502M60.27 16.588q-.384-.664-.794-1.31a30 30 0 0 0-3.356-4.383 29.8 29.8 0 0 0-7.775-6.068A30 30 0 0 0 38.94 1.8q-1.577-.295-3.19-.414a10.4 10.4 0 0 1 3.749 2.345q3.049 3.049 3.05 7.794t-3.05 7.795q-3.05 3.048-7.799 3.047-4.749 0-7.799-3.047-3.049-3.049-3.049-7.795t3.049-7.794a10.4 10.4 0 0 1 3.591-2.29 30 30 0 0 0-4.964.938 30.2 30.2 0 0 0-7.619 3.433q-2.838 1.791-5.222 4.133L6.663 7.362Q11.174 3.457 17.07 1.37 22.874-.683 29.027-.683h.008q1.028 0 2.049.06 1.078.062 2.138.187a32.8 32.8 0 0 1 11.791 3.229q5.758 2.797 10.425 7.454 2.517 2.51 4.47 5.398z" />
              </svg>
            </span>
            <div>
              <h2 id="td-auth-modal-title">
                {currentUser ? "حساب کاربری شما" : mode === "login" ? "ورود به طرفداری" : "ثبت‌نام در طرفداری"}
              </h2>
              <p className="td-auth-modal-sub">
                {currentUser
                  ? `${currentUser.name} · ${currentUser.identifier}`
                  : reason || "برای مشارکت در نظرسنجی‌ها، پیش‌بینی نتایج و دنبال کردن کاربران وارد شوید."}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="td-auth-modal-close"
            aria-label="بستن پنجره ورود"
            onClick={onClose}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M18 6 6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {currentUser ? (
          <div className="td-auth-modal-body">
            <div className="td-auth-signed-card">
              <strong>شما با موفقیت وارد حساب خود شده‌اید.</strong>
              <span>اکنون تمام تعاملات هواداری، نظرسنجی‌ها و ثبت دیدگاه برای شما فعال است.</span>
            </div>
            <div className="td-auth-modal-actions">
              <button type="button" className="td-auth-primary-btn" onClick={onClose}>
                ادامه در صفحه
              </button>
              <button
                type="button"
                className="td-auth-secondary-btn"
                onClick={() => {
                  onLogout?.();
                  onClose?.();
                }}
              >
                خروج از حساب کاربری
              </button>
            </div>
          </div>
        ) : (
          <div className="td-auth-modal-body">
            <div className="td-auth-mode-tabs" role="tablist" aria-label="انتخاب ورود یا ثبت‌نام">
              <button
                type="button"
                role="tab"
                aria-selected={mode === "login"}
                className={`td-auth-mode-tab ${mode === "login" ? "is-active" : ""}`}
                onClick={() => {
                  setMode("login");
                  setStep(1);
                  setErrorMsg("");
                }}
              >
                ورود به حساب
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "register"}
                className={`td-auth-mode-tab ${mode === "register" ? "is-active" : ""}`}
                onClick={() => {
                  setMode("register");
                  setStep(1);
                  setErrorMsg("");
                }}
              >
                ثبت‌نام کاربر جدید
              </button>
            </div>

            {step === 1 ? (
              <form className="td-auth-modal-form" onSubmit={handleStepOne}>
                <label className="td-auth-field-group">
                  <span>
                    {mode === "register" ? "نام نمایشی (الزامی)" : "نام نمایشی (اختیاری)"}
                  </span>
                  <input
                    ref={firstInputRef}
                    type="text"
                    maxLength={32}
                    placeholder="مثلاً: آرش بلوگرانا"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </label>

                <label className="td-auth-field-group">
                  <span>شماره موبایل یا ایمیل</span>
                  <input
                    type="text"
                    dir="ltr"
                    maxLength={64}
                    placeholder="0912... یا email@example.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                  />
                </label>

                {errorMsg && <div className="td-auth-modal-error">{errorMsg}</div>}

                <div className="td-auth-modal-actions">
                  <button type="submit" className="td-auth-primary-btn">
                    {mode === "login" ? "ادامه و دریافت کد تأیید" : "ساخت حساب و ادامه"}
                  </button>
                  <button
                    type="button"
                    className="td-auth-secondary-btn"
                    onClick={handleInstantLogin}
                  >
                    ورود فوری با حساب آزمایشی
                  </button>
                </div>
              </form>
            ) : (
              <form className="td-auth-modal-form" onSubmit={handleStepTwo}>
                <p className="td-auth-otp-hint">
                  کد تأیید آزمایشی برای <strong>{identifier}</strong> آماده است (کد: ۱۲۳۴۵)
                </p>
                <label className="td-auth-field-group">
                  <span>کد تأیید ۵ رقمی</span>
                  <input
                    ref={firstInputRef}
                    type="text"
                    dir="ltr"
                    maxLength={10}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </label>

                {errorMsg && <div className="td-auth-modal-error">{errorMsg}</div>}

                <div className="td-auth-modal-actions">
                  <button type="submit" className="td-auth-primary-btn">
                    تأیید و ورود
                  </button>
                  <button
                    type="button"
                    className="td-auth-secondary-btn"
                    onClick={() => {
                      setStep(1);
                      setErrorMsg("");
                    }}
                  >
                    بازگشت و ویرایش اطلاعات
                  </button>
                </div>
              </form>
            )}

            <p className="td-auth-modal-terms">
              ورود یا ثبت‌نام شما به منزله پذیرش قوانین و حریم خصوصی طرفداری است.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
