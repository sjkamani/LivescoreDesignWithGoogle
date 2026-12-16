// Local design fixtures aligned with Tarafdari Live Scores Phase 1 backend contract.
// Includes league & knockout prediction schemas, default match news threads, and fan comments.

export function tehranDay(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function shiftDay(day, offset) {
  const date = new Date(day + "T12:00:00Z");
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function formatDay(day, today) {
  const date = new Date(day + "T12:00:00Z");
  const relative =
    day === today
      ? "امروز"
      : day === shiftDay(today, -1)
        ? "دیروز"
        : day === shiftDay(today, 1)
          ? "فردا"
          : null;
  const title =
    relative ||
    new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      weekday: "long"
    }).format(date);
  const label = new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
  return title + " • " + label;
}

export function formatShortDay(day, today) {
  const date = new Date(day + "T12:00:00Z");
  const relative =
    day === today
      ? "امروز"
      : day === shiftDay(today, -1)
        ? "دیروز"
        : day === shiftDay(today, 1)
          ? "فردا"
          : null;
  const weekday =
    relative ||
    new Intl.DateTimeFormat("fa-IR", {
      timeZone: "Asia/Tehran",
      weekday: "short"
    }).format(date);
  const dayNum = new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    day: "numeric"
  }).format(date);
  const monthName = new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    month: "short"
  }).format(date);
  return { weekday, dayNum, monthName, isToday: day === today };
}

export function kickoffTime(date) {
  if (!date) return "—";
  return new Intl.DateTimeFormat("fa-IR", {
    timeZone: "Asia/Tehran",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date(date));
}

export const numberFa = new Intl.NumberFormat("fa-IR");

export function formatSignedFa(num) {
  if (num > 0) return "+" + numberFa.format(num);
  if (num < 0) return "−" + numberFa.format(Math.abs(num));
  return numberFa.format(0);
}

const teams = {
  persepolis: ["پرسپولیس", "#d62d3e", "#981b28", "پ"],
  esteghlal: ["استقلال", "#1d63c6", "#113d82", "ا"],
  sepahan: ["سپاهان", "#d49b12", "#8f6506", "س"],
  tractor: ["تراکتور", "#bf2230", "#7c121c", "ت"],
  malavan: ["ملوان بندرانزلی", "#266ea8", "#15466e", "م"],
  foolad: ["فولاد خوزستان", "#c92e2e", "#871818", "ف"],
  zobahan: ["ذوب‌آهن اصفهان", "#228551", "#135733", "ذ"],
  golgohar: ["گل‌گهر سیرجان", "#1b5e91", "#0f3a5c", "گ"],
  real: ["رئال مادرید", "#6d4ca8", "#432a73", "ر"],
  barca: ["بارسلونا", "#a32248", "#1e3a78", "ب"],
  atletico: ["اتلتیکو مادرید", "#c82d3f", "#1e3566", "ا"],
  bilbao: ["اتلتیک بیلبائو", "#c92b2b", "#781515", "ب"],
  villarreal: ["ویارئال", "#d4a012", "#8f6a04", "و"],
  betis: ["رئال بتیس", "#1c8549", "#10542d", "ب"],
  city: ["منچستر سیتی", "#3c8cc4", "#215a85", "م"],
  arsenal: ["آرسنال", "#cc2729", "#821416", "آ"],
  liverpool: ["لیورپول", "#c41b25", "#7a0e14", "ل"],
  chelsea: ["چلسی", "#1b54a6", "#10356e", "چ"],
  united: ["منچستر یونایتد", "#bd2323", "#731111", "ی"],
  villa: ["استون ویلا", "#7d1f44", "#481026", "و"]
};

export const competitions = [
  { slug: "hazfi", name: "جام حذفی ایران", season: "فصل ۱۴۰۵–۱۴۰۴", isKnockout: true },
  { slug: "iran", name: "لیگ برتر ایران", season: "فصل ۱۴۰۵–۱۴۰۴", isKnockout: false },
  { slug: "spain", name: "لالیگا اسپانیا", season: "فصل ۲۷–۲۰۲۶", isKnockout: false },
  { slug: "england", name: "لیگ برتر انگلیس", season: "فصل ۲۷–۲۰۲۶", isKnockout: false }
];

export const standingsByCompetition = {
  iran: [
    { teamKey: "tractor", played: 13, won: 9, drawn: 2, lost: 2, goalDiff: 12, points: 29, zone: "top" },
    { teamKey: "persepolis", played: 13, won: 8, drawn: 4, lost: 1, goalDiff: 11, points: 28, zone: "top" },
    { teamKey: "sepahan", played: 13, won: 8, drawn: 3, lost: 2, goalDiff: 10, points: 27, zone: "top" },
    { teamKey: "esteghlal", played: 13, won: 7, drawn: 3, lost: 3, goalDiff: 7, points: 24, zone: "normal" },
    { teamKey: "foolad", played: 14, won: 6, drawn: 5, lost: 3, goalDiff: 4, points: 23, zone: "normal" },
    { teamKey: "malavan", played: 14, won: 5, drawn: 6, lost: 3, goalDiff: 2, points: 21, zone: "normal" },
    { teamKey: "golgohar", played: 13, won: 4, drawn: 4, lost: 5, goalDiff: -2, points: 16, zone: "normal" },
    { teamKey: "zobahan", played: 13, won: 2, drawn: 5, lost: 6, goalDiff: -7, points: 11, zone: "relegation" }
  ],
  spain: [
    { teamKey: "barca", played: 16, won: 12, drawn: 2, lost: 2, goalDiff: 26, points: 38, zone: "top" },
    { teamKey: "real", played: 16, won: 11, drawn: 3, lost: 2, goalDiff: 21, points: 36, zone: "top" },
    { teamKey: "atletico", played: 16, won: 10, drawn: 4, lost: 2, goalDiff: 15, points: 34, zone: "top" },
    { teamKey: "bilbao", played: 16, won: 8, drawn: 5, lost: 3, goalDiff: 9, points: 29, zone: "top" },
    { teamKey: "villarreal", played: 16, won: 7, drawn: 4, lost: 5, goalDiff: 3, points: 25, zone: "normal" },
    { teamKey: "betis", played: 16, won: 5, drawn: 5, lost: 6, goalDiff: -4, points: 20, zone: "normal" }
  ],
  england: [
    { teamKey: "liverpool", played: 16, won: 11, drawn: 3, lost: 2, goalDiff: 22, points: 36, zone: "top" },
    { teamKey: "arsenal", played: 16, won: 10, drawn: 4, lost: 2, goalDiff: 18, points: 34, zone: "top" },
    { teamKey: "city", played: 16, won: 10, drawn: 3, lost: 3, goalDiff: 16, points: 33, zone: "top" },
    { teamKey: "chelsea", played: 16, won: 9, drawn: 4, lost: 3, goalDiff: 13, points: 31, zone: "top" },
    { teamKey: "villa", played: 16, won: 7, drawn: 4, lost: 5, goalDiff: 2, points: 25, zone: "normal" },
    { teamKey: "united", played: 16, won: 6, drawn: 4, lost: 6, goalDiff: -1, points: 22, zone: "normal" }
  ]
};

export function getStandings(competitionSlug) {
  const rows = standingsByCompetition[competitionSlug] || [];
  return rows.map((row, idx) => ({
    ...row,
    rank: idx + 1,
    team: {
      key: row.teamKey,
      name: teams[row.teamKey][0],
      color: teams[row.teamKey][1],
      colorDark: teams[row.teamKey][2],
      initial: teams[row.teamKey][3]
    }
  }));
}

function makeDefaultNews(homeName, awayName, compName, round, broadcast) {
  return {
    id: `news-${homeName}-${awayName}`,
    category: "خبر رسمی بازی",
    title: `گزارش زنده، حواشی و گفتگوی هواداران دیدار ${homeName} و ${awayName} (${round})`,
    time: "به‌روزرسانی امروز",
    summary: `صفحه اختصاصی خبر و بحث هواداران طرفداری برای مسابقه ${homeName} برابر ${awayName} در چارچوب ${compName}${broadcast ? ` با پخش زنده از ${broadcast}` : ""}. تمام دیدگاه‌هایی که در این صفحه ثبت می‌کنید مستقیماً روی خبر بازی در طرفداری هم نمایش داده می‌شود.`
  };
}

const richFixtures = [
  {
    key: "est-tra-cup",
    competition: "hazfi",
    matchType: "knockout",
    homeKey: "esteghlal",
    awayKey: "tractor",
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    time: "19:00",
    round: "یک‌چهارم نهایی",
    venue: "ورزشگاه آزادی تهران",
    broadcast: "شبکه ۳ سیما",
    featured: false,
    scorers: [],
    stats: null,
    poll: {
      home90: 1420,
      away90: 1180,
      homeET: 340,
      awayET: 290,
      homePen: 510,
      awayPen: 430
    },
    comments: [
      {
        id: "c-et-1",
        author: "امیرحسین آبی",
        side: "home",
        time: "۱۸ دقیقه پیش",
        text: "بازی‌های حذفی تو آزادی همیشه گره می‌خوره، به نظرم کار به وقت اضافه یا پنالتی می‌کشه ولی استقلال صعود می‌کنه.",
        likes: 24,
        replies: [
          {
            id: "r-et-1",
            author: "سهند تبریز",
            side: "away",
            time: "۱۱ دقیقه پیش",
            text: "تراکتور امسال ضدحمله‌هاش وحشتناکه، تو همون ۹۰ دقیقه کار رو تموم می‌کنیم!",
            likes: 15
          }
        ]
      },
      {
        id: "c-et-2",
        author: "مهدی تاکتیک",
        side: "neutral",
        time: "۳۵ دقیقه پیش",
        text: "هر دو تیم خط میانی قوی دارن؛ هر کی گل اول رو بزنه عملاً کلید صعود رو گرفته.",
        likes: 19,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-3",
        category: "پیش‌بازی جام حذفی",
        title: "نبرد مرگ و زندگی در آزادی؛ آمار استقلال و تراکتور در ضربات پنالتی جام حذفی",
        time: "۲ ساعت پیش",
        summary: "در بازی تک‌حذفی امشب، در صورت تساوی در ۹۰ دقیقه مسابقه به دو وقت اضافه ۱۵ دقیقه‌ای و سپس ضربات پنالتی کشیده خواهد شد."
      }
    ]
  },
  {
    key: "prs-sep",
    competition: "iran",
    matchType: "league",
    homeKey: "persepolis",
    awayKey: "sepahan",
    status: "live",
    homeScore: 1,
    awayScore: 0,
    time: "16:30",
    round: "هفته ۱۴",
    venue: "ورزشگاه آزادی تهران",
    broadcast: "شبکه ۳ سیما",
    featured: true,
    scorers: [{ side: "home", player: "علی علیپور", note: null }],
    stats: {
      possession: [54, 46],
      shots: [9, 6],
      shotsOnTarget: [4, 2],
      corners: [5, 3],
      fouls: [8, 10]
    },
    poll: { home: 1840, draw: 590, away: 1120 },
    comments: [
      {
        id: "c-ps-1",
        author: "پویا سرخ",
        side: "home",
        time: "۴ دقیقه پیش",
        text: "چه پرس سنگینی گذاشته پرسپولیس روی بازی‌سازی سپاهان! فقط باید قدر ضدحمله‌ها رو بدونیم که گل دوم رو بزنیم.",
        likes: 37,
        replies: [
          {
            id: "r-ps-1",
            author: "کیانوش زردطلایی",
            side: "away",
            time: "۲ دقیقه پیش",
            text: "هنوز خیلی از بازی مونده، سپاهان نیمه دوم معمولاً ورق رو برمی‌گردونه.",
            likes: 18
          }
        ]
      },
      {
        id: "c-ps-2",
        author: "آرش آنالیز",
        side: "neutral",
        time: "۹ دقیقه پیش",
        text: "نبرد وسط زمین واقعاً تماشاییه؛ کیفیت بازی خیلی بالاتر از میانگین هفته‌های قبله.",
        likes: 29,
        replies: []
      },
      {
        id: "c-ps-3",
        author: "سارا نصف‌جهان",
        side: "away",
        time: "۱۴ دقیقه پیش",
        text: "باید از کناره‌ها بیشتر ارسال کنیم، عمق دفاع پرسپولیس خیلی بسته شده.",
        likes: 14,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-1",
        category: "تحلیل فنی",
        title: "فشار زودهنگام پرسپولیس روی دروازه سپاهان؛ نقشه وسط زمین چگونه قفل شد؟",
        time: "۱۵ دقیقه پیش",
        summary: "پرسپولیس با پرس از یک‌سوم میانی اجازه بازی‌سازی راحت به هافبک‌های سپاهان نداده و از جناح راست بیشترین موقعیت‌های خطرناک را خلق کرده است."
      },
      {
        id: "art-2",
        category: "حاشیه و سکوها",
        title: "استقبال پرشور هواداران در آزادی؛ آمار جالب تقابل‌های اخیر دو مدعی قهرمانی",
        time: "۱ ساعت پیش",
        summary: "در ۵ تقابل اخیر دو تیم در تهران، میانگین گل زده ۲٫۲ بوده و نتیجه این دیدار می‌تواند جایگاه صدر جدول لیگ برتر را دستخوش تغییر کند."
      }
    ]
  },
  {
    key: "mal-foo",
    competition: "iran",
    matchType: "league",
    homeKey: "malavan",
    awayKey: "foolad",
    status: "finished",
    homeScore: 2,
    awayScore: 2,
    time: "14:00",
    round: "هفته ۱۴",
    venue: "ورزشگاه سیروس قایقران انزلی",
    broadcast: "شبکه ورزش",
    featured: false,
    scorers: [
      { side: "home", player: "محمد عمری", note: null },
      { side: "away", player: "ساسان انصاری", note: "پنالتی" },
      { side: "home", player: "رضا غندی‌پور", note: null },
      { side: "away", player: "علی اصغر اعرابی", note: null }
    ],
    stats: {
      possession: [49, 51],
      shots: [12, 11],
      shotsOnTarget: [5, 5],
      corners: [6, 4],
      fouls: [14, 15]
    },
    poll: { home: 640, draw: 495, away: 530 },
    comments: [
      {
        id: "c-mf-1",
        author: "فرهاد انزلی",
        side: "home",
        time: "۳۲ دقیقه پیش",
        text: "حیف شد سه امتیاز تو خونه از دست رفت، ولی بازی فوق‌العاده جذاب و پرگلی بود.",
        likes: 21,
        replies: []
      },
      {
        id: "c-mf-2",
        author: "رضا اهواز",
        side: "away",
        time: "۴۰ دقیقه پیش",
        text: "شخصیت تیمی فولاد عالی بود، دو بار عقب افتادیم و برگشتیم به بازی.",
        likes: 17,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-5",
        category: "خلاصه بازی",
        title: "تساوی پرگل و تماشایی در انزلی؛ تقسیم امتیاز ملوان و فولاد در بازی چهار گله",
        time: "۴۵ دقیقه پیش",
        summary: "ملوان دو بار از حریف پیش افتاد اما فولاد خوزستان در هر دو نوبت با واکنش سریع بازی را به تساوی کشاند."
      }
    ]
  },
  {
    key: "rma-bar",
    competition: "spain",
    matchType: "league",
    homeKey: "real",
    awayKey: "barca",
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    time: "22:30",
    round: "هفته ۱۷",
    venue: "سانتیاگو برنابئو",
    broadcast: "شبکه ۳ سیما",
    featured: false,
    scorers: [],
    stats: null,
    poll: { home: 4210, draw: 1180, away: 3890 },
    comments: [
      {
        id: "c-rb-1",
        author: "نیما مادریدیستا",
        side: "home",
        time: "۱۲ دقیقه پیش",
        text: "تو برنابئو با این سرعت خط حمله رئال، تله آفساید بارسا حتماً تنبیه می‌شه!",
        likes: 54,
        replies: [
          {
            id: "r-rb-1",
            author: "علی بلوگرانا",
            side: "away",
            time: "۶ دقیقه پیش",
            text: "همین حرف رو بازی قبلی هم می‌گفتید ولی خط میانی بارسا توپ رو اصلاً نمی‌ده به رئال!",
            likes: 49
          }
        ]
      }
    ],
    relatedArticles: [
      {
        id: "art-6",
        category: "ویژه ال‌کلاسیکو",
        title: "دوئل صدر جدول در برنابئو؛ رئال مادرید و بارسلونا با چه آرایشی وارد زمین می‌شوند؟",
        time: "۱ ساعت پیش",
        summary: "تنها دو امتیاز فاصله بین صدرنشین لالیگا و رقیب دیرینه‌اش باقی مانده و نتیجه این بازی می‌تواند معادلات نیم‌فصل را عوض کند."
      }
    ]
  },
  {
    key: "atm-bil",
    competition: "spain",
    matchType: "league",
    homeKey: "atletico",
    awayKey: "bilbao",
    status: "live",
    homeScore: 0,
    awayScore: 0,
    time: "18:00",
    round: "هفته ۱۷",
    venue: "متروپولیتانو",
    broadcast: null,
    featured: false,
    scorers: [],
    stats: {
      possession: [52, 48],
      shots: [7, 5],
      shotsOnTarget: [2, 2],
      corners: [4, 3],
      fouls: [9, 11]
    },
    poll: { home: 980, draw: 410, away: 340 },
    comments: [
      {
        id: "c-ab-1",
        author: "حسام لالیگا",
        side: "neutral",
        time: "۲۰ دقیقه پیش",
        text: "کلاسیک‌ترین نبرد دفاعی لالیگا؛ یه ضربه ایستگاهی می‌تونه کل بازی رو باز کنه.",
        likes: 11,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-8",
        category: "لالیگا",
        title: "نبرد فشرده در متروپولیتانو؛ دو دفاع برتر لالیگا به دنبال شکستن بن‌بست",
        time: "۲۵ دقیقه پیش",
        summary: "هر دو تیم با تمرکز بالا روی بستن فضاهای مرکزی، اجازه خلق موقعیت‌های متعدد را به یکدیگر نداده‌اند."
      }
    ]
  },
  {
    key: "mci-ars",
    competition: "england",
    matchType: "league",
    homeKey: "city",
    awayKey: "arsenal",
    status: "live",
    homeScore: 2,
    awayScore: 1,
    time: "20:00",
    round: "هفته ۱۷",
    venue: "ورزشگاه اتحاد",
    broadcast: "شبکه ورزش",
    featured: false,
    scorers: [
      { side: "home", player: "ارلینگ هالند", note: null },
      { side: "away", player: "بوکایو ساکا", note: null },
      { side: "home", player: "فیل فودن", note: null }
    ],
    stats: {
      possession: [58, 42],
      shots: [13, 8],
      shotsOnTarget: [6, 3],
      corners: [7, 4],
      fouls: [6, 9]
    },
    poll: { home: 2410, draw: 820, away: 1960 },
    comments: [
      {
        id: "c-ma-1",
        author: "فرزین گانرز",
        side: "away",
        time: "۷ دقیقه پیش",
        text: "آرسنال رو ضربات کرنر خیلی خطرناکه، هنوز شانس تساوی داریم!",
        likes: 26,
        replies: []
      },
      {
        id: "c-ma-2",
        author: "ماهان سیتیزن",
        side: "home",
        time: "۱۲ دقیقه پیش",
        text: "شوت فودن واقعاً کلاس جهانی بود، کنترل بازی کاملاً دست سیتیه.",
        likes: 31,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-9",
        category: "لیگ برتر انگلیس",
        title: "کامبک تاکتیکی سیتی در اتحاد؛ ضربه دقیق فودن جریان بازی را برگرداند",
        time: "۱۰ دقیقه پیش",
        summary: "با وجود تساوی سریع آرسنال، مالکیت متمرکز منچستر سیتی در نیم‌فضاها برتری میزبان را رقم زده است."
      }
    ]
  },
  {
    key: "liv-che",
    competition: "england",
    matchType: "league",
    homeKey: "liverpool",
    awayKey: "chelsea",
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    time: "23:00",
    round: "هفته ۱۷",
    venue: "آنفیلد",
    broadcast: "شبکه ورزش",
    featured: false,
    scorers: [],
    stats: null,
    poll: { home: 2150, draw: 610, away: 1140 },
    comments: [
      {
        id: "c-lc-1",
        author: "شهاب آنفیلد",
        side: "home",
        time: "۴۵ دقیقه پیش",
        text: "بازی شب‌های آنفیلد یه جو دیگه داره؛ پیش‌بینی من برد ۲-۱ لیورپوله.",
        likes: 22,
        replies: []
      }
    ],
    relatedArticles: [
      {
        id: "art-10",
        category: "پیش‌بازی",
        title: "شب بزرگ آنفیلد؛ آزمون جدی صدرنشین لیگ برتر مقابل خط حمله جوان چلسی",
        time: "۲ ساعت پیش",
        summary: "لیورپول برای تثبیت صدرنشینی در خانه به میدان می‌رود و چلسی با فرم هجومی هفته‌های اخیر به دنبال غافلگیری است."
      }
    ]
  }
];

const teamSquads = {
  persepolis: {
    formation: "۴-۲-۳-۱",
    coach: "اسماعیل کارتال",
    starters: [
      { id: "prs-1", name: "الکسیس گندوز", shortName: "گندوز", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.5 },
      { id: "prs-2", name: "ایوب العملود", shortName: "العملود", number: 3, pos: "مدافع راست", row: 1, col: 15, rating: 7.3 },
      { id: "prs-3", name: "حسین کنعانی‌زادگان", shortName: "کنعانی", number: 6, pos: "مدافع میانی", row: 1, col: 38, rating: 7.7, yellow: true },
      { id: "prs-4", name: "مرتضی پورعلی‌گنجی", shortName: "پورعلی‌گنجی", number: 8, pos: "مدافع میانی", row: 1, col: 62, rating: 7.4 },
      { id: "prs-5", name: "میلاد محمدی", shortName: "محمدی", number: 4, pos: "مدافع چپ", row: 1, col: 85, rating: 7.2 },
      { id: "prs-6", name: "سروش رفیعی", shortName: "رفیعی", number: 7, pos: "هافبک میانی", row: 2, col: 35, rating: 7.9, assist: 1 },
      { id: "prs-7", name: "میلاد سرلک", shortName: "سرلک", number: 10, pos: "هافبک دفاعی", row: 2, col: 65, rating: 7.3 },
      { id: "prs-8", name: "اوستون اورونوف", shortName: "اورونوف", number: 70, pos: "وینگر راست", row: 3, col: 18, rating: 8.1 },
      { id: "prs-9", name: "وحید امیری", shortName: "امیری", number: 19, pos: "هافبک هجومی", row: 3, col: 50, captain: true, rating: 7.6 },
      { id: "prs-10", name: "فرشاد احمدزاده", shortName: "احمدزاده", number: 11, pos: "وینگر چپ", row: 3, col: 82, rating: 7.1 },
      { id: "prs-11", name: "علی علیپور", shortName: "علیپور", number: 9, pos: "مهاجم نوک", row: 4, col: 50, rating: 8.4 }
    ],
    bench: [
      { id: "prs-b1", name: "امیررضا رفیعی", number: 22, pos: "دروازه‌بان" },
      { id: "prs-b2", name: "گئورگی گولسیانی", number: 30, pos: "مدافع" },
      { id: "prs-b3", name: "محمد خدابنده‌لو", number: 88, pos: "هافبک" },
      { id: "prs-b4", name: "سعید صادقی", number: 21, pos: "وینگر" },
      { id: "prs-b5", name: "عیسی آل‌کثیر", number: 72, pos: "مهاجم" }
    ]
  },
  sepahan: {
    formation: "۴-۳-۳",
    coach: "پاتریس کارترون",
    starters: [
      { id: "sep-1", name: "پیام نیازمند", shortName: "نیازمند", number: 1, pos: "دروازه‌بان", row: 0, col: 50, captain: true, rating: 7.6 },
      { id: "sep-2", name: "آریا یوسفی", shortName: "یوسفی", number: 14, pos: "مدافع راست", row: 1, col: 15, rating: 7.1 },
      { id: "sep-3", name: "محمدامین حزباوی", shortName: "حزباوی", number: 5, pos: "مدافع میانی", row: 1, col: 38, rating: 7.3 },
      { id: "sep-4", name: "محمد دانشگر", shortName: "دانشگر", number: 58, pos: "مدافع میانی", row: 1, col: 62, rating: 7.2, yellow: true },
      { id: "sep-5", name: "حسین گودرزی", shortName: "گودرزی", number: 2, pos: "مدافع چپ", row: 1, col: 85, rating: 7.0 },
      { id: "sep-6", name: "استیون انزونزی", shortName: "انزونزی", number: 15, pos: "هافبک دفاعی", row: 2, col: 50, rating: 7.8 },
      { id: "sep-7", name: "محمد کریمی", shortName: "کریمی", number: 8, pos: "هافبک میانی", row: 2, col: 22, rating: 7.5 },
      { id: "sep-8", name: "سیدمحمدرضا حسینی", shortName: "حسینی", number: 7, pos: "هافبک میانی", row: 2, col: 78, rating: 7.2 },
      { id: "sep-9", name: "مهدی لیموچی", shortName: "لیموچی", number: 17, pos: "وینگر راست", row: 3, col: 20, rating: 7.9 },
      { id: "sep-10", name: "کاوه رضایی", shortName: "رضایی", number: 9, pos: "مهاجم نوک", row: 3, col: 50, rating: 7.1 },
      { id: "sep-11", name: "جواد آقایی‌پور", shortName: "آقایی‌پور", number: 11, pos: "وینگر چپ", row: 3, col: 80, rating: 7.3 }
    ],
    bench: [
      { id: "sep-b1", name: "نیما میرزازاد", number: 44, pos: "دروازه‌بان" },
      { id: "sep-b2", name: "سیاوش یزدانی", number: 99, pos: "مدافع" },
      { id: "sep-b3", name: "رضا اسدی", number: 10, pos: "هافبک" },
      { id: "sep-b4", name: "رضا شکاری", number: 19, pos: "هافبک هجومی" },
      { id: "sep-b5", name: "ابوبکر کامارا", number: 47, pos: "مهاجم" }
    ]
  },
  esteghlal: {
    formation: "۴-۲-۳-۱",
    coach: "پیتسو موسیمانه",
    starters: [
      { id: "est-1", name: "سیدحسین حسینی", shortName: "حسینی", number: 1, pos: "دروازه‌بان", row: 0, col: 50, captain: true, rating: 7.6 },
      { id: "est-2", name: "رامین رضاییان", shortName: "رضاییان", number: 10, pos: "مدافع راست", row: 1, col: 15, rating: 7.8 },
      { id: "est-3", name: "روزبه چشمی", shortName: "چشمی", number: 4, pos: "مدافع میانی", row: 1, col: 38, rating: 7.5 },
      { id: "est-4", name: "رافائل سیلوا", shortName: "سیلوا", number: 55, pos: "مدافع میانی", row: 1, col: 62, rating: 7.4 },
      { id: "est-5", name: "ابوالفضل جلالی", shortName: "جلالی", number: 33, pos: "مدافع چپ", row: 1, col: 85, rating: 7.4 },
      { id: "est-6", name: "دیدیه اندونگ", shortName: "اندونگ", number: 22, pos: "هافبک دفاعی", row: 2, col: 35, rating: 7.7 },
      { id: "est-7", name: "آرش رضاوند", shortName: "رضاوند", number: 88, pos: "هافبک میانی", row: 2, col: 65, rating: 7.2 },
      { id: "est-8", name: "جلال‌الدین ماشاریپوف", shortName: "ماشاریپوف", number: 77, pos: "وینگر راست", row: 3, col: 18, rating: 8.0 },
      { id: "est-9", name: "محمدحسین اسلامی", shortName: "اسلامی", number: 17, pos: "هافبک هجومی", row: 3, col: 50, rating: 7.5 },
      { id: "est-10", name: "مهرداد محمدی", shortName: "محمدی", number: 7, pos: "وینگر چپ", row: 3, col: 82, rating: 7.6 },
      { id: "est-11", name: "مسعود جوما", shortName: "جوما", number: 9, pos: "مهاجم نوک", row: 4, col: 50, rating: 7.5 }
    ],
    bench: [
      { id: "est-b1", name: "محمدرضا خالدآبادی", number: 12, pos: "دروازه‌بان" },
      { id: "est-b2", name: "سامان فلاح", number: 3, pos: "مدافع" },
      { id: "est-b3", name: "زبیر نیک‌نفس", number: 14, pos: "هافبک" },
      { id: "est-b4", name: "گائل کاکوتا", number: 21, pos: "هافبک هجومی" },
      { id: "est-b5", name: "گوستاوو بلانکو", number: 19, pos: "مهاجم" }
    ]
  },
  tractor: {
    formation: "۴-۴-۲",
    coach: "دراگان اسکوچیچ",
    starters: [
      { id: "tra-1", name: "علیرضا بیرانوند", shortName: "بیرانوند", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.8 },
      { id: "tra-2", name: "دانیال اسماعیلی‌فر", shortName: "اسماعیلی‌فر", number: 11, pos: "مدافع راست", row: 1, col: 15, rating: 7.6 },
      { id: "tra-3", name: "شجاع خلیل‌زاده", shortName: "خلیل‌زاده", number: 3, pos: "مدافع میانی", row: 1, col: 38, captain: true, rating: 7.7 },
      { id: "tra-4", name: "عارف آقاسی", shortName: "آقاسی", number: 5, pos: "مدافع میانی", row: 1, col: 62, rating: 7.5 },
      { id: "tra-5", name: "محمد نادری", shortName: "نادری", number: 28, pos: "مدافع چپ", row: 1, col: 85, rating: 7.3 },
      { id: "tra-6", name: "ریکاردو آلوز", shortName: "آلوز", number: 10, pos: "هافبک راست", row: 2, col: 18, rating: 8.1 },
      { id: "tra-7", name: "ایگور پوستونسکی", shortName: "پوستونسکی", number: 8, pos: "هافبک میانی", row: 2, col: 40, rating: 7.7 },
      { id: "tra-8", name: "مهدی شیری", shortName: "شیری", number: 6, pos: "هافبک میانی", row: 2, col: 62, rating: 7.4 },
      { id: "tra-9", name: "مهدی ترابی", shortName: "ترابی", number: 9, pos: "هافبک چپ", row: 2, col: 84, rating: 8.2 },
      { id: "tra-10", name: "امیرحسین حسین‌زاده", shortName: "حسین‌زاده", number: 99, pos: "مهاجم", row: 3, col: 36, rating: 8.0 },
      { id: "tra-11", name: "تومیسلاو اشتراکالی", shortName: "اشتراکالی", number: 19, pos: "مهاجم", row: 3, col: 64, rating: 7.8 }
    ],
    bench: [
      { id: "tra-b1", name: "حسین پورحمیدی", number: 22, pos: "دروازه‌بان" },
      { id: "tra-b2", name: "عارف غلامی", number: 4, pos: "مدافع" },
      { id: "tra-b3", name: "مهدی هاشم‌نژاد", number: 20, pos: "وینگر" },
      { id: "tra-b4", name: "سجاد آشوری", number: 14, pos: "هافبک" },
      { id: "tra-b5", name: "سوکول چیکالشی", number: 17, pos: "مهاجم" }
    ]
  },
  malavan: {
    formation: "۴-۳-۳",
    coach: "مازیار زارع",
    starters: [
      { id: "mal-1", name: "حبیب فرعباسی", shortName: "فرعباسی", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.3 },
      { id: "mal-2", name: "امید نورافکن", shortName: "نورافکن", number: 7, pos: "مدافع راست", row: 1, col: 15, captain: true, rating: 7.6 },
      { id: "mal-3", name: "سعید کریمی", shortName: "کریمی", number: 4, pos: "مدافع میانی", row: 1, col: 38, rating: 7.1 },
      { id: "mal-4", name: "میلاد باقری", shortName: "باقری", number: 5, pos: "مدافع میانی", row: 1, col: 62, rating: 7.0, yellow: true },
      { id: "mal-5", name: "ابوذر صفرزاده", shortName: "صفرزاده", number: 2, pos: "مدافع چپ", row: 1, col: 85, rating: 7.1 },
      { id: "mal-6", name: "نیما انتظاری", shortName: "انتظاری", number: 6, pos: "هافبک دفاعی", row: 2, col: 50, rating: 7.2 },
      { id: "mal-7", name: "ماهان بهشتی", shortName: "بهشتی", number: 8, pos: "هافبک میانی", row: 2, col: 24, rating: 7.3 },
      { id: "mal-8", name: "قائم اسلامی‌خواه", shortName: "اسلامی‌خواه", number: 14, pos: "هافبک میانی", row: 2, col: 76, rating: 7.4 },
      { id: "mal-9", name: "محمد عمری", shortName: "عمری", number: 11, pos: "وینگر راست", row: 3, col: 20, rating: 8.3 },
      { id: "mal-10", name: "رضا غندی‌پور", shortName: "غندی‌پور", number: 9, pos: "مهاجم نوک", row: 3, col: 50, rating: 8.1 },
      { id: "mal-11", name: "رضا جعفری", shortName: "جعفری", number: 10, pos: "وینگر چپ", row: 3, col: 80, rating: 7.5 }
    ],
    bench: [
      { id: "mal-b1", name: "افشار صداقت", number: 22, pos: "دروازه‌بان" },
      { id: "mal-b2", name: "سامان تورانیان", number: 18, pos: "مدافع" },
      { id: "mal-b3", name: "حسین صادقی", number: 23, pos: "هافبک" },
      { id: "mal-b4", name: "سجاد بازگیر", number: 19, pos: "مهاجم" }
    ]
  },
  foolad: {
    formation: "۴-۲-۳-۱",
    coach: "یحیی گل‌محمدی",
    starters: [
      { id: "foo-1", name: "اتکیر یوسوپوف", shortName: "یوسوپوف", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.2 },
      { id: "foo-2", name: "مجتبی نجاریان", shortName: "نجاریان", number: 2, pos: "مدافع راست", row: 1, col: 15, rating: 7.1 },
      { id: "foo-3", name: "موسی کولیبالی", shortName: "کولیبالی", number: 5, pos: "مدافع میانی", row: 1, col: 38, rating: 7.3 },
      { id: "foo-4", name: "علی نعمتی", shortName: "نعمتی", number: 6, pos: "مدافع میانی", row: 1, col: 62, rating: 7.2 },
      { id: "foo-5", name: "وحید حیدریه", shortName: "حیدریه", number: 3, pos: "مدافع چپ", row: 1, col: 85, rating: 7.0 },
      { id: "foo-6", name: "سینا اسدبیگی", shortName: "اسدبیگی", number: 8, pos: "هافبک دفاعی", row: 2, col: 35, rating: 7.4 },
      { id: "foo-7", name: "پوریا سرآبادانی", shortName: "سرآبادانی", number: 14, pos: "هافبک میانی", row: 2, col: 65, rating: 7.3 },
      { id: "foo-8", name: "علی اصغر اعرابی", shortName: "اعرابی", number: 77, pos: "وینگر راست", row: 3, col: 18, rating: 8.0 },
      { id: "foo-9", name: "ساسان انصاری", shortName: "انصاری", number: 10, pos: "هافبک هجومی", row: 3, col: 50, captain: true, rating: 8.2 },
      { id: "foo-10", name: "احسان پهلوان", shortName: "پهلوان", number: 11, pos: "وینگر چپ", row: 3, col: 82, rating: 7.4 },
      { id: "foo-11", name: "محمدرضا سلیمانی", shortName: "سلیمانی", number: 9, pos: "مهاجم نوک", row: 4, col: 50, rating: 7.1 }
    ],
    bench: [
      { id: "foo-b1", name: "شهاب گردان", number: 22, pos: "دروازه‌بان" },
      { id: "foo-b2", name: "شاهین توکلی", number: 4, pos: "مدافع" },
      { id: "foo-b3", name: "محمدجواد محمدی", number: 19, pos: "مهاجم" },
      { id: "foo-b4", name: "امیرمسعود سرآبادانی", number: 16, pos: "هافبک" }
    ]
  },
  real: {
    formation: "۴-۳-۳",
    coach: "کارلو آنچلوتی",
    starters: [
      { id: "rma-1", name: "تیبو کورتوا", shortName: "کورتوا", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.8 },
      { id: "rma-2", name: "لوکاس واسکز", shortName: "واسکز", number: 17, pos: "مدافع راست", row: 1, col: 15, rating: 7.2 },
      { id: "rma-3", name: "آنتونیو رودیگر", shortName: "رودیگر", number: 22, pos: "مدافع میانی", row: 1, col: 38, rating: 7.7 },
      { id: "rma-4", name: "رائول آسنسیو", shortName: "آسنسیو", number: 35, pos: "مدافع میانی", row: 1, col: 62, rating: 7.4 },
      { id: "rma-5", name: "فرلان مندی", shortName: "مندی", number: 23, pos: "مدافع چپ", row: 1, col: 85, rating: 7.3 },
      { id: "rma-6", name: "فدریکو والورده", shortName: "والورده", number: 8, pos: "هافبک میانی", row: 2, col: 22, captain: true, rating: 8.1 },
      { id: "rma-7", name: "اورلین شوامنی", shortName: "شوامنی", number: 14, pos: "هافبک دفاعی", row: 2, col: 50, rating: 7.5 },
      { id: "rma-8", name: "جود بلینگام", shortName: "بلینگام", number: 5, pos: "هافبک هجومی", row: 2, col: 78, rating: 8.2 },
      { id: "rma-9", name: "رودریگو گوئس", shortName: "رودریگو", number: 11, pos: "وینگر راست", row: 3, col: 20, rating: 7.8 },
      { id: "rma-10", name: "کیلیان امباپه", shortName: "امباپه", number: 9, pos: "مهاجم نوک", row: 3, col: 50, rating: 8.4 },
      { id: "rma-11", name: "وینیسیوس جونیور", shortName: "وینیسیوس", number: 7, pos: "وینگر چپ", row: 3, col: 80, rating: 8.5 }
    ],
    bench: [
      { id: "rma-b1", name: "آندری لونین", number: 13, pos: "دروازه‌بان" },
      { id: "rma-b2", name: "لوکا مودریچ", number: 10, pos: "هافبک" },
      { id: "rma-b3", name: "ادواردو کاماوینگا", number: 6, pos: "هافبک" },
      { id: "rma-b4", name: "آردا گولر", number: 15, pos: "هافبک هجومی" },
      { id: "rma-b5", name: "براهیم دیاز", number: 21, pos: "وینگر" }
    ]
  },
  barca: {
    formation: "۴-۲-۳-۱",
    coach: "هانسی فلیک",
    starters: [
      { id: "bar-1", name: "وویچک شزنی", shortName: "شزنی", number: 25, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.6 },
      { id: "bar-2", name: "ژول کنده", shortName: "کنده", number: 23, pos: "مدافع راست", row: 1, col: 15, rating: 7.7 },
      { id: "bar-3", name: "پائو کوبارسی", shortName: "کوبارسی", number: 2, pos: "مدافع میانی", row: 1, col: 38, rating: 7.8 },
      { id: "bar-4", name: "اینیگو مارتینز", shortName: "مارتینز", number: 5, pos: "مدافع میانی", row: 1, col: 62, rating: 7.6 },
      { id: "bar-5", name: "الخاندرو بالده", shortName: "بالده", number: 3, pos: "مدافع چپ", row: 1, col: 85, rating: 7.5 },
      { id: "bar-6", name: "پدری گونزالس", shortName: "پدری", number: 8, pos: "هافبک میانی", row: 2, col: 36, rating: 8.3 },
      { id: "bar-7", name: "مارک کاسادو", shortName: "کاسادو", number: 17, pos: "هافبک دفاعی", row: 2, col: 64, rating: 7.6 },
      { id: "bar-8", name: "لامین یامال", shortName: "یامال", number: 19, pos: "وینگر راست", row: 3, col: 18, rating: 8.5 },
      { id: "bar-9", name: "دنی اولمو", shortName: "اولمو", number: 20, pos: "هافبک هجومی", row: 3, col: 50, rating: 7.9 },
      { id: "bar-10", name: "رافینیا دیاز", shortName: "رافینیا", number: 11, pos: "وینگر چپ", row: 3, col: 82, captain: true, rating: 8.4 },
      { id: "bar-11", name: "روبرت لواندوفسکی", shortName: "لواندوفسکی", number: 9, pos: "مهاجم نوک", row: 4, col: 50, rating: 8.2 }
    ],
    bench: [
      { id: "bar-b1", name: "اینیاکی پنیا", number: 13, pos: "دروازه‌بان" },
      { id: "bar-b2", name: "رونالد آرائوخو", number: 4, pos: "مدافع" },
      { id: "bar-b3", name: "فرنکی دی‌یونگ", number: 21, pos: "هافبک" },
      { id: "bar-b4", name: "گاوی", number: 6, pos: "هافبک" },
      { id: "bar-b5", name: "فران تورس", number: 7, pos: "مهاجم" }
    ]
  },
  atletico: {
    formation: "۴-۴-۲",
    coach: "دیگو سیمئونه",
    starters: [
      { id: "atm-1", name: "یان اوبلاک", shortName: "اوبلاک", number: 13, pos: "دروازه‌بان", row: 0, col: 50, captain: true, rating: 7.8 },
      { id: "atm-2", name: "مارکوس یورنته", shortName: "یورنته", number: 14, pos: "مدافع راست", row: 1, col: 15, rating: 7.4 },
      { id: "atm-3", name: "خوزه ماریا خیمنز", shortName: "خیمنز", number: 2, pos: "مدافع میانی", row: 1, col: 38, rating: 7.6 },
      { id: "atm-4", name: "روبن لو نورمان", shortName: "لو نورمان", number: 24, pos: "مدافع میانی", row: 1, col: 62, rating: 7.4 },
      { id: "atm-5", name: "خاوی گالان", shortName: "گالان", number: 21, pos: "مدافع چپ", row: 1, col: 85, rating: 7.1 },
      { id: "atm-6", name: "جولیانو سیمئونه", shortName: "سیمئونه", number: 22, pos: "هافبک راست", row: 2, col: 18, rating: 7.3 },
      { id: "atm-7", name: "رودریگو دی‌پائول", shortName: "دی‌پائول", number: 5, pos: "هافبک میانی", row: 2, col: 40, rating: 7.7, yellow: true },
      { id: "atm-8", name: "پابلو باریوس", shortName: "باریوس", number: 8, pos: "هافبک میانی", row: 2, col: 62, rating: 7.5 },
      { id: "atm-9", name: "کانر گالاگر", shortName: "گالاگر", number: 4, pos: "هافبک چپ", row: 2, col: 84, rating: 7.2 },
      { id: "atm-10", name: "آنتوان گریزمان", shortName: "گریزمان", number: 7, pos: "مهاجم", row: 3, col: 36, rating: 7.9 },
      { id: "atm-11", name: "خولیان آلوارز", shortName: "آلوارز", number: 19, pos: "مهاجم", row: 3, col: 64, rating: 7.8 }
    ],
    bench: [
      { id: "atm-b1", name: "خوان موسو", number: 1, pos: "دروازه‌بان" },
      { id: "atm-b2", name: "کوکه", number: 6, pos: "هافبک" },
      { id: "atm-b3", name: "ساموئل لینو", number: 12, pos: "وینگر" },
      { id: "atm-b4", name: "الکساندر سورلوث", number: 9, pos: "مهاجم" }
    ]
  },
  bilbao: {
    formation: "۴-۲-۳-۱",
    coach: "ارنستو والورده",
    starters: [
      { id: "bil-1", name: "اونای سیمون", shortName: "سیمون", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.7 },
      { id: "bil-2", name: "اسکار دمارکوس", shortName: "دمارکوس", number: 18, pos: "مدافع راست", row: 1, col: 15, captain: true, rating: 7.2 },
      { id: "bil-3", name: "دنی ویویان", shortName: "ویویان", number: 3, pos: "مدافع میانی", row: 1, col: 38, rating: 7.5 },
      { id: "bil-4", name: "آیتور پاردس", shortName: "پاردس", number: 4, pos: "مدافع میانی", row: 1, col: 62, rating: 7.3 },
      { id: "bil-5", name: "یوری برچیچه", shortName: "برچیچه", number: 17, pos: "مدافع چپ", row: 1, col: 85, rating: 7.2 },
      { id: "bil-6", name: "میکل خاورگیسار", shortName: "خاورگیسار", number: 23, pos: "هافبک دفاعی", row: 2, col: 36, rating: 7.4 },
      { id: "bil-7", name: "اینیگو رویز", shortName: "رویز", number: 16, pos: "هافبک میانی", row: 2, col: 64, rating: 7.3 },
      { id: "bil-8", name: "اینیاکی ویلیامز", shortName: "ا. ویلیامز", number: 9, pos: "وینگر راست", row: 3, col: 18, rating: 7.7 },
      { id: "bil-9", name: "اوهیان سانست", shortName: "سانست", number: 8, pos: "هافبک هجومی", row: 3, col: 50, rating: 7.6 },
      { id: "bil-10", name: "نیکو ویلیامز", shortName: "ن. ویلیامز", number: 10, pos: "وینگر چپ", row: 3, col: 82, rating: 7.9 },
      { id: "bil-11", name: "گورکا گوروزتا", shortName: "گوروزتا", number: 12, pos: "مهاجم نوک", row: 4, col: 50, rating: 7.1 }
    ],
    bench: [
      { id: "bil-b1", name: "خولن آگیرزابالا", number: 13, pos: "دروازه‌بان" },
      { id: "bil-b2", name: "یرای آلوارز", number: 5, pos: "مدافع" },
      { id: "bil-b3", name: "الکس برنگر", number: 7, pos: "وینگر" },
      { id: "bil-b4", name: "آندونی گوروسابل", number: 2, pos: "مدافع" }
    ]
  },
  city: {
    formation: "۴-۲-۳-۱",
    coach: "پپ گواردیولا",
    starters: [
      { id: "mci-1", name: "ادرسون مورائس", shortName: "ادرسون", number: 31, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.4 },
      { id: "mci-2", name: "ریکو لوئیس", shortName: "لوئیس", number: 82, pos: "مدافع راست", row: 1, col: 15, rating: 7.3 },
      { id: "mci-3", name: "روبن دیاز", shortName: "دیاز", number: 3, pos: "مدافع میانی", row: 1, col: 38, captain: true, rating: 7.7 },
      { id: "mci-4", name: "مانوئل آکانجی", shortName: "آکانجی", number: 25, pos: "مدافع میانی", row: 1, col: 62, rating: 7.5 },
      { id: "mci-5", name: "یوشکو گواردیول", shortName: "گواردیول", number: 24, pos: "مدافع چپ", row: 1, col: 85, rating: 7.6 },
      { id: "mci-6", name: "متئو کواچیچ", shortName: "کواچیچ", number: 8, pos: "هافبک دفاعی", row: 2, col: 36, rating: 7.6 },
      { id: "mci-7", name: "برناردو سیلوا", shortName: "سیلوا", number: 20, pos: "هافبک میانی", row: 2, col: 64, rating: 7.9 },
      { id: "mci-8", name: "ساوینیو", shortName: "ساوینیو", number: 26, pos: "وینگر راست", row: 3, col: 18, rating: 7.7 },
      { id: "mci-9", name: "فیل فودن", shortName: "فودن", number: 47, pos: "هافبک هجومی", row: 3, col: 50, rating: 8.7 },
      { id: "mci-10", name: "ژرمی دوکو", shortName: "دوکو", number: 11, pos: "وینگر چپ", row: 3, col: 82, rating: 7.5 },
      { id: "mci-11", name: "ارلینگ هالند", shortName: "هالند", number: 9, pos: "مهاجم نوک", row: 4, col: 50, rating: 8.5 }
    ],
    bench: [
      { id: "mci-b1", name: "اشتفان اورتگا", number: 18, pos: "دروازه‌بان" },
      { id: "mci-b2", name: "جان استونز", number: 5, pos: "مدافع" },
      { id: "mci-b3", name: "کوین دی‌بروینه", number: 17, pos: "هافبک هجومی" },
      { id: "mci-b4", name: "ایلکای گوندوگان", number: 19, pos: "هافبک" },
      { id: "mci-b5", name: "جک گریلیش", number: 10, pos: "وینگر" }
    ]
  },
  arsenal: {
    formation: "۴-۳-۳",
    coach: "میکل آرتتا",
    starters: [
      { id: "ars-1", name: "داوید رایا", shortName: "رایا", number: 22, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.5 },
      { id: "ars-2", name: "یورین تیمبر", shortName: "تیمبر", number: 12, pos: "مدافع راست", row: 1, col: 15, rating: 7.3 },
      { id: "ars-3", name: "ویلیام سالیبا", shortName: "سالیبا", number: 2, pos: "مدافع میانی", row: 1, col: 38, rating: 7.6 },
      { id: "ars-4", name: "گابریل ماگالاش", shortName: "گابریل", number: 6, pos: "مدافع میانی", row: 1, col: 62, rating: 7.4, yellow: true },
      { id: "ars-5", name: "ریکاردو کالافیوری", shortName: "کالافیوری", number: 33, pos: "مدافع چپ", row: 1, col: 85, rating: 7.1 },
      { id: "ars-6", name: "مارتین اودگارد", shortName: "اودگارد", number: 8, pos: "هافبک راست", row: 2, col: 22, captain: true, rating: 7.8 },
      { id: "ars-7", name: "توماس پارتی", shortName: "پارتی", number: 5, pos: "هافبک دفاعی", row: 2, col: 50, rating: 7.2 },
      { id: "ars-8", name: "دکلان رایس", shortName: "رایس", number: 41, pos: "هافبک چپ", row: 2, col: 78, rating: 7.7 },
      { id: "ars-9", name: "بوکایو ساکا", shortName: "ساکا", number: 7, pos: "وینگر راست", row: 3, col: 20, rating: 8.3 },
      { id: "ars-10", name: "کای هاورتز", shortName: "هاورتز", number: 29, pos: "مهاجم نوک", row: 3, col: 50, rating: 7.2 },
      { id: "ars-11", name: "گابریل مارتینلی", shortName: "مارتینلی", number: 11, pos: "وینگر چپ", row: 3, col: 80, rating: 7.4 }
    ],
    bench: [
      { id: "ars-b1", name: "نتو", number: 32, pos: "دروازه‌بان" },
      { id: "ars-b2", name: "یاکوب کیویور", number: 15, pos: "مدافع" },
      { id: "ars-b3", name: "میکل مرینو", number: 23, pos: "هافبک" },
      { id: "ars-b4", name: "لئاندرو تروسار", number: 19, pos: "وینگر" },
      { id: "ars-b5", name: "گابریل ژسوس", number: 9, pos: "مهاجم" }
    ]
  },
  liverpool: {
    formation: "۴-۲-۳-۱",
    coach: "آرنه اسلوت",
    starters: [
      { id: "liv-1", name: "آلیسون بکر", shortName: "آلیسون", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.9 },
      { id: "liv-2", name: "ترنت الکساندر-آرنولد", shortName: "آرنولد", number: 66, pos: "مدافع راست", row: 1, col: 15, rating: 7.8 },
      { id: "liv-3", name: "ابراهیما کوناته", shortName: "کوناته", number: 5, pos: "مدافع میانی", row: 1, col: 38, rating: 7.7 },
      { id: "liv-4", name: "ویرجیل فن‌دایک", shortName: "فن‌دایک", number: 4, pos: "مدافع میانی", row: 1, col: 62, captain: true, rating: 8.1 },
      { id: "liv-5", name: "اندرو رابرتسون", shortName: "رابرتسون", number: 26, pos: "مدافع چپ", row: 1, col: 85, rating: 7.5 },
      { id: "liv-6", name: "رایان گراونبرخ", shortName: "گراونبرخ", number: 38, pos: "هافبک دفاعی", row: 2, col: 36, rating: 8.0 },
      { id: "liv-7", name: "الکسیس مک‌آلیستر", shortName: "مک‌آلیستر", number: 10, pos: "هافبک میانی", row: 2, col: 64, rating: 7.8 },
      { id: "liv-8", name: "محمد صلاح", shortName: "صلاح", number: 11, pos: "وینگر راست", row: 3, col: 18, rating: 8.6 },
      { id: "liv-9", name: "دومینیک سوبوسلای", shortName: "سوبوسلای", number: 8, pos: "هافبک هجومی", row: 3, col: 50, rating: 7.7 },
      { id: "liv-10", name: "کودی خاکپو", shortName: "خاکپو", number: 18, pos: "وینگر چپ", row: 3, col: 82, rating: 7.9 },
      { id: "liv-11", name: "لوئیس دیاز", shortName: "دیاز", number: 7, pos: "مهاجم نوک", row: 4, col: 50, rating: 8.0 }
    ],
    bench: [
      { id: "liv-b1", name: "کائویمین کلهر", number: 62, pos: "دروازه‌بان" },
      { id: "liv-b2", name: "جو گومز", number: 2, pos: "مدافع" },
      { id: "liv-b3", name: "کرتیس جونز", number: 17, pos: "هافبک" },
      { id: "liv-b4", name: "داروین نونیز", number: 9, pos: "مهاجم" },
      { id: "liv-b5", name: "دیوگو ژوتا", number: 20, pos: "مهاجم" }
    ]
  },
  chelsea: {
    formation: "۴-۲-۳-۱",
    coach: "انزو مارسکا",
    starters: [
      { id: "che-1", name: "روبرت سانچز", shortName: "سانچز", number: 1, pos: "دروازه‌بان", row: 0, col: 50, rating: 7.3 },
      { id: "che-2", name: "مالو گوستو", shortName: "گوستو", number: 27, pos: "مدافع راست", row: 1, col: 15, rating: 7.4 },
      { id: "che-3", name: "وسلی فوفانا", shortName: "فوفانا", number: 29, pos: "مدافع میانی", row: 1, col: 38, rating: 7.4 },
      { id: "che-4", name: "لوی کولویل", shortName: "کولویل", number: 6, pos: "مدافع میانی", row: 1, col: 62, rating: 7.5 },
      { id: "che-5", name: "مارک کوکوریا", shortName: "کوکوریا", number: 3, pos: "مدافع چپ", row: 1, col: 85, rating: 7.5 },
      { id: "che-6", name: "مویسس کایسدو", shortName: "کایسدو", number: 25, pos: "هافبک دفاعی", row: 2, col: 36, rating: 8.0 },
      { id: "che-7", name: "انزو فرناندز", shortName: "فرناندز", number: 8, pos: "هافبک میانی", row: 2, col: 64, captain: true, rating: 7.7 },
      { id: "che-8", name: "نونی مادوئکه", shortName: "مادوئکه", number: 11, pos: "وینگر راست", row: 3, col: 18, rating: 7.6 },
      { id: "che-9", name: "کول پالمر", shortName: "پالمر", number: 20, pos: "هافبک هجومی", row: 3, col: 50, rating: 8.5 },
      { id: "che-10", name: "پدرو نتو", shortName: "نتو", number: 7, pos: "وینگر چپ", row: 3, col: 82, rating: 7.7 },
      { id: "che-11", name: "نیکلاس جکسون", shortName: "جکسون", number: 15, pos: "مهاجم نوک", row: 4, col: 50, rating: 7.8 }
    ],
    bench: [
      { id: "che-b1", name: "فیلیپ یورگنسن", number: 12, pos: "دروازه‌بان" },
      { id: "che-b2", name: "توسین آدارابیویو", number: 4, pos: "مدافع" },
      { id: "che-b3", name: "رومئو لاویا", number: 45, pos: "هافبک" },
      { id: "che-b4", name: "جیدون سانچو", number: 19, pos: "وینگر" },
      { id: "che-b5", name: "کریستوفر انکونکو", number: 18, pos: "مهاجم" }
    ]
  }
};

// Recent 5 matches per team (index 0 = oldest, index 4 = most recent)
const teamRecentForm = {
  persepolis: [
    { res: "W", opp: "ذوب‌آهن", score: "۲-۰", home: true, date: "۱۸ آبان", comp: "لیگ برتر" },
    { res: "D", opp: "تراکتور", score: "۱-۱", home: false, date: "۲۵ آبان", comp: "لیگ برتر" },
    { res: "W", opp: "فولاد خوزستان", score: "۲-۱", home: true, date: "۳ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "ملوان", score: "۱-۰", home: false, date: "۱۱ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "گل‌گهر", score: "۳-۱", home: true, date: "۱۸ آذر", comp: "لیگ برتر" }
  ],
  sepahan: [
    { res: "W", opp: "ملوان", score: "۲-۰", home: true, date: "۱۷ آبان", comp: "لیگ برتر" },
    { res: "W", opp: "گل‌گهر", score: "۱-۰", home: false, date: "۲۴ آبان", comp: "لیگ برتر" },
    { res: "L", opp: "تراکتور", score: "۱-۲", home: false, date: "۲ آذر", comp: "لیگ برتر" },
    { res: "D", opp: "استقلال", score: "۱-۱", home: true, date: "۱۰ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "ذوب‌آهن", score: "۳-۰", home: true, date: "۱۷ آذر", comp: "لیگ برتر" }
  ],
  esteghlal: [
    { res: "L", opp: "تراکتور", score: "۰-۲", home: true, date: "۱۶ آبان", comp: "لیگ برتر" },
    { res: "D", opp: "فولاد", score: "۱-۱", home: false, date: "۲۴ آبان", comp: "لیگ برتر" },
    { res: "W", opp: "مس رفسنجان", score: "۲-۰", home: true, date: "۲ آذر", comp: "لیگ برتر" },
    { res: "D", opp: "سپاهان", score: "۱-۱", home: false, date: "۱۰ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "نساجی", score: "۱-۰", home: true, date: "۱۷ آذر", comp: "جام حذفی" }
  ],
  tractor: [
    { res: "W", opp: "استقلال", score: "۲-۰", home: false, date: "۱۶ آبان", comp: "لیگ برتر" },
    { res: "D", opp: "پرسپولیس", score: "۱-۱", home: true, date: "۲۵ آبان", comp: "لیگ برتر" },
    { res: "W", opp: "سپاهان", score: "۲-۱", home: true, date: "۲ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "ذوب‌آهن", score: "۳-۱", home: false, date: "۱۱ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "گل‌گهر", score: "۲-۰", home: true, date: "۱۸ آذر", comp: "جام حذفی" }
  ],
  malavan: [
    { res: "L", opp: "سپاهان", score: "۰-۲", home: false, date: "۱۷ آبان", comp: "لیگ برتر" },
    { res: "W", opp: "ذوب‌آهن", score: "۲-۱", home: true, date: "۲۴ آبان", comp: "لیگ برتر" },
    { res: "D", opp: "گل‌گهر", score: "۰-۰", home: false, date: "۳ آذر", comp: "لیگ برتر" },
    { res: "L", opp: "پرسپولیس", score: "۰-۱", home: true, date: "۱۱ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "آلومینیوم", score: "۲-۰", home: true, date: "۱۸ آذر", comp: "لیگ برتر" }
  ],
  foolad: [
    { res: "W", opp: "گل‌گهر", score: "۱-۰", home: true, date: "۱۶ آبان", comp: "لیگ برتر" },
    { res: "D", opp: "استقلال", score: "۱-۱", home: true, date: "۲۴ آبان", comp: "لیگ برتر" },
    { res: "L", opp: "پرسپولیس", score: "۱-۲", home: false, date: "۳ آذر", comp: "لیگ برتر" },
    { res: "W", opp: "ذوب‌آهن", score: "۲-۰", home: true, date: "۱۱ آذر", comp: "لیگ برتر" },
    { res: "D", opp: "خیبر خرم‌آباد", score: "۱-۱", home: false, date: "۱۷ آذر", comp: "لیگ برتر" }
  ],
  real: [
    { res: "W", opp: "اوساسونا", score: "۴-۰", home: true, date: "۱۸ آبان", comp: "لالیگا" },
    { res: "W", opp: "لگانس", score: "۳-۰", home: false, date: "۲۶ آبان", comp: "لالیگا" },
    { res: "L", opp: "بیلبائو", score: "۱-۲", home: false, date: "۴ آذر", comp: "لالیگا" },
    { res: "W", opp: "خیرونا", score: "۳-۰", home: false, date: "۱۱ آذر", comp: "لالیگا" },
    { res: "D", opp: "رایو وایکانو", score: "۲-۲", home: false, date: "۱۸ آذر", comp: "لالیگا" }
  ],
  barca: [
    { res: "W", opp: "اسپانیول", score: "۳-۱", home: true, date: "۱۸ آبان", comp: "لالیگا" },
    { res: "L", opp: "سوسیداد", score: "۰-۱", home: false, date: "۲۵ آبان", comp: "لالیگا" },
    { res: "D", opp: "سلتاویگو", score: "۲-۲", home: false, date: "۳ آذر", comp: "لالیگا" },
    { res: "W", opp: "مایورکا", score: "۵-۱", home: false, date: "۱۰ آذر", comp: "لالیگا" },
    { res: "W", opp: "رئال بتیس", score: "۳-۱", home: true, date: "۱۷ آذر", comp: "لالیگا" }
  ],
  atletico: [
    { res: "W", opp: "مایورکا", score: "۱-۰", home: false, date: "۱۸ آبان", comp: "لالیگا" },
    { res: "W", opp: "آلاوس", score: "۲-۱", home: true, date: "۲۶ آبان", comp: "لالیگا" },
    { res: "W", opp: "وایادولید", score: "۵-۰", home: false, date: "۴ آذر", comp: "لالیگا" },
    { res: "W", opp: "سویا", score: "۴-۳", home: true, date: "۱۲ آذر", comp: "لالیگا" },
    { res: "W", opp: "ختافه", score: "۱-۰", home: true, date: "۱۸ آذر", comp: "لالیگا" }
  ],
  bilbao: [
    { res: "D", opp: "بتیس", score: "۱-۱", home: true, date: "۱۷ آبان", comp: "لالیگا" },
    { res: "W", opp: "سوسیداد", score: "۱-۰", home: true, date: "۲۵ آبان", comp: "لالیگا" },
    { res: "W", opp: "رئال مادرید", score: "۲-۱", home: true, date: "۴ آذر", comp: "لالیگا" },
    { res: "W", opp: "ویارئال", score: "۲-۰", home: true, date: "۱۱ آذر", comp: "لالیگا" },
    { res: "D", opp: "آلاوس", score: "۱-۱", home: false, date: "۱۸ آذر", comp: "لالیگا" }
  ],
  city: [
    { res: "L", opp: "تاتنهام", score: "۰-۲", home: true, date: "۱۸ آبان", comp: "لیگ برتر انگلیس" },
    { res: "D", opp: "کریستال پالاس", score: "۲-۲", home: false, date: "۲۶ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "ناتینگهام فارست", score: "۳-۰", home: true, date: "۴ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "وستهم", score: "۳-۱", home: true, date: "۱۱ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "لستر سیتی", score: "۲-۰", home: false, date: "۱۸ آذر", comp: "لیگ برتر انگلیس" }
  ],
  arsenal: [
    { res: "D", opp: "چلسی", score: "۱-۱", home: false, date: "۱۸ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "ناتینگهام فارست", score: "۳-۰", home: true, date: "۲۵ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "وستهم", score: "۵-۲", home: false, date: "۳ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "منچستر یونایتد", score: "۲-۰", home: true, date: "۱۱ آذر", comp: "لیگ برتر انگلیس" },
    { res: "D", opp: "فولام", score: "۱-۱", home: false, date: "۱۸ آذر", comp: "لیگ برتر انگلیس" }
  ],
  liverpool: [
    { res: "W", opp: "استون ویلا", score: "۲-۰", home: true, date: "۱۸ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "ساوتهمپتون", score: "۳-۲", home: false, date: "۲۶ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "منچستر سیتی", score: "۲-۰", home: true, date: "۴ آذر", comp: "لیگ برتر انگلیس" },
    { res: "D", opp: "نیوکاسل", score: "۳-۳", home: false, date: "۱۱ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "تاتنهام", score: "۴-۲", home: false, date: "۱۸ آذر", comp: "لیگ برتر انگلیس" }
  ],
  chelsea: [
    { res: "D", opp: "آرسنال", score: "۱-۱", home: true, date: "۱۸ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "لستر سیتی", score: "۲-۱", home: false, date: "۲۵ آبان", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "استون ویلا", score: "۳-۰", home: true, date: "۳ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "تاتنهام", score: "۴-۳", home: false, date: "۱۱ آذر", comp: "لیگ برتر انگلیس" },
    { res: "W", opp: "برنتفورد", score: "۲-۱", home: true, date: "۱۸ آذر", comp: "لیگ برتر انگلیس" }
  ]
};

const h2hByKey = {
  "prs-sep": {
    summary: { homeWins: 4, draws: 3, awayWins: 3, homeGoals: 13, awayGoals: 11 },
    meetings: [
      { id: "h1", date: "۲۵ دی ۱۴۰۳", comp: "سوپرجام ایران", homeKey: "sepahan", awayKey: "persepolis", homeScore: 1, awayScore: 0 },
      { id: "h2", date: "۲۶ آذر ۱۴۰۳", comp: "لیگ برتر ایران", homeKey: "sepahan", awayKey: "persepolis", homeScore: 2, awayScore: 1 },
      { id: "h3", date: "۱۲ اردیبهشت ۱۴۰۳", comp: "لیگ برتر ایران", homeKey: "persepolis", awayKey: "sepahan", homeScore: 0, awayScore: 0 },
      { id: "h4", date: "۲۱ آبان ۱۴۰۲", comp: "لیگ برتر ایران", homeKey: "sepahan", awayKey: "persepolis", homeScore: 1, awayScore: 0 },
      { id: "h5", date: "۲۰ اسفند ۱۴۰۱", comp: "لیگ برتر ایران", homeKey: "persepolis", awayKey: "sepahan", homeScore: 2, awayScore: 1 }
    ]
  },
  "est-tra-cup": {
    summary: { homeWins: 5, draws: 2, awayWins: 3, homeGoals: 14, awayGoals: 10 },
    meetings: [
      { id: "et1", date: "۱۰ آبان ۱۴۰۳", comp: "لیگ برتر ایران", homeKey: "esteghlal", awayKey: "tractor", homeScore: 0, awayScore: 2 },
      { id: "et2", date: "۱۲ اردیبهشت ۱۴۰۳", comp: "لیگ برتر ایران", homeKey: "tractor", awayKey: "esteghlal", homeScore: 0, awayScore: 0 },
      { id: "et3", date: "۲۰ آبان ۱۴۰۲", comp: "لیگ برتر ایران", homeKey: "esteghlal", awayKey: "tractor", homeScore: 2, awayScore: 0 },
      { id: "et4", date: "۲۸ اردیبهشت ۱۴۰۲", comp: "لیگ برتر ایران", homeKey: "esteghlal", awayKey: "tractor", homeScore: 7, awayScore: 1 },
      { id: "et5", date: "۲۲ دی ۱۴۰۱", comp: "جام حذفی ایران", homeKey: "esteghlal", awayKey: "tractor", homeScore: 2, awayScore: 1 }
    ]
  },
  "mal-foo": {
    summary: { homeWins: 3, draws: 4, awayWins: 3, homeGoals: 11, awayGoals: 12 },
    meetings: [
      { id: "mf1", date: "۳ اردیبهشت ۱۴۰۳", comp: "لیگ برتر ایران", homeKey: "foolad", awayKey: "malavan", homeScore: 1, awayScore: 1 },
      { id: "mf2", date: "۱۷ آبان ۱۴۰۲", comp: "لیگ برتر ایران", homeKey: "malavan", awayKey: "foolad", homeScore: 4, awayScore: 0 },
      { id: "mf3", date: "۲۴ فروردین ۱۴۰۲", comp: "لیگ برتر ایران", homeKey: "malavan", awayKey: "foolad", homeScore: 3, awayScore: 1 },
      { id: "mf4", date: "۲۸ مهر ۱۴۰۱", comp: "لیگ برتر ایران", homeKey: "foolad", awayKey: "malavan", homeScore: 1, awayScore: 0 },
      { id: "mf5", date: "۱۴ بهمن ۱۴۰۰", comp: "جام حذفی ایران", homeKey: "foolad", awayKey: "malavan", homeScore: 2, awayScore: 1 }
    ]
  },
  "rma-bar": {
    summary: { homeWins: 5, draws: 1, awayWins: 4, homeGoals: 18, awayGoals: 17 },
    meetings: [
      { id: "rb1", date: "۵ آبان ۱۴۰۳", comp: "لالیگا اسپانیا", homeKey: "real", awayKey: "barca", homeScore: 0, awayScore: 4 },
      { id: "rb2", date: "۲ اردیبهشت ۱۴۰۳", comp: "لالیگا اسپانیا", homeKey: "real", awayKey: "barca", homeScore: 3, awayScore: 2 },
      { id: "rb3", date: "۲۴ دی ۱۴۰۲", comp: "سوپرجام اسپانیا", homeKey: "real", awayKey: "barca", homeScore: 4, awayScore: 1 },
      { id: "rb4", date: "۶ آبان ۱۴۰۲", comp: "لالیگا اسپانیا", homeKey: "barca", awayKey: "real", homeScore: 1, awayScore: 2 },
      { id: "rb5", date: "۱۶ فروردین ۱۴۰۲", comp: "کوپا دل‌ری", homeKey: "barca", awayKey: "real", homeScore: 0, awayScore: 4 }
    ]
  },
  "atm-bil": {
    summary: { homeWins: 5, draws: 2, awayWins: 3, homeGoals: 13, awayGoals: 9 },
    meetings: [
      { id: "ab1", date: "۱۰ شهریور ۱۴۰۳", comp: "لالیگا اسپانیا", homeKey: "bilbao", awayKey: "atletico", homeScore: 0, awayScore: 1 },
      { id: "ab2", date: "۸ اردیبهشت ۱۴۰۳", comp: "لالیگا اسپانیا", homeKey: "atletico", awayKey: "bilbao", homeScore: 3, awayScore: 1 },
      { id: "ab3", date: "۱۰ اسفند ۱۴۰۲", comp: "کوپا دل‌ری", homeKey: "bilbao", awayKey: "atletico", homeScore: 3, awayScore: 0 },
      { id: "ab4", date: "۱۸ بهمن ۱۴۰۲", comp: "کوپا دل‌ری", homeKey: "atletico", awayKey: "bilbao", homeScore: 0, awayScore: 1 },
      { id: "ab5", date: "۲۵ آذر ۱۴۰۲", comp: "لالیگا اسپانیا", homeKey: "bilbao", awayKey: "atletico", homeScore: 2, awayScore: 0 }
    ]
  },
  "mci-ars": {
    summary: { homeWins: 5, draws: 3, awayWins: 2, homeGoals: 16, awayGoals: 10 },
    meetings: [
      { id: "ma1", date: "۱ مهر ۱۴۰۳", comp: "لیگ برتر انگلیس", homeKey: "city", awayKey: "arsenal", homeScore: 2, awayScore: 2 },
      { id: "ma2", date: "۱۲ فروردین ۱۴۰۳", comp: "لیگ برتر انگلیس", homeKey: "city", awayKey: "arsenal", homeScore: 0, awayScore: 0 },
      { id: "ma3", date: "۱۶ مهر ۱۴۰۲", comp: "لیگ برتر انگلیس", homeKey: "arsenal", awayKey: "city", homeScore: 1, awayScore: 0 },
      { id: "ma4", date: "۱۵ مرداد ۱۴۰۲", comp: "جام خیریه", homeKey: "arsenal", awayKey: "city", homeScore: 1, awayScore: 1 },
      { id: "ma5", date: "۶ اردیبهشت ۱۴۰۲", comp: "لیگ برتر انگلیس", homeKey: "city", awayKey: "arsenal", homeScore: 4, awayScore: 1 }
    ]
  },
  "liv-che": {
    summary: { homeWins: 4, draws: 5, awayWins: 1, homeGoals: 14, awayGoals: 9 },
    meetings: [
      { id: "lc1", date: "۲۹ مهر ۱۴۰۳", comp: "لیگ برتر انگلیس", homeKey: "liverpool", awayKey: "chelsea", homeScore: 2, awayScore: 1 },
      { id: "lc2", date: "۶ اسفند ۱۴۰۲", comp: "فینال جام اتحادیه", homeKey: "chelsea", awayKey: "liverpool", homeScore: 0, awayScore: 1 },
      { id: "lc3", date: "۱۱ بهمن ۱۴۰۲", comp: "لیگ برتر انگلیس", homeKey: "liverpool", awayKey: "chelsea", homeScore: 4, awayScore: 1 },
      { id: "lc4", date: "۲۲ مرداد ۱۴۰۲", comp: "لیگ برتر انگلیس", homeKey: "chelsea", awayKey: "liverpool", homeScore: 1, awayScore: 1 },
      { id: "lc5", date: "۱۵ فروردین ۱۴۰۲", comp: "لیگ برتر انگلیس", homeKey: "chelsea", awayKey: "liverpool", homeScore: 0, awayScore: 0 }
    ]
  }
};

function buildFallbackSquad(teamKey) {
  const teamName = teams[teamKey]?.[0] || "تیم";
  const template = [
    ["دروازه‌بان اول", "دروازه‌بان", 1, 0, 50],
    ["مدافع راست", "مدافع راست", 2, 1, 15],
    ["مدافع میانی راست", "مدافع میانی", 4, 1, 38],
    ["مدافع میانی چپ", "مدافع میانی", 5, 1, 62],
    ["مدافع چپ", "مدافع چپ", 3, 1, 85],
    ["هافبک دفاعی", "هافبک دفاعی", 6, 2, 35],
    ["هافبک میانی", "هافبک میانی", 8, 2, 65],
    ["وینگر راست", "وینگر راست", 7, 3, 18],
    ["هافبک هجومی", "هافبک هجومی", 10, 3, 50],
    ["وینگر چپ", "وینگر چپ", 11, 3, 82],
    ["مهاجم نوک", "مهاجم نوک", 9, 4, 50]
  ];
  return {
    formation: "۴-۲-۳-۱",
    coach: `سرمربی ${teamName}`,
    starters: template.map(([name, pos, number, row, col], idx) => ({
      id: `${teamKey}-${idx + 1}`,
      name,
      shortName: name.split(" ").slice(-1)[0],
      number,
      pos,
      row,
      col,
      captain: number === 10,
      rating: 7.2
    })),
    bench: [
      { id: `${teamKey}-b1`, name: "دروازه‌بان ذخیره", number: 22, pos: "دروازه‌بان" },
      { id: `${teamKey}-b2`, name: "مدافع ذخیره", number: 15, pos: "مدافع" },
      { id: `${teamKey}-b3`, name: "هافبک ذخیره", number: 14, pos: "هافبک" },
      { id: `${teamKey}-b4`, name: "مهاجم ذخیره", number: 19, pos: "مهاجم" }
    ]
  };
}

function enrichLineupSide(teamKey, side, scorers, isScheduled) {
  const squad = teamSquads[teamKey] || buildFallbackSquad(teamKey);
  const sideScorers = (scorers || []).filter((s) => s.side === side);

  const starters = squad.starters.map((p) => {
    const goals = sideScorers.filter(
      (s) => s.player === p.name || s.player.includes(p.shortName)
    ).length;
    return {
      ...p,
      side,
      goals,
      assist: isScheduled ? 0 : p.assist || 0,
      yellow: isScheduled ? false : Boolean(p.yellow),
      baseRating: p.rating,
      rating: isScheduled ? null : p.rating
    };
  });

  return {
    formation: squad.formation,
    coach: squad.coach,
    starters,
    bench: squad.bench
  };
}

function buildMotmSeeds(homeLineup, awayLineup, isScheduled) {
  const votes = {};
  if (!homeLineup || !awayLineup) return { votes, featuredIds: [] };

  const sortSide = (list) =>
    [...list].sort((a, b) => {
      if (b.goals !== a.goals) return b.goals - a.goals;
      return (b.baseRating || 7.5) - (a.baseRating || 7.5);
    });

  const topHome = sortSide(homeLineup.starters).slice(0, 2);
  const topAway = sortSide(awayLineup.starters).slice(0, 2);
  const featured = [topHome[0], topAway[0], topHome[1], topAway[1]].filter(Boolean);
  featured.sort((a, b) => {
    if (b.goals !== a.goals) return b.goals - a.goals;
    return (b.baseRating || 7.5) - (a.baseRating || 7.5);
  });

  const baseCounts = isScheduled ? [640, 560, 410, 310] : [920, 680, 450, 310];
  featured.forEach((p, idx) => {
    votes[p.id] = baseCounts[idx] || 180;
  });
  return {
    votes,
    featuredIds: featured.map((p) => p.id)
  };
}

function buildH2H(key, homeKey, awayKey) {
  const raw = h2hByKey[key];
  if (!raw) {
    return {
      summary: { homeWins: 3, draws: 3, awayWins: 2, homeGoals: 9, awayGoals: 7 },
      meetings: []
    };
  }
  return {
    summary: raw.summary,
    meetings: raw.meetings.map((m) => ({
      ...m,
      homeName: teams[m.homeKey]?.[0] || m.homeKey,
      awayName: teams[m.awayKey]?.[0] || m.awayKey
    }))
  };
}

const compMap = Object.fromEntries(competitions.map((c) => [c.slug, c.name]));

function buildMatch(item, day, overrides = {}) {
  const home = teams[item.homeKey];
  const away = teams[item.awayKey];
  const compName = compMap[item.competition] || "";
  const status = overrides.status ?? item.status;
  const scorers = overrides.scorers !== undefined ? overrides.scorers : item.scorers;
  const isScheduled = status === "scheduled";
  const defaultNews = makeDefaultNews(home[0], away[0], compName, item.round, item.broadcast);

  const homeLineup = enrichLineupSide(item.homeKey, "home", scorers, isScheduled);
  const awayLineup = enrichLineupSide(item.awayKey, "away", scorers, isScheduled);
  const motm = buildMotmSeeds(homeLineup, awayLineup, isScheduled);

  return {
    id: `${day}_${item.key}`,
    key: item.key,
    competition: item.competition,
    matchType: item.matchType || "league",
    status,
    homeScore: overrides.homeScore !== undefined ? overrides.homeScore : item.homeScore,
    awayScore: overrides.awayScore !== undefined ? overrides.awayScore : item.awayScore,
    kickoff: `${day}T${item.time}:00+03:30`,
    round: item.round,
    venue: item.venue,
    broadcast: item.broadcast,
    featured: Boolean(overrides.featured ?? item.featured),
    scorers,
    stats: overrides.stats !== undefined ? overrides.stats : item.stats,
    poll: item.poll,
    lineups: {
      confirmed: !isScheduled,
      home: homeLineup,
      away: awayLineup
    },
    motm,
    recentForm: {
      home: teamRecentForm[item.homeKey] || [],
      away: teamRecentForm[item.awayKey] || []
    },
    h2h: buildH2H(item.key, item.homeKey, item.awayKey),
    defaultNews,
    seedComments: item.comments || [],
    relatedArticles: [defaultNews, ...(item.relatedArticles || [])],
    home: { key: item.homeKey, name: home[0], color: home[1], colorDark: home[2], initial: home[3] },
    away: { key: item.awayKey, name: away[0], color: away[1], colorDark: away[2], initial: away[3] }
  };
}

export function getFixtures(day, today) {
  if (day === today) {
    return richFixtures.map((item) => buildMatch(item, day));
  }
  if (day === shiftDay(today, 1)) {
    return richFixtures
      .filter((_, i) => i % 2 === 0)
      .map((item, idx) =>
        buildMatch(item, day, {
          status: "scheduled",
          homeScore: null,
          awayScore: null,
          scorers: [],
          stats: null,
          featured: idx === 0
        })
      );
  }
  if (day === shiftDay(today, -1)) {
    return richFixtures.slice(1, 5).map((item, idx) =>
      buildMatch(item, day, {
        status: "finished",
        homeScore: idx === 1 ? 2 : idx === 2 ? 0 : 1,
        awayScore: idx === 1 ? 2 : idx === 2 ? 0 : 0,
        scorers:
          idx === 2
            ? []
            : item.scorers.length
              ? item.scorers
              : [{ side: "home", player: teamSquads[item.homeKey]?.starters?.[9]?.name || "مهاجم میزبان", note: null }],
        stats: item.stats || {
          possession: [53, 47],
          shots: [11, 9],
          shotsOnTarget: [4, 3],
          corners: [5, 4],
          fouls: [12, 11]
        },
        featured: idx === 0
      })
    );
  }
  if (day === shiftDay(today, 2)) {
    return [richFixtures[0], richFixtures[3], richFixtures[6]].map((item, idx) =>
      buildMatch(item, day, {
        status: "scheduled",
        homeScore: null,
        awayScore: null,
        scorers: [],
        stats: null,
        featured: idx === 0
      })
    );
  }
  return [];
}
