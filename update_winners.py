from pathlib import Path
import html, re

path = Path('index.html')
source = path.read_text(encoding='utf-8')
start = source.index('<section class="winners"')
end = source.index('</section>', start) + len('</section>')
section = source[start:end]
section = section.replace('Победители премии', 'Победители 2025', 1)

# Keep only the 2025 year control.
years_start = section.index('<div class="winners__years"')
years_end = section.index('</div>', years_start) + len('</div>')
years = '<div class="winners__years" role="tablist" aria-label="Год премии" data-winners-years><a class="winners__year" href="#winners" role="tab" id="winners-tab-2025" aria-selected="true" aria-controls="winners-panel" data-winners-year="2025" tabindex="0">2025</a></div>'
section = section[:years_start] + years + section[years_end:]

# Find the complete div that contains the winner slides.
wrapper_open = section.index('<div class="swiper-wrapper" data-winners-wrapper>')
wrapper_close_start = section.index('>', wrapper_open) + 1
depth = 1
for match in re.finditer(r'<div\b[^>]*>|</div>', section[wrapper_close_start:]):
    token = match.group(0)
    if token.startswith('</div'):
        depth -= 1
    else:
        depth += 1
    if depth == 0:
        wrapper_close_start += match.start()
        wrapper_close_end = wrapper_close_start + len(token)
        break
else:
    raise RuntimeError('Не найден конец слайдера победителей')

winners = [
    ('Человек-мем года', 'Бобырь Владимир'),
    ('Завоз года', 'Юрий Анатольевич про биологию'),
    ('Стиль года', 'Супрунов Кирилл'),
    ('Помощник года', 'Шуклин Максим'),
    ('Киберспортсмен года', 'Евдокимов Николай'),
    ('Пара года', 'Супрунов и Хендель (по мнению класса)'),
    ('Харизма года', 'Растворов Антон'),
    ('Спортсмен года', 'Бирюков Назар'),
    ('Тихоня года', 'Сорокин Иван'),
    ('Момент года', 'Играют в UNO на уроке'),
    ('Стикер года', 'Медведев всегда'),
    ('Королева года', 'Лямина Мария'),
    ('Король года', 'Романов Сергей'),
    ('Классный руководитель года', 'Ольга Васильевна'),
]
photo = 'images/о%20как.jpg'
slides = []
for category, winner in winners:
    category_text = html.escape(category)
    winner_text = html.escape(winner)
    slides.append(
        '<div class="swiper-slide winners__slide">'
        '<article class="winner-card">'
        '<div class="winner-card__visual">'
        f'<img class="winner-card__photo" src="{photo}" alt="Тестовое фото для карточек победителей" width="420" height="520" loading="lazy" decoding="async" draggable="false">'
        '</div><div class="winner-card__body">'
        f'<p class="winner-card__category" title="{category_text}"><span class="winner-card__category-line">{category_text}</span></p>'
        f'<h3 class="winner-card__name" title="{winner_text}">{winner_text}</h3>'
        '</div></article></div>'
    )
new_wrapper = '<div class="swiper-wrapper" data-winners-wrapper>' + ''.join(slides) + '</div>'
section = section[:wrapper_open] + new_wrapper + section[wrapper_close_end:]

source = source[:start] + section + source[end:]
path.write_text(source, encoding='utf-8')
print(f'Обновлён блок победителей: {len(winners)} карточек, вкладка 2025.')
