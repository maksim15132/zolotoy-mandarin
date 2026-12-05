from pathlib import Path
import importlib.util
print('bs4', bool(importlib.util.find_spec('bs4')))
s=Path('index.html').read_text(encoding='utf-8')
start=s.index('<section class="winners"')
end=s.index('</section>',start)+len('</section>')
print('start',start,'length to first close',end-start)
print(s[start:start+900])
print('tail',s[end-300:end+180])
