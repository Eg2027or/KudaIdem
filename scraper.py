# -*- coding: utf-8 -*-
"""Собирает мероприятия из открытых каталогов (KudaGo) и пишет data/events.json."""
import json
import re
import time
import urllib.parse
import urllib.request

API = 'https://kudago.com/public-api/v1.4/events/'

CITIES = {
    'msk': 'Москва',
    'spb': 'Санкт-Петербург',
    'nsk': 'Новосибирск',
    'ekb': 'Екатеринбург',
    'nnov': 'Нижний Новгород',
    'kzn': 'Казань',
    'samara': 'Самара',
    'krd': 'Краснодар',
    'sochi': 'Сочи',
    'krs': 'Красноярск',
    'ufa': 'Уфа',
}

# Категории KudaGo → наши вкладки/метки
CAT_LABEL = {
    'theatre': 'Театр',
    'concert': 'Концерт',
    'party': 'Вечеринка',
    'cinema': 'Кино',
    'lecture': 'Лекция',
    'exhibition': 'Выставка',
    'festival': 'Фестиваль',
    'event': 'Мероприятие',
    'sport': 'Спорт',
    'education': 'Лекция',
    'performance': 'Спектакль',
    'show': 'Шоу',
    'quest': 'Квест',
    'kids': 'Детям',
    'food': 'Еда',
    'tour': 'Экскурсия',
}

def fetch_json(url, tries=3):
    err = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={
                'User-Agent': 'KudaIdem-bot/1.0 (afisha website updater)',
            })
            with urllib.request.urlopen(req, timeout=30) as resp:
                return json.load(resp)
        except Exception as e:  # сеть моргает — повторяем с паузой
            err = e
            time.sleep(2 * (i + 1))
    raise err

def strip_html(text, limit=180):
    text = re.sub(r'<[^>]*>', ' ', text or '')
    text = ' '.join(text.split())
    return text[:limit] or 'Смотрите подробности на сайте.'

def main():
    now = int(time.time())
    seen = set()
    events = []

    for slug, city in CITIES.items():
        for page in range(1, 4):  # до 150 свежих мероприятий на город
            params = urllib.parse.urlencode({
                'location': slug,
                'fields': 'id,title,description,dates,place,site_url,images,categories',
                'actual_since': now,
                'order_by': 'dates',
                'page_size': 50,
                'page': page,
            })
            try:
                data = fetch_json(API + '?' + params)
            except Exception as e:
                print(f'! {city}: запрос не удался ({e})')
                break
            results = data.get('results') or []
            if not results:
                break

            for e in results:
                eid = e.get('id')
                if eid in seen or not e.get('title'):
                    continue
                seen.add(eid)

                dates = e.get('dates') or []
                start = next((d.get('start_date') for d in dates if d.get('start_date')), 0)
                if not start or start <= now:
                    continue

                cats = [c for c in (e.get('categories') or []) if c in CAT_LABEL]
                if not cats:
                    cats = ['event']

                images = e.get('images') or []
                image = images[0].get('image') if images else ''
                place = e.get('place') or {}

                events.append({
                    'id': f'kdg-{eid}',
                    'title': e['title'],
                    'city': city,
                    'cats': cats,
                    'catLabel': CAT_LABEL[cats[0]],
                    'venue': place.get('title') or 'Место уточняйте',
                    'start': start,
                    'desc': strip_html(e.get('description')),
                    'url': e.get('site_url') or '',
                    'image': image or '',
                })

            time.sleep(0.5)

    events.sort(key=lambda x: x['start'])
    out = {'updated': time.strftime('%Y-%m-%d %H:%M:%S'), 'events': events}
    with open('data/events.json', 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f'Готово: {len(events)} мероприятий сохранено в data/events.json')

if __name__ == '__main__':
    main()
