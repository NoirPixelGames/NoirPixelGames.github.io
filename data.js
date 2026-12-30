// Noir Pixel v2 — oyun verisi (tek kaynak: raf, katalog, oyun sayfasi, test merkezi)
window.NP = window.NP || {};
// yollar bu dosyanin konumuna gore cozulur: oyun/*.html gibi alt klasor sayfalari da ayni veriyi kullanir
NP.BASE = document.currentScript.src.replace(/data\.js(\?.*)?$/, '');
NP.url = p => p && !/^https?:/.test(p) ? new URL(p, NP.BASE).href : p;
NP.PLAY = id => `https://play.google.com/store/apps/details?id=${id}`;
NP.TEST = id => `https://play.google.com/apps/testing/${id}`;
NP.GROUP = 'https://groups.google.com/g/noirpixel-testers';
NP.MAIL = 'iletisim.noirpixel@gmail.com';

NP.STATUS = {
  out: { label: 'Yayında', cls: 'st-out' },
  live: { label: 'Ön kayıtta', cls: 'st-live' },
  test: { label: 'Kapalı test', cls: 'st-test' },
  dev: { label: 'Yapımda', cls: 'st-dev' },
  secret: { label: 'Duyurulmadı', cls: 'st-secret' },
};

NP.GAMES = [
  { slug: 'roll-dungeon', name: 'Dark Roll Dungeon', genre: 'Zar & poker RPG', status: 'live', test: true, pkg: 'com.noirpixel.pixelrolldungeon', testPage: 'test.html',
    c1: '#ff9a3c', c2: '#160c07', icon: 'img/icon_drd.webp', art: 'img/drd_feature.webp', odak: '46% 50%',
    shots: ['1_savas', '2_vurus', '3_buz_boss', '4_odul', '5_yol', '6_ates_boss', '7_dunyalar'].map(f => `img/drd_${f}.webp`),
    lede: 'Karanlık bir oda, bir mum, karşında yüzünü göstermeyen Usta. Zarlarını at, elini kur, masadan sağ kalk.',
    features: [['Zarı sen vurursun', 'Beş zar at, beğenmediklerini yeniden at. Sonra istediğin sırayla, istediğin düşmana vur.'],
      ['Sıra her şeydir', 'Ateşten sonra buz buhar olur, buzdan sonra yıldırım tam güçte seker.'],
      ['Usta seni izliyor', 'Ona karşı hile yapabilirsin. Yakalanmadığın sürece.']],
    facts: ['RPG', 'Roguelike', 'Çevrimdışı oynanır', '8 dil'] },
  { slug: 'daily-puzzles', name: 'Daily Logic Puzzles', genre: 'Günlük mantık bulmacaları', status: 'out', pkg: 'com.noirpixel.pixeldailypuzzles',
    c1: '#5b8cff', c2: '#0b1230', icon: 'img/icon_dlp.png', art: 'img/dlp_art.webp',
    shots: ['home', 'kings', 'sudoku', 'grupla'].map(n => `img/pdp_shot_${n}.jpg`),
    lede: 'On beş mantık oyunu, her gün yeni bölümler. İnternetsiz açılır; saat yok, acele yok.',
    features: [['Her sabah yeni', 'Sudoku, Nonogram, Taçlar ve daha fazlası; her gün taze bölümler.'],
      ['Serini koru', 'Günlük seri, istatistikler ve kendi rekorların.'],
      ['Sakin tasarım', 'Koyu tema, büyük yazı seçeneği, internet gerekmez.']],
    facts: ['Bulmaca', 'Günlük', 'Çevrimdışı', '16 dil'] },
  { slug: 'hype-puzzle', name: 'Hype Puzzles Online', genre: 'Parti & bilgi oyunları', status: 'live', test: true, pkg: 'com.noirpixel.pixelhypepuzzle', testPage: 'pixel-hype-puzzle/test.html',
    c1: '#FF8A1F', c2: '#0f0f43', icon: 'img/icon_hpo.webp', art: 'assets/hpo_feature.webp',
    shots: ['home', 'survey', 'quiz', 'wheel'].map(n => `../assets/php_shot_${n}.jpg`),
    lede: 'Bilgi, kelime ve çizim oyunları; hepsi sınırsız, hepsi canlı. Kim çevrimiçi gör, salona gir, rakibini yen.',
    features: [['Popüler Cevap', 'Doğruyu değil, çoğunluğun ne diyeceğini bul.'],
      ['Çiz Puanla', 'Herkese aynı konu, bir dakika süre; kazananlar ertesi sabah.'],
      ['Canlı odalar', '1v1 eşleşme ya da 6 harfli kodla arkadaşlarınla oda.']],
    facts: ['Parti', 'Bilgi yarışması', '4 dil'] },
  { slug: 'kradot-backpack', name: 'Kradot Backpack Battler', genre: 'Çanta auto-battler', status: 'out', pkg: 'com.noirpixel.kradotbackpack', testPage: 'pixel-kradot-backpack/test.html',
    c1: '#e0a64a', c2: '#150f08', icon: 'img/icon_bp.webp', art: 'img/bp_art.webp',
    shots: ['03_combat', '02_prep', '01_tooltip', '09_market', '05_heroes', '06_forge', '08_codex'].map(f => `img/bp_${f}.webp`),
    lede: 'Kradot evreninde bir çanta savaşı. Çantanı diz, eşyaları birleştir, kahramanın kendi başına savaşsın.',
    features: [['Çantan senin ordun', 'Eşyalar ızgarada yer kaplar; komşular birbirini güçlendirir.'],
      ['284 eşya, 129 füzyon', 'Hançer ve vampir dişi yan yana gelince yeni bir silah doğar.'],
      ['Gaspçı Kral’a 15 kupa', 'Dört kahraman, saha anomalileri ve diğer oyuncuların kazanan çantaları.']],
    facts: ['Otomatik savaş', '284 eşya', '4 kahraman', '30 dil'] },
  { slug: 'element-td', name: 'Element TD', genre: 'Altı elementli kule savunması', status: 'test', pkg: 'com.noirpixel.pixelelementtd', testPage: 'element-td/test.html',
    c1: '#b06bff', c2: '#0f0b1a', icon: 'img/etd_icon.webp', art: 'img/etd_art2.webp', odak: '46% 50%',
    shots: ['02_battle', '03_boss', '04_spiral', '05_build'].map(f => `img/etd_${f}.webp`),
    lede: 'İki element yan yana gelir, yeni bir kule doğar. Altı elementle başla, 175 güce ulaş, yolu kimseye bırakma.',
    features: [['Simyayla kur', 'Ateşle toprak lav olur. Beş kademeli tarif ağacının gerisini sen bul.'],
      ['Altı harita', 'Her yol başka bir yerleşim ister. Yıldız topladıkça yenisi açılır.'],
      ['Dört mod', 'Sefer, haftalık meydan okuma, bitmeyen dalgalar ve yapay zekâya karşı düello.']],
    facts: ['Kule savunması', 'Strateji', '30 dil'] },
  { slug: 'kradot-td', name: 'Kradot TD', genre: 'Şerit savunması', status: 'dev', mono: 'TD', c1: '#c43c3c', c2: '#140909',
    lede: 'Kradot evreninde şeridini kur, ekonomini büyüt, rakibine akın gönder.' },
  { slug: 'fm', name: 'FM', genre: 'Futbol menajerliği · çalışma adı', status: 'dev', mono: 'FM', c1: '#3ddc84', c2: '#07140d',
    lede: 'Kadronu kur, taktiğini seç, sezonu yönet.' },
  { slug: 'doomsday', name: 'Doomsday Shelter', genre: 'Hayatta kalma', status: 'out', pkg: 'com.noirpixel.doomsdayshelter', testPage: 'pixel-doomsday-shelter/test.html',
    c1: '#ff4a3d', c2: '#0a0c18', icon: 'img/icon_dds.png', art: 'img/dds_feature.jpg', odak: '68% 50%',
    shots: ['1_yagma', '2_olay', '3_sefer', '4_kostumler', '5_telsiz', '6_harita', '7_son'].map(f => `img/dds_${f}.webp`),
    lede: 'Sirenler çaldı! 60 saniyede aileni ve erzakını topla, sığınakta hayatta kal.',
    features: [['60 saniye', 'Sirenler çalarken evden kimi ve neyi alacağını sen seç.'],
      ['Sığınakta günler', 'Erzakı paylaştır, olaylara karar ver, günleri say.'],
      ['Liderini seç', 'Ailenin başına kimin geçtiği bütün oyunu değiştirir.'],
      ['Günün evi', 'Her gün herkese aynı ev. Günlük ve haftalık görevleri bitir, damga topla, kostüm kazan.'],
      ['Seferler', 'Telsizi dinle, haritadan bir yer seç, erzak için dışarı çık. Dönüş garanti değil.'],
      ['Kaydın seninle', 'Play Games ile giriş yap: kaydın buluta yedeklensin, adın skor tablosuna yazılsın.']],
    facts: ['Hayatta kalma', 'Tek oyunculu', 'Çevrimdışı', '12 farklı son', '30 dil'] },
  { slug: 'mars-sweepers', name: 'Mars Sweepers', genre: 'Mars’ta hayatta kalma', status: 'dev', mono: 'MS', c1: '#ff7a3d', c2: '#170a06', art: 'img/mars_sonra.webp',
    shots: [1, 2, 3, 4, 5].map(n => `img/mars_shot_${n}.webp`),
    lede: 'Kızıl tozu süpür, Hab’ını kur, patatesini yetiştir. Mars’ı adım adım yaşanır bir yere çevir.' },
  { slug: 'ludus', name: 'Ludus Ascendant', genre: 'Gladyatör okulu yönetimi', status: 'dev', mono: 'LU', c1: '#d4a04a', c2: '#160e07', art: 'img/ludus_art.webp', odak: '84% 50%',
    shots: ['ludus_gece', 'ludus_arena'].map(f => `img/${f}.webp`),
    lede: 'Bir gladyatör okulunun başındasın. Savaşçılarını seç, eğit, arenaya çıkar; kalabalığı ve hamilerini memnun tut.' },
  { slug: 'border-protocol', name: 'Border Protocol', genre: 'Gümrük memuru', status: 'test', pkg: 'com.noirpixel.borderprotocol', testPage: 'test-merkezi.html',
    c1: '#4fb7d4', c2: '#07131a', icon: 'img/icon_border.webp', art: 'img/border_masa.webp',
    shots: ['masa', 'xray', 'valiz', 'tarama'].map(f => `img/border_${f}.webp`),
    lede: 'Gece vardiyası başladı, Kabin 4 senin. Belgeleri karşılaştır, valizi X-ray’den geçir, mührü bas. Kararların sabah gazetesinde.',
    features: [['Her yolcunun bir hikâyesi var', 'Bazıları yalan söylüyor. Pasaport, bilet ve beyan birbirini tutuyor mu, sen bak.'],
      ['Altı cihaz, tek karar', 'X-ray, vücut tarayıcı, parmak izi, iyon testi, UV ve sorgu. Sonra onay, ret ya da gözaltı.'],
      ['Eve dönünce bitmiyor', 'Kira, ısınma, Elif’in tedavisi. Rüşveti geri çevirmek kolay mı, ay sonunda anlarsın.']],
    facts: ['Tek oyunculu', 'Strateji'] },
  { slug: 'kayip-esya', name: 'Kayıp Eşya Bürosu', genre: 'Dedektiflik · çalışma adı', status: 'dev', mono: 'KE', c1: '#d9a441', c2: '#0e1410', art: 'img/kayip_masa.webp',
    shots: ['masa', 'raf', 'pano'].map(f => `img/kayip_${f}.webp`),
    lede: 'Gece treninden kalan eşyalar senin tezgâhında. Sahibi olduğunu söyleyen çok, doğru söyleyen bir kişi.' },
  { slug: 'kraliyet-tadimcisi', name: 'Kraliyet Tadımcısı', genre: 'Zehir ve şüphe · çalışma adı', status: 'dev', mono: 'KT', c1: '#d84a4a', c2: '#170808',
    shots: ['v5_center', 'v5_left', 'p5_accuse', 'p1_title'].map(f => `img/tadimci_${f}.webp`),
    lede: 'Kral sofraya oturdu, ilk kaşık senin. Zehri bul, zehirleyeni bul. Bulamazsan mezar taşına ne yazacaklarını biz yazdık.' },
  { slug: 'survivor-island', name: 'Survivor Island', genre: 'Ada aksiyonu', status: 'dev', mono: 'SI', c1: '#4fd18b', c2: '#06150f', art: 'img/ada_1.webp',
    shots: [1, 2, 3].map(n => `img/ada_${n}.webp`),
    lede: 'Yokuş aşağı kay, zıpla, hızını kaybetme. Ada peşinde; her seviyede üç güçten birini seçersin.' },
  { slug: 'gizli-1', name: 'Duyurulmamış proje', genre: 'Taşlar diziliyor', status: 'secret', mono: '?', c1: '#ff8a1f', c2: '#14120d' },];

NP.GAMES.forEach(g => {
  ['icon', 'art', 'testPage'].forEach(k => { if (g[k]) g[k] = NP.url(g[k]); });
  if (g.shots) g.shots = g.shots.map(NP.url);
  g.page = NP.url(`oyun.html?g=${g.slug}`);
});
// durum rozetleri: on kayittaki oyun ayni anda kapali testte de olabilir (test: true)
NP.chips = g => `<span class="st ${NP.STATUS[g.status].cls}">${NP.STATUS[g.status].label}</span>` +
  (g.test && g.status !== 'test' ? '<span class="st st-test">Kapalı test</span>' : '');
// sayilar sayfalara buradan basilir (data-count="..."): elle yazilan "2 on kayitta" eskimesin
NP.count = k => k === 'all' ? NP.GAMES.length
  : k === 'test' ? NP.GAMES.filter(g => g.status === 'test' || g.test).length
  : NP.GAMES.filter(g => g.status === k).length;
// eski adresler (pixel- onekli ve degisen adlar) de calisir
NP.ALIAS = { airport: 'border-protocol', 'dark-roll-dungeon': 'roll-dungeon' };
NP.game = slug => slug && NP.GAMES.find(g => g.slug === (NP.ALIAS[slug] || String(slug).replace(/^pixel-/, '')));

// oyunun kendi karesi; gorseli olmayan oyunda yalniz adi
NP.kare = g => { const s = g.art || (g.shots && g.shots[0]); return `<span class="g-art"${g.odak ? ` style="--p:${g.odak}"` : ''}>${s ? `<img src="${s}" alt="" loading="lazy">` : `<span class="notranslate">${g.status === 'secret' ? '?' : g.name}</span>`}</span>`; };
NP.card = g => {
  const t = g.status === 'secret' ? 'div' : 'a';
  return `<${t} class="gcard"${t === 'a' ? ` href="${g.page}"` : ''}>${NP.kare(g)}<b>${g.name}</b><small>${g.genre}</small><span class="sts">${NP.chips(g)}</span></${t}>`;
};
NP.satir = g => `<a class="satir" href="${g.page}">${NP.kare(g)}<b>${g.name}</b><small>${g.genre}</small></a>`;
