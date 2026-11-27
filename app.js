/* The Happiest Coffee — interactions
   Vanilla JS, no dependencies, no build step. */

(function () {
  'use strict';

  /* ------------------------------------------------------------------ i18n */

  const I18N = {
    en: {
      'meta.title': 'The Happiest Coffee | Specialty coffee & brunch in Parede',
      'meta.desc': 'Specialty coffee and slow brunch on Rua Vasco da Gama, 213, Parede. Claim 10% off your first visit — valid until 31 December 2026.',
      'nav.offer': 'Get the coupon',
      'nav.coffee': 'Coffee',
      'nav.brunch': 'Brunch',
      'nav.space': 'The space',
      'nav.visit': 'Visit',
      'hero.eyebrow': 'Specialty coffee & brunch · Parede, Portugal',
      'hero.intro': 'Single-origin espresso, slow brunch and blue window seats on Rua Vasco da Gama. Come for the first cup, stay for the second.',
      'hero.cta1': 'Claim 10% off',
      'hero.cta2': 'See the brunch',
      'hero.hours': 'Every day · 09:00–17:00',
      'hero.figcap': 'Flat white · 09:12',
      'ticker.address': 'RUA VASCO DA GAMA 213',
      'ticker.city': 'PAREDE · PORTUGAL',
      'ticker.origin': 'SINGLE ORIGIN',
      'ticker.brunch': 'BRUNCH ALL DAY',
      'ticker.takeaway': 'TAKEAWAY CUPS',
      'ticker.dogs': 'DOGS WELCOME',
      'offer.eyebrow': 'A small happiness',
      'offer.title': 'Ten percent off, simply for walking in.',
      'offer.lead': 'Show the coupon at the counter on your first visit — coffee, brunch, or the whole table. Screenshot it, keep it, come back before the last day of 2026.',
      'offer.step1': 'Save the code or screenshot it',
      'offer.step2': 'Show it when you order',
      'offer.step3': '10% comes off the bill',
      'offer.cta': 'Get my coupon',
      'offer.note': 'One coupon per table, per visit. Not combinable with other offers.',
      'ticket.kicker': 'Welcome gift',
      'ticket.off': 'off your first visit',
      'ticket.code': 'Your code',
      'ticket.valid': 'Valid until 31 December 2026',
      'coffee.eyebrow': '01 — The coffee',
      'coffee.title': 'Pulled slow,<br>drunk slowly.',
      'coffee.lead': 'A rotating single origin on filter, a house blend on espresso, and milk that behaves. Beans roasted around Lisbon, ground to order, never left standing.',
      'coffee.figcap': 'Behind the bar, 08:50',
      'coffee.beans': 'House blend · 70% arabica',
      'menu.espresso': 'Espresso',
      'menu.cortado': 'Cortado',
      'menu.flat': 'Flat white',
      'menu.latte': 'Latte',
      'menu.v60': 'Filter V60',
      'menu.cold': 'Cold brew',
      'menu.eyebrow': 'On the menu',
      'menu.note': 'Oat, almond or lactose-free milk + €0.40',
      'brunch.eyebrow': '02 — The brunch',
      'brunch.title': 'Everything on toast,<br>mostly.',
      'brunch.lead': 'Sourdough from the bakery two doors down, eggs from the market on Saturdays, and a pastel de nata that never makes it to the afternoon.',
      'dish1.title': 'Banana pancakes',
      'dish1.desc': 'Blueberries, maple, a spoon of crème fraîche.',
      'dish2.title': 'Salmon toast',
      'dish2.desc': 'Cold-smoked salmon, soft egg, dill, lemon zest.',
      'dish3.title': 'Green toast',
      'dish3.desc': 'Avocado, soft egg, rocket, toasted seeds, chilli oil.',
      'space.eyebrow': '03 — The space',
      'space.title': 'A blue room,<br>a lot of light.',
      'space.cap1': 'The window bench · best light from 10:00',
      'space.cap2': 'Slow mornings, third table from the door',
      'space.cap3': 'Takeaway, if you must',
      'space.cap4': 'Croissant, before it sells out',
      'space.quote': '“A café is a room where nobody minds if you stay for the second cup.”',
      'visit.eyebrow': '04 — Visit',
      'visit.title': 'Come by.',
      'visit.lead': 'Number 213, on the quiet stretch of Rua Vasco da Gama. Two minutes from the seafront, ten from the train. No bookings — just come in.',
      'visit.addrLabel': 'Where',
      'visit.hoursLabel': 'Hours',
      'visit.goodLabel': 'Good to know',
      'visit.hours': 'Monday to Sunday · 09:00–17:00',
      'visit.good': 'Walk-ins only. Dogs welcome. Cards accepted.',
      'visit.maps': 'Open in Maps',
      'visit.figcap': 'Eggs benedict, table four, Sunday',
      'footer.line': 'Specialty coffee & brunch · Parede, Portugal',
      'footer.coupon': '10% coupon',
      'footer.made': 'Made with too much coffee.',
      'coupon.kicker': 'Welcome gift · The Happiest Coffee',
      'coupon.off': 'off your first visit',
      'coupon.desc': 'Coffee, brunch, or the whole table. Show the code at the counter and we’ll take 10% off the bill.',
      'coupon.codeLabel': 'Your code',
      'coupon.copy': 'Copy',
      'coupon.copied': 'Copied',
      'coupon.valid': 'Valid until 31 December 2026',
      'coupon.terms': 'One coupon per table, per visit. Not combinable with other offers. Valid in store and on takeaway.',
      'coupon.stub': 'No sign-up. No app. Just this.',
      'coupon.claim': 'Claim my 10%',
      'coupon.claimed': 'Claimed — show this screen',
      'coupon.later': 'Maybe later',
      'fab.text': 'coupon',
      'toast.copied': 'Code copied — see you soon.',
      'toast.saved': 'Coupon saved. Screenshot it or just show this page.'
    },

    pt: {
      'meta.title': 'The Happiest Coffee | Café de especialidade na Parede',
      'meta.desc': 'Café de especialidade e brunch na Rua Vasco da Gama, 213, Parede. 10% de desconto na sua primeira visita — válido até 31 de dezembro de 2026.',
      'nav.offer': 'Obter o cupão',
      'nav.coffee': 'Café',
      'nav.brunch': 'Brunch',
      'nav.space': 'O espaço',
      'nav.visit': 'Visitar',
      'hero.eyebrow': 'Café de especialidade e brunch · Parede, Portugal',
      'hero.intro': 'Espresso de origem única, brunch sem pressa e lugares azuis à janela, na Rua Vasco da Gama. Venha pela primeira chávena, fique pela segunda.',
      'hero.cta1': 'Quero 10% de desconto',
      'hero.cta2': 'Ver o brunch',
      'hero.hours': 'Todos os dias · 09:00–17:00',
      'hero.figcap': 'Flat white · 09:12',
      'ticker.origin': 'ORIGEM ÚNICA',
      'ticker.brunch': 'BRUNCH TODO O DIA',
      'ticker.takeaway': 'PARA LEVAR',
      'ticker.dogs': 'CÃES BEM-VINDOS',
      'offer.eyebrow': 'Uma pequena felicidade',
      'offer.title': 'Dez por cento, só por entrar.',
      'offer.lead': 'Mostre o cupão ao balcão na sua primeira visita — café, brunch ou a mesa toda. Tire uma captura de ecrã, guarde-o e volte antes do último dia de 2026.',
      'offer.step1': 'Guarde o código ou tire uma captura',
      'offer.step2': 'Mostre-o ao pedir',
      'offer.step3': '10% saem da conta',
      'offer.cta': 'Quero o meu cupão',
      'offer.note': 'Um cupão por mesa e por visita. Não acumulável com outras promoções.',
      'ticket.kicker': 'Oferta de boas-vindas',
      'ticket.off': 'na sua primeira visita',
      'ticket.code': 'O seu código',
      'ticket.valid': 'Válido até 31 de dezembro de 2026',
      'coffee.eyebrow': '01 — O café',
      'coffee.title': 'Tirado devagar,<br>bebido ainda mais devagar.',
      'coffee.lead': 'Uma origem única no filtro, um lote da casa no espresso e leite que se comporta. Grão torrado nos arredores de Lisboa, moído no momento.',
      'coffee.figcap': 'Atrás do balcão, 08:50',
      'coffee.beans': 'Lote da casa · 70% arábica',
      'menu.espresso': 'Espresso',
      'menu.cortado': 'Cortado',
      'menu.flat': 'Flat white',
      'menu.latte': 'Galão',
      'menu.v60': 'Filtro V60',
      'menu.cold': 'Cold brew',
      'menu.eyebrow': 'Na carta',
      'menu.note': 'Leite de aveia, amêndoa ou sem lactose + 0,40 €',
      'brunch.eyebrow': '02 — O brunch',
      'brunch.title': 'Quase tudo<br>em pão.',
      'brunch.lead': 'Pão de fermentação natural da padaria duas portas abaixo, ovos do mercado ao sábado e um pastel de nata que nunca chega à tarde.',
      'dish1.title': 'Panquecas de banana',
      'dish1.desc': 'Mirtilos, bordo e uma colher de crème fraîche.',
      'dish2.title': 'Torrada de salmão',
      'dish2.desc': 'Salmão fumado a frio, ovo mole, endro e raspa de limão.',
      'dish3.title': 'Torrada verde',
      'dish3.desc': 'Abacate, ovo mole, rúcula, sementes tostadas e azeite picante.',
      'space.eyebrow': '03 — O espaço',
      'space.title': 'Uma sala azul,<br>muita luz.',
      'space.cap1': 'O banco da janela · melhor luz a partir das 10:00',
      'space.cap2': 'Manhãs lentas, terceira mesa a contar da porta',
      'space.cap3': 'Para levar, se tiver mesmo de ser',
      'space.cap4': 'Croissant, antes que esgote',
      'space.quote': '“Um café é uma sala onde ninguém se importa se ficar para a segunda chávena.”',
      'visit.eyebrow': '04 — Visitar',
      'visit.title': 'Passe por cá.',
      'visit.lead': 'Número 213, no troço sossegado da Rua Vasco da Gama. Dois minutos do mar, dez do comboio. Sem reservas — entre.',
      'visit.addrLabel': 'Onde',
      'visit.hoursLabel': 'Horário',
      'visit.goodLabel': 'Bom saber',
      'visit.hours': 'Segunda a domingo · 09:00–17:00',
      'visit.good': 'Sem reservas. Cães bem-vindos. Aceitamos cartões.',
      'visit.maps': 'Abrir no Maps',
      'visit.figcap': 'Ovos benedict, mesa quatro, domingo',
      'footer.line': 'Café de especialidade e brunch · Parede, Portugal',
      'footer.coupon': 'Cupão de 10%',
      'footer.made': 'Feito com café a mais.',
      'coupon.kicker': 'Oferta de boas-vindas · The Happiest Coffee',
      'coupon.off': 'na sua primeira visita',
      'coupon.desc': 'Café, brunch ou a mesa toda. Mostre o código ao balcão e tiramos 10% da conta.',
      'coupon.codeLabel': 'O seu código',
      'coupon.copy': 'Copiar',
      'coupon.copied': 'Copiado',
      'coupon.valid': 'Válido até 31 de dezembro de 2026',
      'coupon.terms': 'Um cupão por mesa e por visita. Não acumulável. Válido no espaço e para levar.',
      'coupon.stub': 'Sem registo. Sem app. Só isto.',
      'coupon.claim': 'Quero os meus 10%',
      'coupon.claimed': 'Reservado — mostre este ecrã',
      'coupon.later': 'Talvez mais tarde',
      'fab.text': 'cupão',
      'toast.copied': 'Código copiado — até já.',
      'toast.saved': 'Cupão guardado. Tire uma captura ou mostre esta página.'
    },

    zh: {
      'meta.title': 'The Happiest Coffee | 精品咖啡与早午餐 · Parede',
      'meta.desc': '葡萄牙 Parede 的精品咖啡与早午餐，Rua Vasco da Gama 213 号。首次到店领取 10% 优惠券，有效期至 2026 年 12 月 31 日。',
      'nav.offer': '领取优惠券',
      'nav.coffee': '咖啡',
      'nav.brunch': '早午餐',
      'nav.space': '空间',
      'nav.visit': '到店',
      'hero.eyebrow': '精品咖啡与早午餐 · 葡萄牙 Parede',
      'hero.intro': '单一产地浓缩、不赶时间的早午餐，还有 Rua Vasco da Gama 上的蓝色窗边座位。为第一杯而来，为第二杯留下。',
      'hero.cta1': '领取 10% 优惠',
      'hero.cta2': '看看早午餐',
      'hero.hours': '每天 · 09:00–17:00',
      'hero.figcap': '馥芮白 · 09:12',
      'ticker.city': 'PAREDE · 葡萄牙',
      'ticker.origin': '单一产地',
      'ticker.brunch': '全天早午餐',
      'ticker.takeaway': '外带杯',
      'ticker.dogs': '欢迎狗狗',
      'offer.eyebrow': '一点点小确幸',
      'offer.title': '只是走进来，就便宜一成。',
      'offer.lead': '第一次到店时把优惠券给吧台看 —— 咖啡、早午餐或整桌都行。截图存好，2026 年最后一天之前回来用。',
      'offer.step1': '保存优惠码或截图',
      'offer.step2': '点单时出示',
      'offer.step3': '账单直接减 10%',
      'offer.cta': '领取我的优惠券',
      'offer.note': '每桌每次限用一张，不可与其他优惠叠加。',
      'ticket.kicker': '到店礼',
      'ticket.off': '首次到店可用',
      'ticket.code': '你的优惠码',
      'ticket.valid': '有效期至 2026 年 12 月 31 日',
      'coffee.eyebrow': '01 — 咖啡',
      'coffee.title': '慢慢萃取，<br>慢慢喝。',
      'coffee.lead': '手冲轮换单一产地，浓缩用自家拼配，奶泡刚刚好。咖啡豆在里斯本周边的烘焙房烘好，现磨现做，绝不久放。',
      'coffee.figcap': '吧台后面，08:50',
      'coffee.beans': '自家拼配 · 70% 阿拉比卡',
      'menu.espresso': '浓缩',
      'menu.cortado': '可塔朵',
      'menu.flat': '馥芮白',
      'menu.latte': '拿铁',
      'menu.v60': 'V60 手冲',
      'menu.cold': '冷萃',
      'menu.eyebrow': '菜单',
      'menu.note': '燕麦奶、杏仁奶或无乳糖奶 + €0.40',
      'brunch.eyebrow': '02 — 早午餐',
      'brunch.title': '基本上，<br>都在面包上。',
      'brunch.lead': '酸种面包来自隔壁两条街的面包房，鸡蛋是周六市集买的，葡式蛋挞从来留不到下午。',
      'dish1.title': '香蕉松饼',
      'dish1.desc': '蓝莓、枫糖，加一勺法式酸奶油。',
      'dish2.title': '三文鱼吐司',
      'dish2.desc': '冷熏三文鱼、溏心蛋、莳萝和柠檬皮屑。',
      'dish3.title': '青酱吐司',
      'dish3.desc': '牛油果、溏心蛋、芝麻菜、烤种子和辣油。',
      'space.eyebrow': '03 — 空间',
      'space.title': '一间蓝色的房间，<br>和很多光。',
      'space.cap1': '窗边长椅 · 10:00 之后光线最好',
      'space.cap2': '慢悠悠的早晨，进门第三张桌子',
      'space.cap3': '外带，如果你一定要走',
      'space.cap4': '可颂，趁还没卖完',
      'space.quote': '“咖啡馆就是这样一个房间：没人介意你留下来，再喝第二杯。”',
      'visit.eyebrow': '04 — 到店',
      'visit.title': '来看看。',
      'visit.lead': 'Rua Vasco da Gama 213 号，安静的那一段。离海边两分钟，离火车站十分钟。不用订位，直接进来。',
      'visit.addrLabel': '地址',
      'visit.hoursLabel': '营业时间',
      'visit.goodLabel': '小提示',
      'visit.hours': '周一至周日 · 09:00–17:00',
      'visit.good': '无需预约。欢迎狗狗。可刷卡。',
      'visit.maps': '在地图中打开',
      'visit.figcap': '班尼迪克蛋，四号桌，周日',
      'footer.line': '精品咖啡与早午餐 · 葡萄牙 Parede',
      'footer.coupon': '10% 优惠券',
      'footer.made': '用过多咖啡做成的。',
      'coupon.kicker': '到店礼 · The Happiest Coffee',
      'coupon.off': '首次到店可用',
      'coupon.desc': '咖啡、早午餐，或者整桌都行。出示优惠码，账单直接减 10%。',
      'coupon.codeLabel': '你的优惠码',
      'coupon.copy': '复制',
      'coupon.copied': '已复制',
      'coupon.valid': '有效期至 2026 年 12 月 31 日',
      'coupon.terms': '每桌每次限用一张，不可与其他优惠叠加。堂食与外带均可用。',
      'coupon.stub': '不用注册，不用下载 App，就这个。',
      'coupon.claim': '领取我的 10%',
      'coupon.claimed': '已领取 —— 出示这一页就行',
      'coupon.later': '下次再说',
      'fab.text': '优惠券',
      'toast.copied': '优惠码已复制 —— 回头见。',
      'toast.saved': '优惠券已存好，截图或直接把这一页给吧台看。'
    }
  };

  const LANG_KEY = 'hc-lang';
  const langButtons = Array.from(document.querySelectorAll('.lang'));
  const i18nNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const metaDesc = document.querySelector('meta[name="description"]');

  let lang = 'en';
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && I18N[saved]) lang = saved;
  } catch (e) { /* storage blocked — stay on default */ }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || '';
  }

  function applyLang(next) {
    if (!I18N[next]) next = 'en';
    lang = next;

    document.documentElement.lang = next === 'pt' ? 'pt-PT' : next === 'zh' ? 'zh-CN' : 'en';

    i18nNodes.forEach(function (node) {
      const key = node.getAttribute('data-i18n');
      const value = t(key);
      if (!value) return;
      if (node.hasAttribute('data-i18n-html') || value.indexOf('<') !== -1) {
        node.innerHTML = value;
      } else {
        node.textContent = value;
      }
    });

    document.title = t('meta.title');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.desc'));

    langButtons.forEach(function (btn) {
      const on = btn.getAttribute('data-lang') === next;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    if (claimed) syncClaimLabels();
    if (copyBtn) copyBtn.setAttribute('aria-label', t('coupon.copy'));

    try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* ignore */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  /* --------------------------------------------------------------- topbar */

  const topbar = document.getElementById('topbar');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  function onScroll() {
    if (!topbar) return;
    topbar.classList.toggle('is-stuck', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (burger && nav) {
    burger.addEventListener('click', function () {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* --------------------------------------------------------------- reveal */

  const revealNodes = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    revealNodes.forEach(function (node) { io.observe(node); });
  } else {
    revealNodes.forEach(function (node) { node.classList.add('is-in'); });
  }

  /* --------------------------------------------------------------- coupon */

  const layer = document.getElementById('couponLayer');
  const claimBtn = document.getElementById('claimBtn');
  const claimText = claimBtn ? claimBtn.querySelector('.coupon__claimtext') : null;
  const copyBtn = document.getElementById('copyBtn');
  const copyText = copyBtn ? copyBtn.querySelector('span') : null;
  const fab = document.getElementById('fab');
  const toastEl = document.getElementById('toast');
  const codeEl = document.getElementById('couponCode');

  /* --- one coupon code per visitor ---------------------------------------
     Generated once with the Web Crypto API and kept in localStorage, so the
     code on screen never matches anyone else's, and never changes under the
     visitor's screenshot. Clearing site data issues a fresh code. */

  const CODE_KEY = 'hc-code';
  const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const CODE_SHAPE = /^HC-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

  function makeCode() {
    const bytes = new Uint8Array(8);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < 8; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    let out = 'HC-';
    for (let i = 0; i < 8; i += 1) {
      if (i === 4) out += '-';
      out += CODE_ALPHABET[bytes[i] & 31];
    }
    return out;
  }

  let couponCode = '';
  try {
    const savedCode = (localStorage.getItem(CODE_KEY) || '').trim();
    if (CODE_SHAPE.test(savedCode)) couponCode = savedCode;
  } catch (e) { /* storage blocked — fall through and mint one */ }

  if (!couponCode) {
    couponCode = makeCode();
    try { localStorage.setItem(CODE_KEY, couponCode); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll('[data-coupon-code]').forEach(function (el) {
    el.textContent = couponCode;
  });

  const CLAIM_KEY = 'hc-claimed';
  let claimed = false;
  try { claimed = localStorage.getItem(CLAIM_KEY) === '1'; } catch (e) { claimed = false; }

  let lastFocus = null;
  let autoOpened = false;

  function syncClaimLabels() {
    if (!claimBtn) return;
    claimBtn.classList.toggle('is-done', claimed);
    if (claimText) claimText.textContent = claimed ? t('coupon.claimed') : t('coupon.claim');
  }

  function lockScroll(lock) {
    document.body.style.overflow = lock ? 'hidden' : '';
  }

  function openCoupon() {
    if (!layer) return;
    closeNav();
    lastFocus = document.activeElement;
    layer.hidden = false;
    layer.classList.remove('is-open');
    // force a layout read so the entrance transition always runs
    void layer.offsetWidth;
    layer.classList.add('is-open');
    layer.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    syncClaimLabels();
    if (claimed) {
      layer.querySelector('.coupon').classList.add('is-claimed');
    }
    window.setTimeout(function () {
      const card = layer.querySelector('.coupon');
      if (card) card.focus({ preventScroll: true });
    }, 420);
  }

  function closeCoupon() {
    if (!layer || layer.hidden) return;
    layer.classList.remove('is-open');
    layer.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    window.setTimeout(function () {
      layer.hidden = true;
      if (fab) {
        fab.hidden = false;
        requestAnimationFrame(function () { fab.classList.add('is-on'); });
      }
    }, 480);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function closeNav() {
    if (!nav || !nav.classList.contains('is-open')) return;
    nav.classList.remove('is-open');
    if (burger) burger.setAttribute('aria-expanded', 'false');
    lockScroll(false);
  }

  document.querySelectorAll('[data-open-coupon]').forEach(function (btn) {
    btn.addEventListener('click', openCoupon);
  });

  document.querySelectorAll('[data-close-coupon]').forEach(function (btn) {
    btn.addEventListener('click', closeCoupon);
  });

  if (fab) {
    fab.addEventListener('click', openCoupon);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (layer && !layer.hidden) closeCoupon();
    else closeNav();
  });

  // focus trap inside the coupon card
  if (layer) {
    layer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      const focusables = layer.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* toast */

  let toastTimer = null;
  function toast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-on');
    }, 3400);
  }

  /* copy */

  function copyCode() {
    const code = codeEl ? codeEl.textContent.trim() : couponCode;
    const done = function (ok) {
      if (copyBtn) {
        copyBtn.classList.add('is-done');
        if (copyText) copyText.textContent = t('coupon.copied');
        window.setTimeout(function () {
          copyBtn.classList.remove('is-done');
          if (copyText) copyText.textContent = t('coupon.copy');
        }, 2200);
      }
      if (ok) toast(t('toast.copied'));
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () { done(true); }, function () { legacyCopy(code, done); });
    } else {
      legacyCopy(code, done);
    }
  }

  function legacyCopy(text, done) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      done(ok);
    } catch (e) {
      done(false);
    }
  }

  if (copyBtn) copyBtn.addEventListener('click', copyCode);

  /* claim */

  if (claimBtn) {
    claimBtn.addEventListener('click', function () {
      if (claimed) {
        closeCoupon();
        return;
      }
      claimed = true;
      try { localStorage.setItem(CLAIM_KEY, '1'); } catch (e) { /* ignore */ }

      const card = layer.querySelector('.coupon');
      if (card) card.classList.add('is-claimed');

      syncClaimLabels();
      copyCode();
      toast(t('toast.saved'));

      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // nothing extra, the stamp just appears
      }
    });
  }

  syncClaimLabels();

  /* auto-open on entry — "come in and take your 10%" */

  const params = new URLSearchParams(window.location.search);
  if (!params.has('nocoupon')) {
    window.setTimeout(function () {
      if (autoOpened) return;
      autoOpened = true;
      openCoupon();
    }, 520);
  }

  /* --------------------------------------------------------------- misc */

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyLang(lang);
})();
