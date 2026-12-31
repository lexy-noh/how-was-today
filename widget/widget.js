// How was today?: one emoji a day, the whole year as a grid of day cells.
const PRESETS = ["🙂", "😢", "😡", "🥰", "🤕"];   // the 5 keys beside the menu, until the person changes them in the menu
// The emojis of the picker, by kind. The setting "Emoji choices" takes any other.
const SETS = [
  ["Faces", "😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😗😚😙😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬🤥😌😔😪🤤😴😷🤒🤕🤢🤮🤧🥵🥶🥴😵🤯🤠🥳😎🤓🧐😕😟🙁😮😯😲😳🥺😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀💩🤡👻👽🤖😺😸😹😻😼😽🙀😿😾"],
  ["Hearts", "❤️🧡💛💚💙💜🖤🤍🤎💔💕💞💓💗💖💘💝💯💢💥💫💦💤👋🤚✋🖖👌🤏✌️🤞🤟🤘🤙👈👉👆👇👍👎✊👊🤛🤜👏🙌👐🤲🤝🙏💪🧠👀👶🧒👦👧🧑👨👩🧓👴👵"],
  ["Animals", "🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🙈🙉🙊🐔🐧🐦🐤🦆🦅🦉🦇🐺🐗🐴🦄🐝🐛🦋🐌🐞🐜🐢🐍🦎🐙🦑🦀🐠🐟🐬🐳🦈🐊🐘🦒🐪🐎🐖🐑🐕🐈🐓🦃🐇🌵🎄🌲🌳🌴🌱🌿🍀🍁🍂🍃🌷🌹🌺🌸🌼🌻"],
  ["Weather", "☀️🌤️⛅🌥️☁️🌦️🌧️⛈️🌩️🌨️❄️☃️⛄🌬️💨🌪️🌫️🌈☔⚡🔥💧🌊🌙🌛🌝🌞⭐🌟✨☄️🌍🌋"],
  ["Food", "🍏🍎🍐🍊🍋🍌🍉🍇🍓🍈🍒🍑🥭🍍🥥🥝🍅🍆🥑🥦🥒🌶️🌽🥕🥔🍠🥐🍞🥖🥨🧀🥚🍳🥞🥓🥩🍗🍖🌭🍔🍟🍕🥪🌮🌯🥗🍝🍜🍲🍛🍣🍱🥟🍤🍙🍚🍘🍥🍡🍧🍨🍦🥧🍰🎂🍮🍭🍬🍫🍿🍩🍪🥛☕🍵🥤🍶🍺🍻🥂🍷🥃🍸🍹🍾"],
  ["Activities", "⚽🏀🏈⚾🎾🏐🏉🎱🏓🏸🥅🏒🏑🏏⛳🏹🎣🥊🥋🎽⛸️🎿🛷🏂🏋️🤸🏄🏊🚴🚵🧘🏆🥇🥈🥉🏅🎖️🎪🎭🎨🎬🎤🎧🎼🎹🥁🎷🎺🎸🎻🎲🎯🎳🎮🎰🧩"],
  ["Travel", "🚗🚕🚙🚌🚎🏎️🚓🚑🚒🚐🚚🚜🛵🏍️🚲🛴🚂🚆🚇🚊✈️🛫🛬🚀🛸🚁⛵🚤🛳️⚓⛽🚦🗺️🗽🗼🏰🏯🎡🎢🎠⛲🏖️🏝️🏔️⛰️🏕️⛺🏠🏡🏢🏥🏦🏨🏫⛪🌃🌆🌇🌉🎆🎇"],
  ["Objects", "⌚📱💻⌨️🖥️🖨️📷📹🎥📞📺📻⏰⏳💡🔦🕯️💸💵💰💳💎🔧🔨🛠️🔑🚪🛏️🛋️🚿🛁🧹🧺🧼🎁🎈🎉🎊🎀📚📖📝✏️📌📎✂️📅📈📉💼🛒💊🩹🧸✅❌❓❗⚠️🚫💬💭🔔🎵🎶➕➖♻️🔴🟠🟡🟢🔵🟣⚫⚪🟤"],
];
const PER = { medium: 14, large: 42, extraLarge: 70, extraWide: 42 };   // emojis on a page of the picker
const P = (light, dark) => ({ light, dark });
const ACCENT = P("#3F74E0", "#7AA5FF");

// from start.js, as they are
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

const { t, second, root, well, ink, gray, ground } = system({ accent: ACCENT, well: P("#1A1A1A14", "#EFEFEF24") });
// The background: a color that is mostly see-through. The setting "Background" picks the color, "Amount" how strong it is.
const GROUNDS = { Neutral: ["#FFFFFF", "#1C1C1E"], Gray: ["#8E8E93", "#3A3A3C"], Blue: ["#3F74E0", "#1B3470"], Pink: ["#F0629A", "#6E1F40"], Green: ["#35B26F", "#145233"], Yellow: ["#F5C33B", "#6B5210"], Purple: ["#8E6BE8", "#3B2A78"] };   // each with its twin for dark mode
const groundOf = ctx => {
  const o = settingsOf(ctx), a = Math.min(1, Math.max(0, +o.amount >= 0 ? +o.amount : 0.5)), share = a <= 0.5 ? a * 0.4 : 0.2 + (a - 0.5) * 1.2;   // midway is 20%
  const alpha = Math.round(share * 255).toString(16).padStart(2, "0").toUpperCase(), [light, dark] = GROUNDS[o.option] ?? GROUNDS.Neutral;
  return { light: light + alpha, dark: dark + alpha };
};
const settingsOf = ctx => ctx.settings ?? Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => [key, s.default]));

// A text cut into whole emojis, each one time.
const CUTS = new Map();
const split = (text, most = 12) => {
  const s = String(text ?? ""), id = most + s;
  if (!CUTS.has(id)) {
    const parts = typeof Intl.Segmenter === "function" ? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(s), x => x.segment) : Array.from(s);
    CUTS.set(id, [...new Set(parts.filter(p => p.trim() && p !== ","))].slice(0, most));
  }
  return CUTS.get(id);
};
// The 5 presets: the person's own from the menu, else the defaults. The setting adds emojis of their own to the menu.
const paletteOf = ctx => { const f = ctx.state.favs; return Array.isArray(f) && f.length === PRESETS.length && f.every(e => typeof e === "string" && e) ? f : PRESETS; };
const extrasOf = ctx => split(settingsOf(ctx).text, 40);
// The pages of the picker in a family: the favorites, then each kind, as 1 run with no gap. Each page is full: the last one starts earlier.
const pagesOf = (ctx, family) => {
  const n = PER[family] ?? 14, seen = new Set(), all = [];
  for (const [kind, list] of [["Yours", extrasOf(ctx)], ...SETS.map(([kind, text]) => [kind, split(text, 999)])]) for (const e of list) if (!seen.has(e)) { seen.add(e); all.push([e, kind]); }
  const first = n - 7, k = 1 + Math.max(0, Math.ceil((all.length - first) / n));   // the first page gives 1 row of keys to the line of the defaults
  return Array.from({ length: k }, (_, i) => { const from = i ? Math.max(first, Math.min(first + (i - 1) * n, all.length - n)) : 0, part = all.slice(from, from + (i ? n : first)); return { kind: part[0][1], list: part.map(x => x[0]) }; });
};

// The year that holds today: its first day, its length, today's place in it.
const yearOf = ctx => {
  const today = dayOf(ctx.now, ctx.timeZone), year = partsOf(today).year, first = dayAt(year, 1, 1), length = dayAt(year + 1, 1, 1) - first;
  const log = ctx.state.log ?? {};
  return { today, year, first, length, n: today - first + 1, log, mine: log[today] ?? null, logged: daysFrom(first, length).filter(d => log[d]).length };
};

widget = {
  layout: 2,
  settings: {
    text: { title: "Emoji choices", type: "text", default: "" },
    option: { title: "Background", type: "list", choices: ["Neutral", "Gray", "Blue", "Pink", "Green", "Yellow", "Purple"], default: "Neutral" },
    amount: { title: "Background strength", type: "slider", min: 0, max: 1, default: 0.5 },   // midway is 20%: mostly see-through
  },
  initialState: { log: {}, open: {}, favs: null, edit: {} },   // log: day number -> emoji. open: family -> the menu's page, while it is open. favs: the 5 presets, once changed. edit: family -> the preset that the next key replaces
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },   // a new day cell at midnight, with no tap
  actions: {
    // Today gets the emoji. The same emoji again takes it away. The picker closes.
    pick(ctx, a) {
      const e = typeof a?.e === "string" ? a.e.slice(0, 16) : "";
      if (!e) return;
      const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), log = { ...(s.log ?? {}) }, open = { ...(s.open ?? {}) };
      if (log[today] === e && !a.keep) delete log[today]; else log[today] = e;
      for (const d of Object.keys(log)) if (+d < today - 800) delete log[d];   // 2 years are kept
      delete open[ctx.family];
      s.log = log; s.open = open;
    },
    // A key of the menu: it logs today and the menu closes. While a preset is being changed, it becomes that preset, and the next one is up.
    choose(ctx, a) {
      const s = ctx.state, edit = { ...(s.edit ?? {}) }, slot = edit[ctx.family];
      if (slot == null) return widget.actions.pick(ctx, { e: a?.e, keep: true });
      const e = typeof a?.e === "string" ? a.e.slice(0, 16) : "";
      if (!e) return;
      const favs = [...paletteOf(ctx)], twin = favs.indexOf(e);
      if (twin >= 0) favs[twin] = favs[slot];   // an emoji that is a preset already changes places
      favs[slot] = e;
      if (slot + 1 < favs.length) edit[ctx.family] = slot + 1; else delete edit[ctx.family];
      s.favs = favs; s.edit = edit;
    },
    // The pencil at the end of the line of the defaults: the first one is up. The check in its place: back to logging.
    // A default in that line, while they are changed (args.i): this one is up.
    edit(ctx, a) {
      const edit = { ...(ctx.state.edit ?? {}) }, i = a?.i == null ? null : Math.round(+a.i);
      if (i !== null) { if (i >= 0 && i < PRESETS.length && edit[ctx.family] != null) edit[ctx.family] = i; }
      else if (edit[ctx.family] == null) edit[ctx.family] = 0; else delete edit[ctx.family];
      ctx.state.edit = edit;
    },
    skip(ctx) {   // to the first page of the next kind
      const open = { ...(ctx.state.open ?? {}) }, pages = pagesOf(ctx, ctx.family), at = Math.min(open[ctx.family] ?? 0, pages.length - 1);
      const next = pages.findIndex((p, i) => i > at && p.kind !== pages[at].kind);
      open[ctx.family] = next < 0 ? 0 : next;
      ctx.state.open = open;
    },
    open(ctx) { const edit = { ...(ctx.state.edit ?? {}) }; delete edit[ctx.family]; ctx.state.edit = edit; ctx.state.open = { ...(ctx.state.open ?? {}), [ctx.family]: 0 }; },
    close(ctx) { const open = { ...(ctx.state.open ?? {}) }, edit = { ...(ctx.state.edit ?? {}) }; delete open[ctx.family]; delete edit[ctx.family]; ctx.state.open = open; ctx.state.edit = edit; },
    turn(ctx, a) {
      const open = { ...(ctx.state.open ?? {}) }, total = pagesOf(ctx, ctx.family).length, by = a?.by === -1 ? -1 : 1;
      open[ctx.family] = (((open[ctx.family] ?? 0) + by) % total + total) % total;
      ctx.state.open = open;
    },
  },
  leftOut: { small: ["open", "close", "turn", "skip", "choose", "edit"] },   // small steps through the presets
  render(ctx) {
    const f = ctx.family, y = yearOf(ctx), palette = paletteOf(ctx);
    const W = ctx.width - 40, H = ctx.height - 40;
    const date = sayDay(y.today, ctx.locale), tally = y.n + "/" + y.length;
    const tone = groundOf(ctx), card = { ...root, containerBackground: { linear: [tone, tone] }, spacing: 0, align: "leading" };
    const page = f === "small" ? null : ctx.state.open?.[f] ?? null;
    const slot = page === null ? null : ctx.state.edit?.[f] ?? null, marked = slot === null ? y.mine : palette[slot];   // the key with the frame: today's emoji, or the preset that is up

    // The year: 1 cell for each day. An emoji where one is logged, else a dot.
    // iOS draws no text below 11 pt, so a cell is 13.4 pt wide or more: the whole year of emojis needs the large sizes.
    const grid = (w, h, font = 11) => {
      const cols = Math.floor(w / (font * 1.2 + 0.2)), c = Math.floor(w / cols * 100) / 100, count = Math.ceil(y.length / cols);
      const ch = Math.min(Math.floor(h / count * 100) / 100, c + 4), d = Math.round(c * 56) / 100;
      // A row is light, however the year is filled: 1 Dots for its days with no emoji, and over it 1 Text for each 2 days that hold an emoji.
      const dot = d => (d === y.today ? ACCENT : d < y.today ? 0.28 : 0);
      const dots = days => Dots({ data: days.map(d => (y.log[d] ? null : dot(d))), columns: days.length, gap: (c - d) / d, color: ink, padding: { horizontal: (c - d) / 2 }, width: c * days.length, height: ch });
      const row = days => {
        const n = days.length, has = days.map(d => y.log[d] ?? null), slots = [];
        if (!has.some(Boolean)) return dots(days);
        let blank = 0;
        const flush = () => { if (blank) slots.push(Rectangle({ fill: "clear", width: c * blank, height: ch })); blank = 0; };
        for (let i = 0; i < n; i += 2) {
          const a = has[i], b = i + 1 < n ? has[i + 1] : null, cells = Math.min(2, n - i);
          if (!a && !b) { blank += cells; continue; }
          flush();
          slots.push(Text((a ?? "") + (b ?? ""), { font, lineLimit: 1, minScale: 0.8, width: c * cells, height: ch, frameAlign: (a && b) || cells === 1 ? "center" : a ? "leading" : "trailing", privacy: true }));   // minScale: an emoji that is a hair wider is never cut
        }
        flush();
        const texts = HStack({ spacing: 0, width: c * n }, slots);
        return has.every(Boolean) ? texts : ZStack({ align: "leading", width: c * n, height: ch }, dots(days), texts);
      };
      const rows = [];
      for (let i = 0; i < y.length; i += cols) rows.push(row(daysFrom(y.first + i, Math.min(cols, y.length - i))));
      return VStack({ spacing: 0, align: "leading", width: w, frameAlign: "leading", label: y.logged + " of " + y.length + " days have an emoji" }, rows);
    };

    // A key logs today with its emoji. A tap on today's own takes it away. The last key opens the picker.
    const key = (e, h, action = "pick") => Button({ action, args: { e } },
      Text(e, { font: 20, lineLimit: 1, minScale: 0.6, label: (slot !== null ? (marked === e ? "Keep " : palette.includes(e) ? "Swap with " : "Use ") : y.mine === e ? "Remove " : "Log ") + e, maxWidth: "infinity", height: h, background: well, cornerRadius: 10, border: marked === e ? { color: ink, width: 2 } : { color: "clear", width: 2 } }));
    const more = h => Button({ action: "open" }, Icon("dots-three", { label: "More emojis", font: 20, weight: "bold", color: ink, maxWidth: "infinity", height: h, background: well, cornerRadius: 10 }));
    const blank = h => Rectangle({ fill: "clear", maxWidth: "infinity", height: h });
    const keyRows = (cells, h, perRow, count, action) => VStack({ spacing: 8, maxWidth: "infinity" },
      Array.from({ length: count }, (_, r) => HStack({ spacing: 8, maxWidth: "infinity" }, Array.from({ length: perRow }, (_, i) => { const e = cells[r * perRow + i]; return e === "more" ? more(h) : e ? key(e, h, action) : blank(h); }))));
    const keys = (n, h, perRow) => keyRows([...palette.slice(0, n - 1), "more"], h, perRow, Math.ceil(n / perRow));

    // The picker: a page of emojis, its name, and the keys to turn the page and to close.
    const round = (icon, label, action, args, on) => Button({ action, args }, Icon(icon, { label, font: 17, weight: "semibold", color: on ? ground : gray, width: 32, height: 32, background: on ? ink : well, clip: "circle" }));
    const picker = (h, count) => {
      const pages = pagesOf(ctx, f), at = Math.min(page, pages.length - 1), p = pages[at], editing = slot !== null;
      // The first page starts with the defaults and the pencil that changes them. While they are changed, each is a key, and the one that is up has the frame.
      const one = (e, i) => (editing
        ? Button({ action: "edit", args: { i } }, Text(e, { font: 20, lineLimit: 1, minScale: 0.6, label: "Default " + (i + 1) + ", " + e + (i === slot ? ", being replaced" : ""), width: 32, height: 32, background: well, cornerRadius: 10, border: { color: i === slot ? ink : "clear", width: 2 } }))
        : Text(e, { font: 20, lineLimit: 1, minScale: 0.6, width: 32, height: 32 }));
      const defaults = HStack({ spacing: 8, height: 32, maxWidth: "infinity" }, t(editing ? "Replace:" : "Default:", 13, "semibold", { maxWidth: "infinity", frameAlign: "leading", minScale: 0.8 }), palette.map(one),
        round(editing ? "check" : "pencil-simple", editing ? "Done" : "Change the defaults", "edit", undefined, editing));
      const kh = Math.floor((h - 32 - count * 8) / count);
      // The line with the page's kind and the keys of the menu stands at the bottom, in 1 place on each page.
      return VStack({ spacing: 8, align: "leading", ...FULL },
        at === 0 ? defaults : null,
        VStack({ maxWidth: "infinity", height: h - (at ? 40 : 80), frameAlign: "top" }, keyRows(p.list, kh, 7, at ? count : count - 1, "choose")),
        HStack({ spacing: 8, height: 32, maxWidth: "infinity" }, t(editing && at ? "Replace " + palette[slot] : p.kind, 15, "semibold", { maxWidth: "infinity", frameAlign: "leading", minScale: 0.7 }),
          editing && at ? round("check", "Done", "edit", undefined, true) : null,
          round("caret-left", "Previous page", "turn", { by: -1 }), round("caret-right", "Next page", "turn", { by: 1 }), round("caret-double-right", "Next kind of emoji", "skip"), round("x", "Close", "close")));
    };

    // The last 7 days, large enough to read.
    const week = () => HStack({ spacing: 0, maxWidth: "infinity" }, daysFrom(y.today - 6, 7).map((d, i) => [
      VStack({ spacing: 4, width: 32 },
        (d === y.today ? t : second)(sayDay(d, ctx.locale, { weekday: "narrow" }), 13, ...(d === y.today ? ["semibold"] : []), { label: sayDay(d, ctx.locale, { weekday: "long" }) }),
        y.log[d] ? Text(y.log[d], { font: 20, lineLimit: 1, minScale: 0.6, width: 32, height: 28, privacy: true })
          : Circle({ fill: d === y.today ? ACCENT : { color: ink, opacity: 0.28 }, padding: 9, width: 32, height: 28 })),
      i < 6 ? Spacer({ minLength: 0 }) : null]));

    const bar = () => HStack({ spacing: 8, maxWidth: "infinity" }, t("How was today?", 17, "semibold", { maxWidth: "infinity", frameAlign: "leading" }), second(sayDay(y.today, ctx.locale, { month: "short", day: "numeric" }) + " · " + tally, 13, { fixedSize: true }));
    // Medium has no room for 365 emojis: the year as dots (a logged day is blue), and the past week's emojis.
    const yearDots = w => Dots({ data: daysFrom(y.first, y.length).map(d => (y.log[d] ? 1 : d < y.today ? "#8E8E9366" : 0)), columns: 34, gap: 0.3, color: ACCENT, today: y.n - 1, width: w, accentable: true, label: y.logged + " of " + y.length + " days have an emoji" });
    const past = w => HStack({ spacing: 0, width: w }, second("Past week", 13, { maxWidth: "infinity", frameAlign: "leading" }), daysFrom(y.today - 6, 7).map(d =>
      y.log[d] ? Text(y.log[d], { font: 13, lineLimit: 1, minScale: 0.6, width: 18, height: 18, privacy: true }) : Circle({ fill: d === y.today ? ACCENT : { color: ink, opacity: 0.28 }, padding: 6, width: 18, height: 18 })));
    const head = () => HStack({ spacing: 8, align: "top", maxWidth: "infinity" },
      VStack({ align: "leading", spacing: 6, maxWidth: "infinity", frameAlign: "leading" }, t("How was today?", 17, "semibold"), second(y.logged + (y.logged === 1 ? " day logged" : " days logged"), 15)),
      VStack({ align: "trailing", spacing: 4 }, second(date, 13, { fixedSize: true }), t(tally, 13, "semibold", { fixedSize: true, contentTransition: "numericText" })));

    if (f === "small") {
      const next = palette[(palette.indexOf(y.mine) + 1) % palette.length];
      return VStack(card,
        t("How was today?", 13, "semibold"),
        second("Day " + y.n + " of " + y.length, 13, { padding: { top: 4 } }),
        Spacer({ minLength: 8 }),
        Button({ action: "pick", args: { e: next, keep: true } },
          HStack({ spacing: 6, height: 48, maxWidth: "infinity", padding: { horizontal: 10 }, background: well, cornerRadius: "concentric", margin: { horizontal: -4, bottom: -4 } },
            VStack({ align: "leading", spacing: 4, maxWidth: "infinity", frameAlign: "leading" }, second("Today", 13), t(y.mine ? "Change" : "Add", 15, "semibold")),
            y.mine ? Text(y.mine, { font: 28, lineLimit: 1, minScale: 0.6, privacy: true }) : Icon("smiley", { font: 28, style: "duotone", color: ACCENT, fill: ACCENT }))));
    }

    if (f === "medium") {
      if (page !== null) return VStack(card, picker(H, 2));
      const side = 72, w = W - side - 12;
      return HStack({ ...card, spacing: 12, align: "center" },
        VStack({ spacing: 0, align: "leading", width: w, maxHeight: "infinity" },
          HStack({ spacing: 8, width: w }, t("How was today?", 15, "semibold", { maxWidth: "infinity", frameAlign: "leading" }), second(tally, 13, { fixedSize: true, contentTransition: "numericText" })),
          Spacer({ minLength: 6 }), yearDots(w), Spacer({ minLength: 6 }), past(w)),
        VStack({ width: side, margin: { trailing: -4 } }, keys(6, 32, 2)));
    }

    if (f === "extraWide") {
      const col = (W - 32) / 2;
      return HStack({ ...card, spacing: 32, align: "top" },
        page !== null ? VStack({ width: col, maxHeight: "infinity" }, picker(H, 6)) :
        VStack({ spacing: 0, align: "leading", width: col, maxHeight: "infinity" },
          head(), Spacer({ minLength: 12 }),
          HStack({ spacing: 12, maxWidth: "infinity" },
            VStack({ align: "leading", spacing: 2, maxWidth: "infinity", frameAlign: "leading" }, second("Today", 15), t(y.mine ? "Logged" : "Not logged yet", 28, "bold")),
            y.mine ? Text(y.mine, { font: 48, lineLimit: 1, minScale: 0.6, privacy: true }) : Icon("smiley", { font: 48, style: "duotone", color: ACCENT, fill: ACCENT })),
          Spacer({ minLength: 12 }), week(), Spacer({ minLength: 12 }),
          VStack({ maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } }, keys(6, 40, 6))),
        VStack({ width: col, maxHeight: "infinity" }, grid(col, H, 13)));
    }

    if (f === "extraLarge") {
      if (page !== null) return VStack(card, picker(H, 10));
      return VStack(card,
        bar(), Spacer({ minLength: 10 }),
        grid(W, H - 20 - 10 - 12 - 48 - 12 - 40, 12),
        Spacer({ minLength: 12 }), week(), Spacer({ minLength: 12 }),
        VStack({ maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } }, keys(6, 40, 6)));
    }

    // large
    if (page !== null) return VStack(card, picker(H, 6));
    return VStack(card,
      bar(), Spacer({ minLength: 8 }),
      grid(W, H - 20 - 8 - 10 - 40),
      Spacer({ minLength: 10 }),
      VStack({ maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } }, keys(6, 40, 6)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const y = yearOf(ctx); return Gauge({ value: y.n, max: y.length, valueLabel: String(y.n), label: "Day", style: "circularCapacity" }); },
    rectangular: ctx => { const y = yearOf(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("How was today?", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text("Day " + y.n + " of " + y.length, { font: 15, lineLimit: 1 }),
      HStack({ spacing: 4 }, Text("Today", { font: 15, lineLimit: 1 }), Text(y.mine ?? "not logged", { font: 15, lineLimit: 1, privacy: !!y.mine }))); },
    inline: ctx => { const y = yearOf(ctx); return Text("Emoji day " + y.n + " of " + y.length); },
  },
};
