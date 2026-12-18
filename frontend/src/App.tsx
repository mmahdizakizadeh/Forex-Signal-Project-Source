import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import api from "./services/api";
import type { Analysis, Dashboard, User } from "./types";

function ThemeToggle() {
  const [theme, setTheme] = useState(
    document.documentElement.dataset.theme || "dark",
  );
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("nava-theme", next);
  }
  return (
    <button className="icon-button" onClick={toggle} aria-label="تغییر پوسته">
      {theme === "dark" ? "☼" : "☾"}
    </button>
  );
}

function Header({
  user,
  onLogout,
}: {
  user: User | null;
  onLogout: () => void;
}) {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark">N</span>
        <span>نوا سیگنال</span>
      </Link>
      <nav>
        <a href="#features">امکانات</a>
        <a href="#workflow">نحوه عملکرد</a>
        {user && <Link to="/app">داشبورد</Link>}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        {user ? (
          <button className="button button-quiet" onClick={onLogout}>
            خروج
          </button>
        ) : (
          <Link className="button button-primary" to="/login">
            ورود / ثبت‌نام
          </Link>
        )}
      </div>
    </header>
  );
}

function Landing() {
  return (
    <main>
      <section className="hero container">
        <div className="eyebrow">
          <span className="status-dot" /> تحلیل داده‌محور، با شفافیت در
          محدودیت‌ها
        </div>
        <h1>
          تصمیم‌گیری آگاهانه‌تر
          <br />
          <em>در بازارهای مالی</em>
        </h1>
        <p className="hero-copy">
          ابزارهای تحلیل نمودار و دستیار هوشمند برای بررسی ساختار بازار؛ با
          تفکیک داده‌های قابل مشاهده از برداشت مدل.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="button button-primary">
            ساخت حساب کاربری <span>←</span>
          </Link>
          <a href="#features" className="button button-outline">
            آشنایی با امکانات
          </a>
        </div>
        <div className="hero-note">
          تحلیل‌ها احتمالی هستند و تضمینی برای نتیجه معاملات ایجاد نمی‌کنند.
        </div>
        <div className="hero-panel">
          <div className="panel-top">
            <span>نمای کلی پلتفرم</span>
            <span className="live-label">● زیرساخت محلی</span>
          </div>
          <div className="panel-grid">
            <div className="metric">
              <small>تحلیل‌های انجام‌شده</small>
              <strong>—</strong>
              <span>پس از ورود نمایش داده می‌شود</span>
            </div>
            <div className="metric">
              <small>داده زنده بازار</small>
              <strong className="muted-value">تنظیم‌نشده</strong>
              <span>نیازمند اتصال Provider مجاز</span>
            </div>
            <div className="metric">
              <small>موتور هوش مصنوعی</small>
              <strong className="muted-value">آماده اتصال</strong>
              <span>نیازمند کلید سرویس Vision</span>
            </div>
          </div>
        </div>
      </section>
      <section id="features" className="section container">
        <div className="section-heading">
          <span className="eyebrow">ابزارهای پلتفرم</span>
          <h2>از نمودار تا گزارش تحلیلی</h2>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon">⌁</span>
            <h3>تحلیل تصویر چارت</h3>
            <p>
              ارسال تصویر نمودار و دریافت تحلیل ساختاریافته از موتور Vision پس
              از تنظیم سرویس.
            </p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">◷</span>
            <h3>تاریخچه تحلیل</h3>
            <p>ذخیره خصوصی درخواست‌ها و مشاهده وضعیت پردازش در حساب کاربری.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">◇</span>
            <h3>شفافیت داده</h3>
            <p>عدم نمایش قیمت، سیگنال یا خبر ساختگی در زمان نبود منبع معتبر.</p>
          </article>
        </div>
      </section>
      <section id="workflow" className="section container workflow">
        <span className="eyebrow">فرآیند</span>
        <h2>جریان تحلیل چگونه کار می‌کند؟</h2>
        <ol>
          <li>
            <b>۱</b>
            <span>انتخاب نماد و تایم‌فریم</span>
          </li>
          <li>
            <b>۲</b>
            <span>بارگذاری تصویر نمودار</span>
          </li>
          <li>
            <b>۳</b>
            <span>پردازش ناهمگام در Backend</span>
          </li>
          <li>
            <b>۴</b>
            <span>نمایش نتیجه یا وضعیت عدم دسترسی سرویس</span>
          </li>
        </ol>
      </section>
      <footer className="footer container">
        <span>© {new Date().getFullYear()} نوا سیگنال</span>
        <span>تحلیل آموزشی؛ نه توصیه مالی یا تضمین عملکرد.</span>
      </footer>
    </main>
  );
}

function AuthPage({
  mode,
  onAuth,
}: {
  mode: "login" | "register";
  onAuth: (u: User) => void;
}) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
    last_name: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "register") await api.post("auth/register/", form);
      const token = await api.post("auth/token/", {
        username: form.username,
        password: form.password,
      });
      localStorage.setItem("nava-access", token.data.access);
      localStorage.setItem("nava-refresh", token.data.refresh);
      const me = await api.get<User>("auth/me/");
      onAuth(me.data);
    } catch (err: any) {
      const data = err.response?.data;
      setError(
        typeof data === "object"
          ? Object.values(data).flat().join(" ")
          : "ارتباط با سرور برقرار نشد.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="auth-wrap">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">
          {mode === "login" ? "خوش آمدید" : "شروع فعالیت"}
        </span>
        <h1>{mode === "login" ? "ورود به حساب" : "ایجاد حساب کاربری"}</h1>
        {mode === "register" && (
          <>
            <input
              placeholder="نام"
              value={form.first_name}
              onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            />
            <input
              placeholder="نام خانوادگی"
              value={form.last_name}
              onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            />
            <input
              type="email"
              placeholder="ایمیل"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </>
        )}
        <input
          required
          placeholder="نام کاربری"
          autoComplete="username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          required
          type="password"
          minLength={8}
          placeholder="رمز عبور"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error && <div className="alert">{error}</div>}
        <button disabled={busy} className="button button-primary full">
          {busy ? "در حال بررسی..." : mode === "login" ? "ورود" : "ثبت‌نام"}
        </button>
        <p className="form-switch">
          {mode === "login" ? "حساب ندارید؟" : "قبلاً ثبت‌نام کرده‌اید؟"}{" "}
          <Link to={mode === "login" ? "/register" : "/login"}>
            {mode === "login" ? "ثبت‌نام" : "ورود"}
          </Link>
        </p>
      </form>
    </main>
  );
}

function Dashboard({ user }: { user: User }) {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .get<Dashboard>("dashboard/")
      .then((r) => setData(r.data))
      .catch(() => setError("دریافت اطلاعات داشبورد ناموفق بود."));
  }, []);
  return (
    <main className="app-container">
      <div className="page-title">
        <div>
          <span className="eyebrow">فضای کاربری</span>
          <h1>سلام {user.first_name || user.username}</h1>
          <p>وضعیت فعالیت و تحلیل‌های حساب شما</p>
        </div>
        <Link className="button button-primary" to="/app/analyze">
          تحلیل تصویر چارت
        </Link>
      </div>
      {error && <div className="alert">{error}</div>}
      {!data ? (
        <div className="loading">در حال دریافت اطلاعات...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <small>کل تحلیل‌ها</small>
              <strong>{data.analysis_total}</strong>
            </div>
            <div className="stat-card">
              <small>در حال پردازش</small>
              <strong>{data.analysis_processing}</strong>
            </div>
            <div className="stat-card">
              <small>تکمیل‌شده</small>
              <strong>{data.analysis_completed}</strong>
            </div>
          </div>
          <div className="content-card">
            <div className="card-heading">
              <h2>آخرین تحلیل‌ها</h2>
              <Link to="/app/history">مشاهده تاریخچه</Link>
            </div>
            {data.latest_analyses.length === 0 ? (
              <p className="empty">هنوز تحلیلی ثبت نشده است.</p>
            ) : (
              <div className="analysis-list">
                {data.latest_analyses.map((a) => (
                  <Link
                    key={a.id}
                    to={`/app/history/${a.id}`}
                    className="analysis-row"
                  >
                    <b>{a.symbol}</b>
                    <span>{a.timeframe}</span>
                    <Status status={a.status} />
                    <time>
                      {new Date(a.created_at).toLocaleString("fa-IR")}
                    </time>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="notice-grid">
            <div className="notice-card">
              <b>داده بازار</b>
              <span>
                {" "}
                {data.market_data_status === "not_configured"
                  ? "Provider داده بازار هنوز تنظیم نشده است."
                  : "متصل"}
              </span>
            </div>
            <div className="notice-card">
              <b>سیگنال‌ها</b>
              <span>
                {" "}
                {data.signals_status === "not_configured"
                  ? "موتور سیگنال هنوز فعال نشده است."
                  : "فعال"}
              </span>
            </div>
          </div>
        </>
      )}
    </main>
  );
}

function Status({ status }: { status: string }) {
  const labels: Record<string, string> = {
    queued: "در صف",
    processing: "در حال پردازش",
    completed: "تکمیل‌شده",
    failed: "ناموفق",
    unavailable: "تنظیم‌نشده",
  };
  return (
    <span className={`status status-${status}`}>
      {labels[status] || status}
    </span>
  );
}

function Analyze() {
  const [symbol, setSymbol] = useState("EURUSD");
  const [market, setMarket] = useState("Forex");
  const [timeframe, setTimeframe] = useState("1H");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState<Analysis | null>(null);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setCreated(null);
    if (!file) {
      setError("ابتدا تصویر نمودار را انتخاب کنید.");
      return;
    }
    const body = new FormData();
    body.append("symbol", symbol);
    body.append("market", market);
    body.append("timeframe", timeframe);
    body.append("image", file);
    setBusy(true);
    try {
      const r = await api.post<Analysis>("analyses/", body);
      setCreated(r.data);
    } catch (err: any) {
      setError(
        err.response?.data?.image?.[0] || "ثبت درخواست تحلیل ناموفق بود.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="app-container narrow">
      <div className="page-title">
        <div>
          <span className="eyebrow">موتور Vision</span>
          <h1>تحلیل تصویر چارت</h1>
          <p>تصویر شما به‌صورت خصوصی برای پردازش ثبت می‌شود.</p>
        </div>
      </div>
      <form className="content-card analyze-form" onSubmit={submit}>
        <label>
          نماد معاملاتی
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value.toUpperCase())}
            required
            maxLength={32}
          />
        </label>
        <label>
          بازار
          <select value={market} onChange={(e) => setMarket(e.target.value)}>
            <option>Forex</option>
            <option>Crypto</option>
            <option>Gold</option>
            <option>Stocks</option>
            <option>Indices</option>
          </select>
        </label>
        <label>
          تایم‌فریم
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
          >
            {["5m", "15m", "30m", "1H", "4H", "1D", "1W"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="upload-field">
          تصویر نمودار
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
          <small>
            {file ? file.name : "PNG، JPEG یا WEBP — حداکثر ۸ مگابایت"}
          </small>
        </label>
        {error && <div className="alert">{error}</div>}
        <button className="button button-primary full" disabled={busy}>
          {busy ? "در حال ثبت درخواست..." : "ارسال برای تحلیل"}
        </button>
      </form>
      {created && (
        <div className="content-card result-card">
          <h2>درخواست ثبت شد</h2>
          <p>شناسه درخواست: {created.id}</p>
          <Status status={created.status} />
          <p>وضعیت پردازش را در تاریخچه بررسی کنید.</p>
          <Link to={`/app/history/${created.id}`}>مشاهده درخواست</Link>
        </div>
      )}
    </main>
  );
}

function History({ selectedId }: { selectedId?: string }) {
  const [items, setItems] = useState<Analysis[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (selectedId) {
      api
        .get<Analysis>(`analyses/${selectedId}/`)
        .then((r) => setItems([r.data]))
        .catch(() => setError("این تحلیل یافت نشد یا دسترسی ندارید."));
    } else {
      api
        .get<Analysis[]>("analyses/")
        .then((r) => setItems(r.data))
        .catch(() => setError("دریافت تاریخچه ناموفق بود."));
    }
  }, [selectedId]);
  return (
    <main className="app-container">
      <div className="page-title">
        <div>
          <span className="eyebrow">سوابق حساب</span>
          <h1>{selectedId ? "جزئیات تحلیل" : "تاریخچه تحلیل‌ها"}</h1>
        </div>
      </div>
      {error && <div className="alert">{error}</div>}
      {items.length === 0 && !error ? (
        <div className="loading">در حال دریافت...</div>
      ) : (
        items.map((a) => (
          <article className="content-card history-card" key={a.id}>
            <div className="card-heading">
              <h2>
                {a.symbol} · {a.timeframe}
              </h2>
              <Status status={a.status} />
            </div>
            <p>زمان ثبت: {new Date(a.created_at).toLocaleString("fa-IR")}</p>
            {a.error_message && <div className="alert">{a.error_message}</div>}
            {a.result && (
              <pre className="result-json">
                {JSON.stringify(a.result, null, 2)}
              </pre>
            )}
            {!selectedId && <Link to={`/app/history/${a.id}`}>جزئیات</Link>}
          </article>
        ))
      )}
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    if (localStorage.getItem("nava-access"))
      api
        .get<User>("auth/me/")
        .then((r) => setUser(r.data))
        .catch(() => {
          localStorage.removeItem("nava-access");
          localStorage.removeItem("nava-refresh");
        })
        .finally(() => setChecking(false));
    else setChecking(false);
  }, []);
  function logout() {
    localStorage.removeItem("nava-access");
    localStorage.removeItem("nava-refresh");
    setUser(null);
    navigate("/");
  }
  if (checking)
    return <div className="loading full-screen">در حال آماده‌سازی...</div>;
  return (
    <>
      <Header user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/app" />
            ) : (
              <AuthPage mode="login" onAuth={setUser} />
            )
          }
        />
        <Route
          path="/register"
          element={
            user ? (
              <Navigate to="/app" />
            ) : (
              <AuthPage mode="register" onAuth={setUser} />
            )
          }
        />
        <Route
          path="/app"
          element={user ? <Dashboard user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/app/analyze"
          element={user ? <Analyze /> : <Navigate to="/login" />}
        />
        <Route
          path="/app/history"
          element={user ? <History /> : <Navigate to="/login" />}
        />
        <Route
          path="/app/history/:id"
          element={
            user ? (
              <History selectedId={window.location.pathname.split("/").pop()} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="*" element={<Landing />} />
      </Routes>
    </>
  );
}
