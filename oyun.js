// Oyun sayfasi: oyun.html?g=slug ve oyun/<slug>.html ayni betigi kullanir
(() => {
  // oyun/<slug>.html kopyalari slug'i body'de tasir; oyun.html ?g= ile calisir
  const g = NP.game(document.body.dataset.slug || new URLSearchParams(location.search).get('g')) || NP.GAMES[0];
  const U = NP.url;
  document.title = `${g.name} — Noir Pixel Games`;
  document.querySelector('meta[name=description]').content = g.lede || g.genre;

  const cta = g.status === 'out'
    ? `<a class="btn solid" href="${NP.PLAY(g.pkg)}" target="_blank" rel="noopener">Google Play’de indir <span class="arr">↗</span></a>`
    : g.status === 'live'
    ? `<a class="btn solid" href="${NP.PLAY(g.pkg)}" target="_blank" rel="noopener">Google Play’de ön kayıt <span class="arr">↗</span></a>${g.test ? `<a class="btn" href="${g.testPage || U('test-merkezi.html')}">Kapalı teste katıl</a>` : ''}`
    : g.status === 'test'
    ? `<a class="btn solid" href="${g.testPage || U('test-merkezi.html')}">Testçi ol <span class="arr">→</span></a><a class="btn" href="${U('test-merkezi.html')}">Test merkezi</a>`
    : `<a class="btn solid" href="${NP.GROUP}" target="_blank" rel="noopener">Haberdar ol <span class="arr">↗</span></a>`;
  const steps = g.status === 'live'
    ? [['Play sayfasını aç', 'Google Play’de oyunun sayfasına git.'], ['“Ön kayıt”a dokun', 'Çıkış günü otomatik yüklenir.'], ['Ödülünü al', 'Ön kayıt ödülü ilk açılışta seni bekler.']]
    : g.status === 'test'
    ? [['Gruba katıl', 'Play Store’da kullandığın Google hesabıyla test grubuna katıl.'], ['Testçi ol', 'Test sayfasında “Test kullanıcısı ol”a dokun.'], ['14 gün yüklü tut', 'Geri bildirimin oyunu şekillendirir.']]
    : null;

  const i = NP.GAMES.indexOf(g), next = NP.GAMES.slice(i + 1).concat(NP.GAMES).find(x => x.status !== 'secret' && x !== g);

  document.getElementById('app').innerHTML = `
  ${g.art ? `<div class="g-kapak"${g.odak ? ` style="--p:${g.odak}"` : ''}><img src="${g.art}" alt=""></div>` : ''}
  <section class="g-bas"><div class="wrap">
    <h1 class="display">${g.name}</h1>
    <div class="yan"><p class="lede">${g.lede || ''}</p><span class="sts">${NP.chips(g)}</span><div class="btns">${cta}</div></div>
  </div></section>

  ${g.shots ? `<div class="shots" tabindex="0" role="region" aria-label="${g.name} ekran görüntüsü">${g.shots.map(s => `<img src="${s}" alt="${g.name} ekran görüntüsü" loading="lazy">`).join('')}</div>` : ''}

  ${g.features ? `<section class="section"><div class="wrap">
    <div class="cols">${g.features.map(f => `<div class="item"><h3 class="h3">${f[0]}</h3><p>${f[1]}</p></div>`).join('')}</div>
    ${g.facts ? `<div class="chips" style="margin-top:48px">${g.facts.map(f => `<span>${f}</span>`).join('')}</div>` : ''}
  </div></section>` : ''}

  ${steps ? `<section class="section" style="background:var(--bg-2)"><div class="wrap">
    <div class="head"><h2 class="h2">${g.status === 'live' ? 'Çıkışta <em>ilk</em> sen oyna' : 'Herkesten <em>önce</em> oyna'}</h2></div>
    <div class="steps">${steps.map(s => `<div class="step"><b>${s[0]}</b><p>${s[1]}</p></div>`).join('')}</div>
  </div></section>` : ''}

  ${next ? `<section class="section"><div class="wrap next">
    <a href="${next.page}"><span class="muted">Sıradaki</span><div class="h3 notranslate">${next.name}</div></a>
    <a class="link" href="${U('oyunlar.html')}">← Tüm oyunlar</a>
  </div></section>` : ''}`;

  NP.reveal();
})();
