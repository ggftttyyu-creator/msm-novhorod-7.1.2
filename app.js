const state = {
  currentTab: 'locations',
  selectedId: null,
  data: window.UPPER_NOVGOROD_DATA || null
};

function el(id) {
  return document.getElementById(id);
}

function createTag(tag) {
  return `<span class="tag">${tag}</span>`;
}

function getCollection(tab, data) {
  if (tab === 'locations') return data.locations || [];
  if (tab === 'entities') return data.entities || [];
  if (tab === 'act1') return data.act1 || [];
  return data.objects || [];
}

function getFallbackVisual(tab, item) {
  const name = (item?.name || '').toLowerCase();

  if (tab === 'locations') {
    if (name.includes('громоотвод')) {
      return 'linear-gradient(135deg, #0d1220 0%, #262f56 38%, #5666aa 72%, #a8b8ff 100%)';
    }
    if (name.includes('иммигра')) {
      return 'linear-gradient(135deg, #eefbff 0%, #b1d9ff 45%, #9ed0ff 72%, #dff5ff 100%)';
    }
    if (name.includes('друнный')) {
      return 'linear-gradient(135deg, #0c0a0c 0%, #241820 44%, #5a2a2a 78%, #b86a6a 100%)';
    }
    if (name.includes('коллайдер')) {
      return 'linear-gradient(135deg, #070b18 0%, #1a1f3d 40%, #3a3f7a 72%, #8a93d8 100%)';
    }
    if (name.includes('мытово')) {
      return 'linear-gradient(135deg, #e9fff7 0%, #bdeede 46%, #9fe6d8 100%)';
    }
    if (name.includes('равнин')) {
      return 'linear-gradient(135deg, #f1fbe9 0%, #cfe9bf 46%, #a9d99a 100%)';
    }
    if (name.includes('аэропорт')) {
      return 'linear-gradient(135deg, #eaf3ff 0%, #b9d4ff 44%, #8fb6f5 100%)';
    }
    if (name.includes('новагород')) {
      return 'linear-gradient(135deg, #0c0a04 0%, #2a2008 44%, #6b5212 78%, #d8b25a 100%)';
    }
    return 'linear-gradient(135deg, #ebfcff 0%, #9bdcff 52%, #8df1de 100%)';
  }

  if (tab === 'entities') {
    if (name.includes('сверх')) {
      return 'linear-gradient(135deg, #f0fdff 0%, #a8e4ff 45%, #8cefd9 100%)';
    }
    if (name.includes('герман')) {
      return 'linear-gradient(135deg, #d9efff 0%, #85bfff 42%, #6a95d8 100%)';
    }
    if (name.includes('fog') || name.includes('туман')) {
      return 'linear-gradient(135deg, #111522 0%, #2f3457 46%, #6f7fd0 100%)';
    }
    if (name.includes('котость')) {
      return 'linear-gradient(135deg, #fff3e6 0%, #ffe0c2 44%, #c9b6ff 100%)';
    }
    if (name.includes('колибри')) {
      return 'linear-gradient(135deg, #e9fffb 0%, #bdf2ec 44%, #8fe0d8 100%)';
    }
    if (name.includes('ангел')) {
      return 'linear-gradient(135deg, #fffdf0 0%, #fff0c4 44%, #ffe08a 100%)';
    }
    return 'linear-gradient(135deg, #edf8ff 0%, #9bcfff 55%, #8ce7ff 100%)';
  }

  if (name.includes('громоотвод')) {
    return 'linear-gradient(135deg, #0f1425 0%, #313c69 44%, #9dacff 100%)';
  }
  if (name.includes('двигатели')) {
    return 'linear-gradient(135deg, #dff7ff 0%, #87cfff 45%, #6fe6d2 100%)';
  }
  if (name.includes('антенна')) {
    return 'linear-gradient(135deg, #e8f5ff 0%, #8fb8ff 50%, #8ad8ff 100%)';
  }
  if (name.includes('кофейный')) {
    return 'linear-gradient(135deg, #fff2ea 0%, #d7c0b0 42%, #9be6ff 100%)';
  }
  if (name.includes('облака')) {
    return 'linear-gradient(135deg, #f2fdff 0%, #b6ebff 48%, #a0f5e0 100%)';
  }
  return 'linear-gradient(135deg, #e5fbff 0%, #9fddff 55%, #8cf0dc 100%)';
}

function getArticleClass(tab, item) {
  const name = (item?.name || '').toLowerCase();
  if (tab === 'act1') return 'theme-act1';
  if (tab === 'locations' && name.includes('нижний новгород')) return 'theme-underworld';
  if (tab === 'locations' && name.includes('государственный')) return 'theme-government';
  if (tab === 'locations' && name.includes('стеладум')) return 'theme-stelladum';
  if (tab === 'locations' && name.includes('громоотвод')) return 'theme-lightning';
  if (tab === 'locations' && name.includes('иммигра')) return 'theme-immigration';
  if (tab === 'locations' && name.includes('друнный')) return 'theme-drunny';
  if (tab === 'locations' && name.includes('коллайдер')) return 'theme-collider';
  if (tab === 'locations' && name.includes('мытово')) return 'theme-mytovo';
  if (tab === 'locations' && name.includes('равнин')) return 'theme-plains';
  if (tab === 'locations' && name.includes('аэропорт')) return 'theme-airport';
  if (tab === 'locations' && name.includes('новагород')) return 'theme-novagorod';
  if (tab === 'locations') return 'theme-location';
  if (tab === 'entities' && name.includes('сверх')) return 'theme-super';
  if (tab === 'entities' && name.includes('герман')) return 'theme-german';
  if (tab === 'entities' && (name.includes('fog') || name.includes('туман'))) return 'theme-fog';
  if (tab === 'entities' && name.includes('котость')) return 'theme-cat';
  if (tab === 'entities' && name.includes('колибри')) return 'theme-hummingbird';
  if (tab === 'entities' && name.includes('ангел')) return 'theme-archangel';
  if (tab === 'objects' && name.includes('громоотвод')) return 'theme-lightning';
  if (tab === 'objects' && name.includes('двигатели')) return 'theme-engines';
  if (tab === 'objects' && name.includes('антенна')) return 'theme-antenna';
  if (tab === 'objects' && name.includes('кофейный')) return 'theme-coffee';
  if (tab === 'objects' && name.includes('облака')) return 'theme-cloud';
  if (tab === 'objects' && name.includes('лазер')) return 'theme-laser';
  return 'theme-default';
}

function getLayoutClass(tab, item) {
  const theme = getArticleClass(tab, item);
  if (theme === 'theme-act1' || theme === 'theme-lightning' || theme === 'theme-fog' || theme === 'theme-collider' || theme === 'theme-novagorod' || theme === 'theme-drunny') return 'mode-dark';
  return 'mode-sky';
}

function renderHero(data) {
  const featuredLocation = data.locations.find(x => x.id === data.featured.locationId) || data.locations[0];
  const featuredEntity = data.entities.find(x => x.id === data.featured.entityId) || data.entities[0];

  el('hero').innerHTML = `
    <article class="hero-card">
      <div class="hero-cover" style="background-image:url('${featuredLocation.image}')"></div>
      <div class="hero-body">
        <h2>${featuredLocation.name}</h2>
        <div class="text">${featuredLocation.description}</div>
        <div class="tags">${featuredLocation.tags.map(createTag).join('')}</div>
        <div class="quick-grid">
          <div class="quick-card"><strong>Население</strong><span class="text">${featuredLocation.population.toLocaleString('ru-RU')} жителей</span></div>
          <div class="quick-card"><strong>Площадь</strong><span class="text">${featuredLocation.areaKm2} км² активного слоя</span></div>
          <div class="quick-card"><strong>Происхождение</strong><span class="text">${featuredLocation.origin}</span></div>
        </div>
      </div>
    </article>
    <aside class="article-view">
      <h3>Главная статья о сущности</h3>
      <div class="text"><strong>${featuredEntity.name}</strong> — ${featuredEntity.summary}</div>
      <ul class="pretty">${featuredEntity.traits.map(t => `<li>${t}</li>`).join('')}</ul>
    </aside>
  `;
}

function renderList() {
  const collection = getCollection(state.currentTab, state.data);
  if (!collection.length) {
    el('list').innerHTML = '<div class="empty">Нет записей.</div>';
    el('article').innerHTML = '<div class="empty">Статья не выбрана.</div>';
    return;
  }

  if (!state.selectedId || !collection.some(item => item.id === state.selectedId)) {
    state.selectedId = collection[0].id;
  }

  el('list').innerHTML = collection.map(item => `
    <div class="list-card ${item.id === state.selectedId ? 'active' : ''}" data-id="${item.id}">
      <div class="list-title">${item.icon} ${item.name}</div>
      <div class="list-summary">${item.summary}</div>
    </div>
  `).join('');

  document.querySelectorAll('.list-card').forEach(card => {
    card.addEventListener('click', () => {
      state.selectedId = card.dataset.id;
      renderList();
    });
  });

  renderArticle();
}

function renderArticle() {
  const collection = getCollection(state.currentTab, state.data);
  const item = collection.find(x => x.id === state.selectedId);
  if (!item) {
    el('article').innerHTML = '<div class="empty">Статья не выбрана.</div>';
    return;
  }

  const themeClass = getArticleClass(state.currentTab, item);
  const layoutClass = getLayoutClass(state.currentTab, item);
  document.body.classList.remove('mode-sky', 'mode-dark');
  document.body.classList.add(layoutClass);

  const visual = item.image
    ? `background-image:url('${item.image}');`
    : `background:${getFallbackVisual(state.currentTab, item)};`;

  let extra = '';
  if (state.currentTab === 'act1') {
    extra = (item.sections || []).map(section => `
      <section class="act1-integrated-section">
        <h3>${section.heading}</h3>
        ${section.body}
      </section>`).join('');
    extra += `<p><a class="act1-open" href="act1/index.html">Открыть отдельный архив ACT1 →</a></p>`;
  } else if (state.currentTab === 'locations') {
    extra = `
      <div class="meta-block">
        <div class="meta-line"><strong>Население:</strong> ${item.population.toLocaleString('ru-RU')} жителей</div>
        <div class="meta-line"><strong>Площадь:</strong> ${item.areaKm2} км²</div>
        <div class="meta-line"><strong>Происхождение:</strong> ${item.origin}</div>
        ${item.salary ? `<div class="meta-line"><strong>Средний доход:</strong> ${item.salary}</div>` : ''}
        <div class="meta-line"><strong>Экономика:</strong><ul class="pretty">${item.economy.map(x => `<li>${x}</li>`).join('')}</ul></div>
      </div>`;
  } else if (state.currentTab === 'entities') {
    extra = `
      <div class="meta-block">
        <div class="meta-line"><strong>Роль:</strong> ${item.role}</div>
        <div class="meta-line"><strong>Ключевые черты:</strong><ul class="pretty">${item.traits.map(x => `<li>${x}</li>`).join('')}</ul></div>
      </div>`;
  } else {
    extra = `
      <div class="meta-block">
        <div class="meta-line"><strong>Системная запись объекта</strong></div>
      </div>`;
  }

  if (state.currentTab === 'locations' && item.id === 'celestial-collider') {
    extra += `
      <div class="collider-interactive">
        <div class="collider-panel">
          <div class="collider-console">
            <div class="collider-status" id="colliderStatus">СТАТУС: ОЖИДАНИЕ</div>
            <div class="collider-bar"><span id="colliderFill"></span></div>
            <div class="collider-log" id="colliderLog">Конструкция стоит на месте. Энергия не втягивается.</div>
          </div>
          <button class="collider-launch" id="colliderLaunch" type="button">⚡ Запустить Коллайдер</button>
        </div>
        <div class="weather-game">
          <h4>☁️ Погодный архив Раскола</h4>
          <p class="weather-intro">Проверь знания о погоде Верхнего Новгорода в дни Раскола. Пройдёшь — откроется архивный факт.</p>
          <div id="weatherGame"></div>
        </div>
      </div>`;
  }

  if (state.currentTab === 'locations' && item.id === 'drunny-collider') {
    extra += `
      <div class="drunny-lock">
        <div class="drunny-lock-title">🔒 ЗАКРЫТЫЙ АРХИВ</div>
        <p class="drunny-hint">Архив заблокирован. Введите ключ доступа, чтобы раскрыть содержимое. Подсказка: пароль — искажённое имя бедного района-человейника (Тучново → ?).</p>
        <div class="drunny-input-row">
          <input id="drunnyPass" class="drunny-input" type="text" placeholder="введите пароль" autocomplete="off" />
          <button id="drunnyBtn" class="drunny-btn" type="button">Раскрыть</button>
        </div>
        <div id="drunnyError" class="drunny-error"></div>
        <div id="drunnySecret" class="drunny-secret" hidden>
          <div class="drunny-secret-head">СЕКРЕТНЫЙ АРХИВ · ДОСТУП ПОДТВЕРЖДЁН</div>
          <p>Небесный Коллайдер не был самостоятельной конструкцией и не проектировался как источник энергии. Он являлся частью <strong>«Мурино»</strong> — комплекса, которого больше не существует.</p>
          <p>О факте существования Мурино не знает никто. Ни МСМ, ни их базы данных не содержат ни одной записи об этом месте. Системы облачной столицы будто вычеркнули его из памяти: на Верхнем Новгороде о Мурино не осталось даже случайных упоминаний, будто кто-то намеренно забыл его здесь, оставив лишь сам Коллайдер висеть в небе как единственную уцелевшую деталь.</p>
          <p>Единственное, что известно достоверно и что пробивается сквозь стёртые архивы: <strong>Коллайдер перерабатывал людей.</strong> Во что именно он их превращал и зачем — запись не уточняет.</p>
          <p class="drunny-cliff">▮ ЗАПИСЬ ОБРЫВАЕТСЯ. ПРОДОЛЖЕНИЕ ОТСУТСТВУЕТ В ДОСТУПНЫХ ФРАГМЕНТАХ. ▮</p>
        </div>
      </div>`;
  }

  el('article').innerHTML = `
    <article class="article-card ${themeClass}">
      <div class="article-image" style="${visual}"></div>
      <div class="article-body">
        <div class="article-top">
          <div>
            <h2>${item.icon} ${item.name}</h2>
            <div class="text">${item.summary}</div>
          </div>
          <div class="pill">${state.currentTab === 'locations' ? 'локация' : state.currentTab === 'entities' ? 'сущность' : state.currentTab === 'act1' ? 'акт 1' : 'объект'}</div>
        </div>
        <div class="tags">${(item.tags || []).map(createTag).join('')}</div>
        <div class="text">${item.description}</div>
        ${extra}
      </div>
    </article>
  `;

  if (state.currentTab === 'locations' && item.id === 'celestial-collider') {
    initCollider();
  }
  if (state.currentTab === 'locations' && item.id === 'drunny-collider') {
    initDrunny();
  }
}

function spawnParticles() {
  let overlay = document.querySelector('.collider-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'collider-overlay';
    overlay.innerHTML = '<div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>';
    document.body.appendChild(overlay);
  }
  const count = 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'collider-particle';
    const edge = Math.floor(Math.random() * 4);
    let x, y;
    if (edge === 0) { x = Math.random() * 100; y = -5; }
    else if (edge === 1) { x = 105; y = Math.random() * 100; }
    else if (edge === 2) { x = Math.random() * 100; y = 105; }
    else { x = -5; y = Math.random() * 100; }
    p.style.left = x + 'vw';
    p.style.top = y + 'vh';
    p.style.animationDuration = (1.6 + Math.random() * 1.8) + 's';
    overlay.appendChild(p);
    setTimeout(() => p.remove(), 3800);
  }
}

function initCollider() {
  const launch = document.getElementById('colliderLaunch');
  const status = document.getElementById('colliderStatus');
  const fill = document.getElementById('colliderFill');
  const log = document.getElementById('colliderLog');

  let busy = false;

  if (launch) {
    launch.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      document.body.classList.add('charging');
      status.textContent = 'СТАТУС: ВТЯГИВАНИЕ ЭНЕРГИИ';
      launch.disabled = true;
      launch.textContent = '🔄 Кольцо раскручивается…';
      spawnParticles();
      const messages = [
        'Кольцо набирает обороты…',
        'Гравитационные линзы выравниваются…',
        'Энергия втягивается из верхних слоёв…',
        'Связь с дронами прервана — они смотрят вверх…',
        'Сверх-Облочность наблюдает. Молча.',
        'Конструкция начинает уходить вверх…'
      ];
      let p = 0;
      const timer = setInterval(() => {
        p += Math.random() * 9 + 4;
        if (p >= 100) {
          p = 100;
          clearInterval(timer);
          document.body.classList.remove('charging');
          document.body.classList.add('collider-active');
          status.textContent = 'СТАТУС: АКТИВЕН';
          launch.textContent = '✅ Коллайдер питается';
          log.textContent = 'Коллайдер активен. Кольцо медленно уходит в звёзды, втягивая энергию космоса.';
        }
        fill.style.width = p + '%';
        if (p < 100) {
          log.textContent = messages[Math.min(messages.length - 1, Math.floor(p / 100 * messages.length))];
        }
        if (Math.random() < 0.5) spawnParticles();
      }, 420);
    });
  }

  const game = document.getElementById('weatherGame');
  if (game) initWeatherGame(game);
}

function initWeatherGame(container) {
  const questions = [
    {
      q: 'Что сыпался над Верхним Новгородом в первые дни Раскола?',
      opts: ['Серебристый «пепел» из застывших капель', 'Огненный град', 'Звёздная пыль снизу'],
      correct: 0,
      fact: 'В первые дни небо заменил слой рваных облаков, из которых сыпался серебристый пепел.'
    },
    {
      q: 'Сколько длилась первая большая буря Раскола над городом?',
      opts: ['5 минут', '40 дней и 40 ночей', 'Ровно сутки'],
      correct: 1,
      fact: 'Первая буря не утихала сорок дней и сорок ночей, пока Сверх-Облочность держал верхний контур.'
    },
    {
      q: 'Чем дышали жители во время облачных штормов?',
      opts: ['Туманом Fog', 'Очищенным воздухом из ВозТО', 'Звёздным ветром'],
      correct: 1,
      fact: 'Воздух шёл через очистку ВозТО — иначе штормовая взвесь пробивала бы жилые ярусы.'
    }
  ];
  const reward = 'АРХИВНЫЙ ФАКТ: в первые сорок дней Раскола над Верхним Новгородом висел рваный облачный слой, из которого сыпался серебристый «пепел» из застывших капель. Сверх-Облочность лично держал верхний контур, чтобы этот дождь не пробил жилые ярусы.';
  let idx = 0;
  let score = 0;

  function render() {
    if (idx >= questions.length) {
      container.innerHTML = `
        <div class="weather-result">
          <strong>Пройдено!</strong> Правильных ответов: ${score} из ${questions.length}.
          <div class="weather-fact">${reward}</div>
          <button class="weather-retry" type="button">↻ Пройти ещё раз</button>
        </div>`;
      container.querySelector('.weather-retry').addEventListener('click', () => { idx = 0; score = 0; render(); });
      return;
    }
    const item = questions[idx];
    container.innerHTML = `
      <div class="weather-q"><span class="weather-step">Вопрос ${idx + 1}/${questions.length}</span> ${item.q}</div>
      <div class="weather-opts">${item.opts.map((o, i) => `<button class="weather-opt" type="button" data-i="${i}">${o}</button>`).join('')}</div>
      <div class="weather-hint" id="weatherHint"></div>`;
    container.querySelectorAll('.weather-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = +btn.dataset.i;
        const hint = container.querySelector('#weatherHint');
        if (i === item.correct) {
          score++;
          hint.className = 'weather-hint ok';
          hint.textContent = '✅ ' + item.fact;
          btn.classList.add('picked-ok');
        } else {
          hint.className = 'weather-hint bad';
          hint.textContent = '⚠️ Не то. Подсказка: ' + item.fact;
          btn.classList.add('picked-bad');
        }
        container.querySelectorAll('.weather-opt').forEach(b => b.disabled = true);
        const next = document.createElement('button');
        next.className = 'weather-next';
        next.type = 'button';
        next.textContent = idx + 1 < questions.length ? 'Дальше →' : 'Финал →';
        next.addEventListener('click', () => { idx++; render(); });
        container.appendChild(next);
      });
    });
  }
  render();
}

function initDrunny() {
  const input = document.getElementById('drunnyPass');
  const btn = document.getElementById('drunnyBtn');
  const err = document.getElementById('drunnyError');
  const secret = document.getElementById('drunnySecret');
  if (!btn || !secret) return;

  function tryOpen() {
    const val = (input.value || '').trim().toLowerCase();
    if (val === 'тучево') {
      secret.hidden = false;
      err.textContent = '';
      err.className = 'drunny-error';
      btn.disabled = true;
      input.disabled = true;
      btn.textContent = '✅ Архив раскрыт';
    } else {
      secret.hidden = true;
      err.textContent = '⛔ Неверный ключ. Архив остаётся закрытым.';
      err.className = 'drunny-error bad';
    }
  }

  btn.addEventListener('click', tryOpen);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') tryOpen(); });
}

function bindTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    if (tab.tagName === 'A') return;
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.currentTab = tab.dataset.tab;
      state.selectedId = null;
      renderList();
    });
  });
}

function init() {
  if (!state.data) {
    el('article').innerHTML = '<div class="empty">Не удалось загрузить встроенные данные.</div>';
    return;
  }
  el('title').textContent = state.data.meta.title;
  el('subtitle').textContent = `${state.data.meta.subtitle} · v${state.data.meta.version}`;
  document.body.classList.add('mode-sky');
  renderHero(state.data);
  bindTabs();
  renderList();
}

init();