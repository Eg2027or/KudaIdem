#!/usr/bin/env python3
# КудаИдем — автосбор мероприятий с открытых каталогов в базы сайта.
# Источники: KudaGo (основной) и TimePad (дополнительный).
# Цель: в каждой базе по каждому городу — не меньше TARGET событий.
# Запуск: python tools/collector.py

import json
import os
import re
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone

try:
    from zoneinfo import ZoneInfo
except ImportError:
    ZoneInfo = None

KUDA = 'https://kudago.com/public-api/v1.4/events/'
TIMEPAD = 'https://api.timepad.ru/v1/events.json'

TARGET = 30        # набираем с запасом: цель — чтобы минимум 10 точно осталось после чистки прошедших
MAX_PAGES = 3      # страниц каталога на один раздел одного города
MAX_PER_FILE = 500 # потолок файла базы

# Слаг KudaGo → название города на сайте
LOCATIONS = {
    'msk': 'Москва',
    'spb': 'Санкт-Петербург',
    'nsk': 'Новосибирск',
    'ekb': 'Екатеринбург',
    'nnov': 'Нижний Новгород',
    'kzn': 'Казань',
    'smr': 'Самара',
    'krd': 'Краснодар',
    'sochi': 'Сочи',
    'krsk': 'Красноярск',
    'ufa': 'Уфа',
}

# Часовые пояса городов — время начала считаем по местному времени площадки
TZ_BY_LOCATION = {
    'msk': 'Europe/Moscow', 'spb': 'Europe/Moscow', 'nnov': 'Europe/Moscow',
    'kzn': 'Europe/Moscow', 'krd': 'Europe/Moscow', 'sochi': 'Europe/Moscow',
    'smr': 'Europe/Samara', 'ekb': 'Asia/Yekaterinburg',
    'ufa': 'Asia/Yekaterinburg', 'nsk': 'Asia/Novosibirsk',
    'krsk': 'Asia/Krasnoyarsk',
}

# Раздел сайта: файл базы, категории KudaGo, категории TimePad, подпись на карточке
GROUPS = [
    ('theatre.json',     'theatre',                                                  ['theatre'],                                        'Театр'),
    ('concert.json',     'concert',                                                  ['concert'],                                        'Концерт'),
    ('sport.json',       'sport',                                                    ['sport'],                                          'Спорт'),
    ('masterclass.json', 'master-class,educational',                                 ['edu', 'master-class'],                            'Мастер-класс'),
    ('misc.json',        'cinema,lecture,party,festival,exhibition,children,event',  ['party', 'exhibition', 'lecture', 'cinema', 'festival', 'children', 'other'], 'Мероприятие'),
]

# Коды категорий TimePad → категории KudaGo (для раскладки по базам)
TIMEPAD_CODES = {
    'theatre': 'theatre', 'concert': 'concert', 'sport': 'sport',
    'edu': 'master-class', 'master-class': 'master-class',
    'party': 'party', 'exhibition': 'exhibition', 'lecture': 'lecture',
    'cinema': 'cinema', 'children': 'children', 'festival': 'festival',
    'other': 'event',
}


def http_json(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'KudaIdemBot/1.0'})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode('utf-8'))


def clean_text(s, limit=200):
    s = re.sub(r'<[^>]*>', '', s or '').strip()
    return s[:limit] or 'Смотрите подробности на сайте.'


def bucket_for(cats):
    """(файл базы, подпись категории) по списку категорий события."""
    cat_set = set(cats or [])
    for fname, kuda_cats, tp_cats, label in GROUPS:
        if cat_set & set(kuda_cats.split(',')):
            return fname, label
    return 'misc.json', 'Мероприятие'


def kuda_event(e, city, now):
    start = None
    dates = e.get('dates') or []
    if dates and dates[0].get('start_date'):
        slug = next(s for s, c in LOCATIONS.items() if c == city)
        tzname = TZ_BY_LOCATION.get(slug)
        tz = ZoneInfo(tzname) if (ZoneInfo and tzname) else None
        try:
            dt = datetime.fromisoformat(f"{dates[0]['start_date']}T{dates[0].get('start_time') or '00:00'}")
            if tz:
                dt = dt.replace(tzinfo=tz)
            start = int(dt.timestamp())
        except ValueError:
            pass
    if not start or start <= now:
        return None
    cats = e.get('categories') or ['event']
    fname, label = bucket_for(cats)
    imgs = e.get('images') or []
    return fname, {
        'id': 'kdg-%s' % e.get('id'),
        'title': e.get('title') or 'Мероприятие',
        'desc': clean_text(e.get('description')),
        'city': city,
        'venue': (e.get('place') or {}).get('title') or 'Место уточняйте',
        'url': e.get('site_url') or '',
        'start': start,
        'cats': cats,
        'catLabel': label,
        'image': imgs[0].get('image') if imgs else '',
    }


def timepad_event(e, city, now):
    raw = e.get('starts_at')
    if not raw:
        return None
    try:
        dt = datetime.fromisoformat(str(raw).replace('Z', '+00:00'))
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    start = int(dt.timestamp())
    if start <= now:
        return None
    codes = [c.get('code') for c in (e.get('categories') or []) if isinstance(c, dict)]
    cats = [TIMEPAD_CODES.get(c, c or 'event') for c in codes] or ['event']
    fname, label = bucket_for(cats)
    place = e.get('place') or {}
    return fname, {
        'id': 'tp-%s' % e.get('id', e.get('name', 'x')),
        'title': e.get('name') or 'Мероприятие',
        'desc': clean_text(e.get('description_short') or e.get('description')),
        'city': city,
        'venue': place.get('name') or 'Место уточняйте',
        'url': e.get('web_url') or '',
        'start': start,
        'cats': cats,
        'catLabel': label,
        'image': (e.get('poster_image') or {}).get('default_url', ''),
    }


def collect_city(city, now):
    """Собирает по всем разделам города: KudaGo постранично + TimePad с фильтром категорий."""
    slug = next(s for s, c in LOCATIONS.items() if c == city)
    tzname = TZ_BY_LOCATION.get(slug)
    tz = ZoneInfo(tzname) if (ZoneInfo and tzname) else None

    buckets = {fname: {} for fname, *_ in GROUPS}
    stats = {}

    for fname, kuda_cats, tp_cats, label in GROUPS:
        before = len(buckets[fname])

        # --- KudaGo: постранично, пока не наберём TARGET или не кончатся страницы ---
        for page in range(1, MAX_PAGES + 1):
            if len(buckets[fname]) >= TARGET:
                break
            url = (f'{KUDA}?fields=id,title,description,dates,place,site_url,images,categories'
                   f'&categories={kuda_cats}&actual_since={now}'
                   f'&order_by=-publication_date&page_size=100&location={slug}&page={page}')
            try:
                data = http_json(url)
            except Exception as exc:
                print(f'  KudaGo · {city} · {fname} · стр.{page}: не сработал — {exc}')
                break
            results = data.get('results', [])
            for e in results:
                parsed = kuda_event(e, city, now)
                if parsed:
                    key, rec = parsed
                    buckets[key][rec['id']] = rec
            if len(results) < 100:
                break
            time.sleep(0.3)

        # --- TimePad: с фильтром по категориям раздела ---
        if len(buckets[fname]) < TARGET:
            q = f'{TIMEPAD}?limit=100&sort=date&cities[]=' + urllib.parse.quote(city)
            for c in tp_cats:
                q += '&categories[]=' + urllib.parse.quote(c)
            try:
                data = http_json(q)
                for e in data.get('events', []):
                    parsed = timepad_event(e, city, now)
                    if parsed:
                        key, rec = parsed
                        buckets[key][rec['id']] = rec
            except Exception as exc:
                print(f'  TimePad · {city} · {fname}: не сработал — {exc}')

        stats[fname] = len(buckets[fname]) - before
        time.sleep(0.3)

    return buckets, stats


def main():
    now = int(time.time())
    data_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'data'))
    os.makedirs(data_dir, exist_ok=True)

    totals = {fname: {} for fname, *_ in GROUPS}

    for city in LOCATIONS.values():
        buckets, stats = collect_city(city, now)
        print(f"{city}: " + ', '.join(f"{f}={n}" for f, n in stats.items()))
        for fname, recs in buckets.items():
            totals[fname][city] = recs

    total = 0
    for fname, _, _, _ in GROUPS:
        path = os.path.join(data_dir, fname)
        merged = {}
        # Прежнее содержимое базы не теряем
        if os.path.exists(path):
            try:
                with open(path, encoding='utf-8') as f:
                    for rec in json.load(f).get('events', []):
                        merged[rec['id']] = rec
            except Exception as exc:
                print(f'{fname}: старый файл не читается — {exc}')
        for city, recs in totals[fname].items():
            merged.update(recs)
        events = [r for r in merged.values() if r.get('start') and r['start'] > now]
        events.sort(key=lambda r: r['start'])
        events = events[:MAX_PER_FILE]
        with open(path, 'w', encoding='utf-8') as f:
            json.dump({'events': events}, f, ensure_ascii=False, indent=1)
        per_city = {}
        for r in events:
            per_city[r['city']] = per_city.get(r['city'], 0) + 1
        summary = ', '.join(f'{c}:{n}' for c, n in sorted(per_city.items()))
        print(f'{fname}: {len(events)} мероприятий ({summary})')
        total += len(events)
    print(f'Всего собрано мероприятий: {total}')


if __name__ == '__main__':
    main()
