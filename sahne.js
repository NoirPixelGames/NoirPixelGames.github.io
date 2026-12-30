// Ana sayfa sahneleri: her oyundan oynanabilir bir an. Degerler oyunlarin kaynagindan (sahne-veri.js, dice_rules.gd).
(() => {
  const V = NP.SAHNE, $ = s => document.querySelector(s);
  const lang = () => document.documentElement.dataset.lang || 'tr';
  const ad = o => o[lang()] || o.en;
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yaz = (el, html) => { const s = document.createElement('span'); s.innerHTML = html; el.replaceChildren(s); NP.translate(); };

  /* 1. Zarlar */
  (() => {
    const masa = $('#zarlar'), el = $('#el'), carpan = $('#carpan'), usta = $('#usta'), at = $('#at');
    if (!masa) return;
    const YUZ = { 1: [0, 0], 2: [0, -90], 3: [90, 0], 4: [-90, 0], 5: [0, 90], 6: [0, 180] };
    const NOKTA = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    const TUR = ['demir', 'kemik', 'ates', 'buz', 'zehir'];
    let deger = [6, 6, 5, 6, 6], tut = [false, false, false, false, false], hak = -1, donme = [0, 0, 0, 0, 0], mesgul = false;
    masa.innerHTML = TUR.map((t, i) => `<button class="zar ${t}" aria-pressed="false" data-i="${i}"><span class="kup">${[1, 2, 3, 4, 5, 6].map(n =>
      `<i class="y${n}">${Array.from({ length: 9 }, (_, k) => `<b${NOKTA[n].includes(k) ? ' class="n"' : ''}></b>`).join('')}</i>`).join('')}</span></button>`).join('');
    const zar = [...masa.children];
    const koy = i => {
      const [x, y] = YUZ[deger[i]];
      zar[i].firstElementChild.style.transform = `rotateX(${x + donme[i] * 360}deg) rotateY(${y + donme[i] * 360}deg)`;
      zar[i].setAttribute('aria-label', deger[i]);
    };
    // dice_rules.gd ile ayni sira ve carpanlar (tek tur zar varsayilir, renk eli yok)
    const hesap = v => {
      const c = [1, 2, 3, 4, 5, 6].map(n => v.filter(x => x === n).length).filter(Boolean).sort((a, b) => b - a);
      const u = [...new Set(v)].sort(); let seri = 1, en = 1;
      for (let k = 1; k < u.length; k++) { seri = u[k] === u[k - 1] + 1 ? seri + 1 : 1; en = Math.max(en, seri); }
      return c[0] === 5 ? ['Beşli', 4.5] : c[0] === 4 ? ['Kare', 3] : c[0] === 3 && c[1] === 2 ? ['Dolu ev', 2.5] : en === 5 ? ['Tam kent', 2.3]
        : en === 4 ? ['Kent', 2] : c[0] === 3 ? ['Üçlü', 1.5] : c[0] === 2 && c[1] === 2 ? ['Döper', 1.25] : c[0] === 2 ? ['Per', 1.1] : ['Boş el', 1];
    };
    const goster = () => {
      const [n, m] = hesap(deger);
      yaz(el, n); carpan.textContent = '×' + m;
      if (hak >= 0) yaz(usta, m >= 3 ? 'Usta sustu.' : m >= 1.5 ? 'Usta bekliyor.' : 'Usta gülüyor.');
      yaz(at, hak < 0 ? 'Zarları at' : hak ? 'Kalanı yeniden at' : 'Yeni el');
      $('#hak').textContent = hak > 0 ? '●'.repeat(hak) + '○'.repeat(2 - hak) : '';
    };
    const secim = () => zar.forEach((z, i) => z.setAttribute('aria-pressed', tut[i]));
    at.addEventListener('click', () => {
      if (mesgul) return;
      if (hak <= 0) { tut = tut.map(() => false); hak = 2; } else hak--;
      if (tut.every(Boolean)) tut = tut.map(() => false);
      secim(); mesgul = true; masa.classList.add('atiliyor');
      deger = deger.map((d, i) => tut[i] ? d : 1 + Math.floor(Math.random() * 6));
      zar.forEach((z, i) => { if (!tut[i]) { donme[i] += 1 + (i % 2); z.style.setProperty('--g', `${i * 60}ms`); koy(i); } });
      setTimeout(() => { mesgul = false; masa.classList.remove('atiliyor'); goster(); }, sakin ? 0 : 1250);
    });
    masa.addEventListener('click', e => {
      const z = e.target.closest('.zar'); if (!z || mesgul || hak <= 0) return;
      tut[+z.dataset.i] = !tut[+z.dataset.i]; secim();
    });
    zar.forEach((_, i) => koy(i)); goster();
  })();

  /* 2. Siginak: dort yer */
  (() => {
    const raf = $('#esyalar'), goz = $('#gozler'), son = $('#geride'), kapi = $('#kapi');
    if (!raf) return;
    let al = [], kapandi = false;
    const dolu = () => al.reduce((t, k) => t + V.esya[k].yer, 0);
    const ciz = () => {
      raf.innerHTML = Object.entries(V.esya).map(([k, e]) => `<button class="esya notranslate${al.includes(k) ? ' alindi' : ''}" data-k="${k}" aria-pressed="${al.includes(k)}"${kapandi ? ' disabled' : ''}>
        <img src="img/sahne/${k}.webp" alt="" width="88" height="88" loading="lazy"><small>${ad(e.ad)}</small><i>${'▪'.repeat(e.yer)}</i></button>`).join('');
      goz.innerHTML = al.map(k => `<span class="goz dolu" style="grid-column:span ${V.esya[k].yer}"><img src="img/sahne/${k}.webp" alt=""></span>`).join('') + '<span class="goz"></span>'.repeat(4 - dolu());
      kapi.disabled = !al.length && !kapandi;
      yaz(kapi, kapandi ? 'Baştan' : 'Kapıyı kapat');
      const kalan = Object.keys(V.esya).filter(k => !al.includes(k)).slice(0, 3);
      son.hidden = !kapandi;
      if (kapandi) { son.innerHTML = `<b>Geride kalanlar</b><ul class="notranslate">${kalan.map(k => `<li><img src="img/sahne/${k}.webp" alt=""><span><b>${ad(V.esya[k].ad)}</b>${ad(V.esya[k].soz)}</span></li>`).join('')}</ul>`; NP.translate(); }
    };
    raf.addEventListener('click', e => {
      const b = e.target.closest('.esya'); if (!b || kapandi) return;
      const k = b.dataset.k;
      if (al.includes(k)) al = al.filter(x => x !== k);
      else if (dolu() + V.esya[k].yer > 4) { b.classList.remove('sigmaz'); void b.offsetWidth; b.classList.add('sigmaz'); goz.classList.remove('sigmaz'); void goz.offsetWidth; goz.classList.add('sigmaz'); return; }
      else al.push(k);
      ciz(); raf.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true });
    });
    kapi.addEventListener('click', () => { if (kapandi) { kapandi = false; al = []; } else kapandi = true; ciz(); });
    addEventListener('np-lang', ciz); ciz();
  })();

  /* 3. Simya: iki element */
  (() => {
    const kutu = $('#elementler'), pota = $('#pota'), say = $('#bulunan');
    if (!kutu) return;
    const TEMEL = ['fire', 'water', 'earth', 'air', 'light', 'dark'], hepsi = Object.keys(V.tarif).length, bul = new Set();
    let sec = [], sonuc = null;
    const im = e => `<img src="img/sahne/e_${e}.webp" alt="" width="96" height="96">`;
    const ciz = () => {
      kutu.innerHTML = TEMEL.map(e => `<button class="elem" data-e="${e}">${im(e)}<small>${ad(V.el[e])}</small></button>`).join('');
      const y = i => sec[i] ? im(sec[i]) : '';
      pota.innerHTML = `<span class="yuva${sec[0] ? ' dolu' : ''}">${y(0)}</span><em>+</em><span class="yuva${sec[1] ? ' dolu' : ''}">${y(1)}</span><em>=</em><span class="yuva cikan${sonuc ? ' dolu' : ''}">${sonuc ? im(sonuc) : '?'}</span><strong>${sonuc ? ad(V.el[sonuc]) : ''}</strong>`;
      say.textContent = `${bul.size} / ${hepsi}`;
    };
    kutu.addEventListener('click', e => {
      const b = e.target.closest('.elem'); if (!b) return;
      if (sec.length === 2) { sec = []; sonuc = null; }
      sec.push(b.dataset.e);
      if (sec.length === 2) { sonuc = V.tarif[[...sec].sort().join('+')]; bul.add(sonuc); }
      ciz(); kutu.querySelector(`[data-e="${b.dataset.e}"]`).focus({ preventScroll: true });
    });
    addEventListener('np-lang', ciz); ciz();
  })();

  /* 4. Mars: surgu */
  (() => { const m = $('#mars'); if (m) m.querySelector('input').addEventListener('input', e => m.style.setProperty('--x', e.target.value + '%')); })();

  /* 5. Kabin 4 */
  (() => {
    const s = $('#hukum'); if (!s) return;
    document.querySelectorAll('[data-karar]').forEach(b => b.addEventListener('click', () => {
      const dogru = b.dataset.karar === 'tut';
      $('#kabin').dataset.muhur = b.dataset.karar;
      yaz(s, dogru ? 'Doğru karar. Arananlar bülteninde “Alexander Weber” bilinen bir sahte kimlik.' : 'Geçti. Arananlar bültenine baksaydın adını sahte kimlik olarak görecektin. Yarınki gazeteyi sen de okuyacaksın.');
    }));
  })();

  /* sekmeler: tek oda, bes oyun */
  const oda = $('#oda'), sek = [...document.querySelectorAll('.sekmeler button')];
  const sec = b => {
    sek.forEach(x => { const s = x === b; x.setAttribute('aria-selected', s); x.tabIndex = s ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !s; if (s) oda.style.setProperty('--oda', p.dataset.oda); });
    b.parentElement.scrollTo({ left: b.offsetLeft - 40, behavior: sakin ? 'auto' : 'smooth' });
  };
  sek.forEach((b, i) => {
    b.addEventListener('click', () => sec(b));
    b.addEventListener('keydown', e => { const y = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (y) { const n = sek[(i + y + sek.length) % sek.length]; sec(n); n.focus(); } });
  });
})();
