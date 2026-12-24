// ===== ИИ-ассистент Игнат (отдельный файл) =====
// Подключается после script.js: использует его базы, поиск и openModal.
// Локальные подборки — мгновенно, а если в базе пусто — доигрывает поиском в интернете.

const chatLog = document.getElementById('chatLog');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

// --- Жанры по ключевым словам ---
const GENRE_RULES = [
  [/музык|концерт|джаз|рок|метал|опера|рэп|хип-хоп|пение/, 'concert'],
  [/театр|спектакл|драм|балет|премьер/, 'theatre'],
  [/спорт|футбол|хоккей|матч|бокс|баскетбол|волейбол|лига/, 'sport'],
  [/выставк|музей|картин|галере|экспозиц/, 'exhibition'],
  [/кино|фильм/, 'cinema'],
  [/лекц|семинар|конференц/, 'lecture'],
  [/мастер.?класс|курс|обучен/, 'master-class'],
  [/вечеринк|клуб|дискотек|танц|пати/, 'party'],
  [/классик|симфон|фортепиано|скрипк|орган|филармон/, 'concert'],
];

// --- Настроения ---
const MOOD_PROFILES = {
  tired:    { add: ['theatre', 'exhibition', 'concert'],
              say: 'Понимаю, сил осталось мало. Тогда без шума: камерный концерт, душевный спектакль или спокойная выставка.' },
  sad:      { add: ['concert', 'theatre', 'cinema'],
              say: 'Такое бывает у всех. Мне кажется, вам сейчас подойдёт живая музыка или хороший спектакль, чтобы переключиться.' },
  fun:      { add: ['party', 'concert', 'sport'],
              say: 'Настроение огонь — не теряем его! Вот что-то энергичное:' },
  romantic: { add: ['theatre', 'concert'],
              say: 'Романтический вечер решается просто: театр или концерт. Вот варианты:' },
  family:   { add: ['exhibition', 'educational', 'festival'],
              say: 'С детьми лучше всего идут выставки и интерактивные программы — смотрите:' },
  calm:     { add: ['theatre', 'exhibition', 'concert'],
              say: 'Лёгкий вечер в спокойном темпе — вот что могу предложить:' },
  bored:    { add: [],
              say: 'Скучно — значит, пора удивляться. Скажите пару слов: классика или новинка? Тихое или шумное? И я соберу подборку.' },
};

// --- Время: «сегодня», «завтра», «выходные», «на этой неделе» ---
function timeFilter(text) {
  const t = text.toLowerCase();
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dayMs = 24 * 60 * 60 * 1000;

  if (/сегодня/.test(t)) {
    return { from: Math.floor(todayStart.getTime() / 1000),
             to: Math.floor((todayStart.getTime() + dayMs) / 1000), label: 'сегодня' };
  }
  if (/завтра/.test(t)) {
    return { from: Math.floor((todayStart.getTime() + dayMs) / 1000),
             to: Math.floor((todayStart.getTime() + 2 * dayMs) / 1000), label: 'завтра' };
  }
  if (/выходн|суббот|воскресен/.test(t)) {
    const shift = (now.getDay() >= 6) ? 0 : (6 - now.getDay());
    const sat = new Date(todayStart.getTime() + shift * dayMs);
    return { from: Math.floor(sat.getTime() / 1000),
             to: Math.floor((sat.getTime() + 2 * dayMs) / 1000), label: 'выходные' };
  }
  if (/на этой неделе|эту неделю|в течение недели/.test(t)) {
    const from = Math.floor(Date.now() / 1000);
    return { from, to: from + 7 * 24 * 60 * 60, label: 'эту неделю' };
  }
  return null;
}

// --- Город ---
function cityFilter(text) {
  const t = text.toLowerCase();
  for (const city of CITIES) {
    const stem = city.toLowerCase().slice(0, Math.max(4, city.length - 2));
    if (t.includes(stem)) return city;
  }
  return null;
}

function analyze(text) {
  const t = text.toLowerCase();
  const cats = [];
  GENRE_RULES.forEach(([re, c]) => { if (re.test(t) && !cats.includes(c)) cats.push(c); });

  let mood = null;
  if (/(устал|вымот|выгор|нет сил|тяжел)/.test(t)) mood = 'tired';
  else if (/(груст|тоск|печал|одинок|не в духе)/.test(t)) mood = 'sad';
  else if (/(весел|праздн|повесел|потанц|драйв|кайф)/.test(t)) mood = 'fun';
  else if (/(роман|свидан|вдво[её]м)/.test(t)) mood = 'romantic';
  else if (/(дет|ребен|ребён|семь)/.test(t)) mood = 'family';
  else if (/(спокой|лёгк|легк|тих|душевн)/.test(t)) mood = 'calm';
  else if (/(скучно|не знаю|незнаю|что.?нибудь|любое)/.test(t)) mood = 'bored';
  return { cats, mood };
}

// --- Сообщения чата ---
function chatMsg(text, who) {
  const div = document.createElement('div');
  div.className = 'chat__msg chat__msg--' + who;
  div.textContent = text;
  chatLog.appendChild(div);
  chatLog.scrollTop = chatLog.scrollHeight;
  return div;
}

function chatPick(ev) {
  const pick = document.createElement('div');
  pick.className = 'chat__pick';
  const t = document.createElement('div');
  t.className = 'chat__pick-title';
  t.textContent = ev.title;
  const meta = document.createElement('div');
  meta.className = 'chat__pick-meta';
  const whenText = ev.when || (ev.start ? fmtStart(ev.start) : 'Расписание на сайте');
  meta.textContent = [whenText, ev.venue, ev.city].filter(Boolean).join(' · ');
  const a = document.createElement('a');
  a.className = 'chat__pick-link';
  if (ev.url) {
    a.textContent = 'Открыть ↗';
    a.href = ev.url; a.target = '_blank'; a.rel = 'noopener';
  } else {
    a.textContent = 'Подробнее ↗';
    a.href = '#';
    a.addEventListener('click', (e) => { e.preventDefault(); openModal(ev); });
  }
  pick.append(t, meta, a);
  chatLog.appendChild(pick);
  chatLog.scrollTop = chatLog.scrollHeight;
}

function chatLinks(links) {
  const wrap = document.createElement('div');
  wrap.className = 'chat__links';
  links.forEach(l => {
    const a = document.createElement('a');
    a.className = 'chat__extlink';
    a.textContent = l.name;
    a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
    wrap.appendChild(a);
  });
  chatLog.appendChild(wrap);
  chatLog.scrollTop = chatLog.scrollHeight;
}

// --- Поиск по всей базе ---
function findEventsByText(text) {
  const t = text.toLowerCase().replace(/[—–]/g, ' ');
  const words = t.split(/[^a-zа-яё0-9]+/).filter(w => w.length > 2);
  if (!words.length) return [];
  const results = [];
  for (const p of [...expandedPool(), ...dbEvents, ...FALLBACK_EVENTS]) {
    const hay = (p.title + ' ' + p.venue + ' ' + p.city + ' ' + p.desc).toLowerCase();
    const score = words.filter(w => hay.includes(w)).length;
    if (score > 0) results.push({ p, score });
  }
  return results.sort((a, b) => b.score - a.score).map(r => r.p);
}

// --- Поиск в интернете: KudaGo по тексту запроса ---
// Отдельная функция (не runWebSearch), чтобы чат не мешал поиску на главной.
async function ignatWebSearch(q, city) {
  let url = 'https://kudago.com/public-api/v1.4/events/?fields=id,title,description,dates,place,site_url,images,categories&order_by=-publication_date&page_size=12&text=' + encodeURIComponent(q);
  const loc = KUDA_LOCATION[city || activeCity];
  if (loc) url += '&location=' + loc;
  try {
    const d = await fetchJson(url);
    const now = Math.floor(Date.now() / 1000);
    return (d.results || []).map(mapKudaEvent).filter(e => e.start > now);
  } catch (e) {
    console.warn('[КудаИдем] Игнат: поиск в интернете недоступен:', e && e.message);
    return [];
  }
}

// --- Подбор с фильтрами времени и города ---
function recommend(cats, time, city, limit) {
  let pool = [...expandedPool(), ...dbEvents, ...apiEvents];
  if (city) pool = pool.filter(e => e.city === city);
  if (time) {
    const filtered = pool.filter(e => e.start >= time.from && e.start <= time.to);
    if (filtered.length) pool = filtered;
  }
  if (cats.length) {
    const matched = pool.filter(e => e.cats.some(c => cats.includes(c)));
    if (matched.length) pool = matched;
  }
  return pool
    .filter(e => e.permanent || e.start >= Math.floor(Date.now() / 1000))
    .sort((a, b) => (a.start || 0) - (b.start || 0))
    .slice(0, limit);
}

function externalLinks(cats) {
  const all = [...CORE_EVENTS, ...CORE_CONCERTS, ...CORE_SPORTS].filter(p => p.url);
  const matched = cats.length ? all.filter(p => p.cats.some(c => cats.includes(c))) : [];
  return (matched.length ? matched : all).slice(0, 3)
    .map(p => ({ name: p.title + ' — ' + p.city, url: p.url }));
}

// --- Ответ бота ---
async function botReply(userText) {
  const t = userText.toLowerCase();

  if (/^(привет|здравству|хай|hello|hi|добрый)/.test(t)) {
    chatMsg('И вам привет! Расскажите, что любите — театр, музыку, спорт? Могу искать и по времени: «что сегодня вечером», «выходные с детьми». Если в моей базе нет — поищу в интернете.', 'bot');
    return;
  }
  if (/(спасибо|благодар|спс|thanks)/.test(t)) {
    chatMsg('Всегда пожалуйста! Если захотите ещё что-то подобрать — я здесь.', 'bot');
    return;
  }

  if (/(найди|найти|покажи|ищу|когда|где|какие|ближайш|расписан|календар)/.test(t)) {
    const found = findEventsByText(userText);
    let shown = 0;
    if (found.length) {
      chatMsg(`Нашёл ${found.length} ${found.length === 1 ? 'совпадение' : 'совпадений'} в базе:`, 'bot');
      found.slice(0, 3).forEach(ev => { chatPick({ ...ev, when: ev.when || (ev.start ? fmtStart(ev.start) : 'Расписание на сайте') }); shown++; });
    }
    // Локальной базы мало или пусто — добираем из интернета
    if (shown < 3) {
      const webFound = await ignatWebSearch(userText.trim(), cityFilter(userText));
      if (webFound.length) {
        chatMsg(shown ? 'И ещё из интернета:' : 'В базе почти пусто, поэтому заглянул в интернет:', 'bot');
        webFound.slice(0, 3 - shown).forEach(chatPick);
      } else if (!shown) {
        chatMsg(`По запросу «${userText.trim()}» ни в базе, ни в интернете ничего нет. Назовите площадку из списка на сайте или скажите, что вам по вкусу.`, 'bot');
      }
    }
    return;
  }

  const { cats, mood } = analyze(userText);
  const time = timeFilter(userText);
  const city = cityFilter(userText);
  const profile = mood ? MOOD_PROFILES[mood] : null;

  if (!profile && !cats.length && !time && !city) {
    chatMsg('Расскажите чуть подробнее: что любите — музыку, театр, спорт? Можно добавить время («сегодня», «в выходные») и город. По этим словам соберу подборку.', 'bot');
    return;
  }

  const parts = [];
  if (profile) parts.push(profile.say);
  if (time) parts.push(`Ищу на ${time.label}`);
  if (city) parts.push(`Город: ${city}`);
  chatMsg(parts.join(' '), 'bot');

  const wanted = [...new Set([...cats, ...(profile ? profile.add : [])])];
  const picks = recommend(wanted, time, city, 3);
  if (picks.length) {
    picks.forEach(chatPick);
  } else {
    const fallback = recommend(wanted, null, city, 3);
    if (fallback.length) {
      chatMsg('На выбранные даты ничего не нашлось — покажу варианты на ближайшие дни:', 'bot');
      fallback.forEach(chatPick);
    } else {
      // Локально пусто — Игнат добирает подборку из интернета
      chatMsg('В нашей базе по этому запросу пусто — заглянул в интернет:', 'bot');
      const webFound = await ignatWebSearch(wanted.join(' ') || userText.trim(), city);
      if (webFound.length) {
        webFound.slice(0, 3).forEach(chatPick);
      } else {
        chatMsg('И в интернете по вашему городу ничего подходящего не нашлось. Попробуйте назвать жанр или площадку иначе — подберу заново.', 'bot');
      }
    }
  }
  chatLinks(externalLinks(wanted));
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  chatInput.value = '';
  chatMsg(text, 'user');
  const typing = chatMsg('Игнат печатает…', 'bot');
  try {
    await botReply(text);
  } finally {
    typing.remove();
  }
});

chatMsg('Привет! Я Игнат. Расскажите, что вы любите и какое настроение — могу искать и по времени: «что сегодня вечером», «выходные с детьми». Если в моей базе пусто — поищу в интернете.', 'bot');
