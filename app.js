/* طبق — التطبيق: التوجيه، منيو المطعم، الشنطة */
(function () {
  const T = window.TABAQ;
  const app = document.getElementById('app');
  const money = n => Math.round(n).toLocaleString('en-US');
  const qs = new URLSearchParams((location.hash.split('?')[1] || location.search.slice(1) || ''));

  /* ---------- شنطة بسيطة ---------- */
  const BAG = {
    key: t => 'tabaq.bag.' + t,
    get(t) { try { return JSON.parse(localStorage.getItem(BAG.key(t)) || '[]'); } catch (e) { return []; } },
    add(t, item) { const b = BAG.get(t); b.push(item); localStorage.setItem(BAG.key(t), JSON.stringify(b)); },
    clear(t) { localStorage.removeItem(BAG.key(t)); }
  };

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = `<div>${msg}</div>`;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 1900);
  }

  const icon = {
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'
  };

  function header(title, sub, opts) {
    opts = opts || {};
    const h = document.createElement('div');
    h.className = 'hdr';
    h.innerHTML = `<button class="iconbtn" id="back">${icon.back}</button>
      <div><div class="ttl">${title}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>
      ${opts.right || ''}`;
    h.querySelector('#back').onclick = () => { if (opts.onBack) opts.onBack(); else history.length > 1 ? history.back() : location.hash = '#/'; };
    return h;
  }

  /* ---------- المنيو ---------- */
  function viewMenu(tenantId, table) {
    if (window.TabaqMenu) return window.TabaqMenu.viewMenu(tenantId, table);
    const t = T.tenants[tenantId];
    if (!t) return viewHome();
    app.innerHTML = '';
    app.appendChild(header(t.name, t.tag + (table ? ` · طاولة ${table}` : ''), {
      right: `<div class="pill">${icon.bag}<span>${BAG.get(tenantId).length}</span></div>`,
      onBack: () => { location.hash = '#/'; }
    }));

    const hero = document.createElement('div');
    hero.className = 'menuhero';
    hero.innerHTML = `<div class="brand">
        ${t.logo ? `<img src="${t.logo}" alt="${t.name}">` : `<div style="width:52px;height:52px;border-radius:14px;background:rgba(255,196,0,.16);display:grid;place-items:center;font-weight:900;color:var(--yellow)">${t.name[0]}</div>`}
        <div><h1>${t.name}</h1><p>${t.tag}${table ? ` · طاولة ${table}` : ''}</p></div>
      </div>`;
    app.appendChild(hero);

    const nav = document.createElement('div');
    nav.className = 'menunav';
    t.menu.forEach((s, i) => {
      const a = document.createElement('a');
      a.textContent = s.name;
      a.href = '#sec-' + i;
      a.onclick = (e) => { e.preventDefault(); document.getElementById('sec-' + i).scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      nav.appendChild(a);
    });
    app.appendChild(nav);

    t.menu.forEach((sec, i) => {
      const s = document.createElement('div');
      s.className = 'sec'; s.id = 'sec-' + i;
      s.innerHTML = `<h2>${sec.name} <em>${sec.items.length} صنف</em></h2>`;
      sec.items.forEach(it => {
        const card = document.createElement('div');
        card.className = 'item';
        const price = it.sizes[0].p;
        card.innerHTML = `<div class="txt"><b>${it.name}</b>${it.desc ? `<p>${it.desc}</p>` : ''}<div class="pr">${money(price)} ج.م${it.sizes.length > 1 ? ' <span style="font-size:10px;color:var(--muted)">· ' + it.sizes.length + ' أحجام</span>' : ''}</div></div>
          <div class="thumb">${it.img ? `<img src="${it.img}" alt="">` : `<span class="ph">بازوكا</span>`}</div>`;
        const si = sec.items.indexOf(it);
        card.onclick = () => { location.hash = it.build ? `#/b/${tenantId}` : `#/d/${tenantId}/${si}`; };
        if (it.build) card.style.borderColor = 'rgba(255,196,0,.35)';
        s.appendChild(card);
      });
      app.appendChild(s);
    });

    if (t.builder || tenantId === 'napoli') {
      const bc = document.createElement('div');
      bc.className = 'buildcard';
      bc.style.margin = '10px 16px 30px';
      const bn = T.builders[(t.builder) || 'pizza'];
      bc.innerHTML = `<div class="b1"><b>${bn.name}</b><span>${bn.base === 'box' ? 'اختار المقاس والسايد والصوص — وشوف البوكس بيتبني قدامك' : 'اختار المقاس والإضافات وشوفها بتترسم على الطبق'}</span></div><div class="go">${icon.arrow}</div>`;
      bc.onclick = () => { location.hash = `#/b/${tenantId}`; };
      app.appendChild(bc);
    }
    app.appendChild(Object.assign(document.createElement('div'), { style: 'height:40px' }));
  }

  /* ---------- منشئ الطبق ---------- */
  function viewBuilder(tenantId) {
    const t = T.tenants[tenantId];
    const cfg = T.builders[(t && t.builder) || 'pizza'] || T.builders.pizza;
    app.innerHTML = '';
    const hdrEl = header(cfg.name, t ? t.name : '', {
      onBack: () => { location.hash = `#/m/${tenantId}`; }
    });
    hdrEl.classList.add('onstage');
    app.appendChild(hdrEl);
    const host = document.createElement('div');
    app.appendChild(host);

    // حالة مسبقة من الرابط (للمعاينة واللقطات): ?size=m&t=pepperoni:full,mushroom:half:r&step=4
    const pre = {};
    ['size', 'crust', 'sauce', 'cheese', 'step'].forEach(k => { if (qs.get(k)) pre[k] = k === 'step' ? +qs.get(k) : qs.get(k); });
    if (qs.get('t')) {
      pre.toppings = {};
      qs.get('t').split(',').forEach(s => {
        const [id, p, side] = s.split(':');
        if (!id) return;
        pre.toppings[id] = { p: p || 'full', side: side || 'r', q: side && side.length === 1 && /\d/.test(side) ? +side : 0 };
      });
    }
    window.TabaqBuilder.mount(host, cfg, Object.assign(pre, {
      onAdd(order) {
        BAG.add(tenantId, order);
        toast('اتضاف للشنطة · ' + money(order.price) + ' ج.م');
      }
    }));
  }


  /* ---------- صفحة الطبق (مودال) ---------- */
  function flatItems(t) { const out = []; t.menu.forEach(sec => sec.items.forEach(it => out.push(it))); return out; }

  function viewDish(tenantId, idx) {
    if (window.TabaqMenu) return window.TabaqMenu.viewDish(tenantId, idx);
    const t = T.tenants[tenantId]; if (!t) return viewHome();
    const it = flatItems(t)[+idx]; if (!it) return viewMenu(tenantId);
    viewMenu(tenantId);
    app.querySelectorAll('button,a,input').forEach(el => { el.onclick = (e) => { e.preventDefault(); }; });
    let size = 0, qty = 1;
    const shell = document.createElement('div');
    shell.className = 'modalwrap';
    const card = document.createElement('div');
    card.className = 'modalsheet';
    shell.appendChild(card);
    app.appendChild(shell);

    function draw() {
      const price = it.sizes[size].p;
      card.innerHTML = `
        <button class="mclose" id="mclose">✕</button>
        <div class="mimg">${it.img ? `<img src="${it.img}" alt="">` : `<div class="mph">${t.name}</div>`}</div>
        <h2 class="mtitle">${it.name}</h2>
        ${it.desc ? `<p class="mdesc">${it.desc}</p>` : ''}
        ${it.sizes.length > 1 ? `<div class="mrow"><span class="mlbl">المقاس</span><div class="seg" id="seg">${it.sizes.map((s, i) => `<button class="${i === size ? 'on' : ''}" data-i="${i}">${s.l}</button>`).join('')}</div></div>` : ''}
        <div class="mcustom" id="mcustom"><span class="ico">✎</span><div><b>${it.build ? 'ابنِ طبقك' : 'تخصيص'}</b><small>${it.build ? 'اختار الإضافات وشوفها على الطبق' : 'ضيف أو شيل إضافات'}</small></div><span class="ch">›</span></div>
        <div class="mbar">
          <div class="stepper"><button id="minus">−</button><b id="qty">${qty}</b><button id="plus">+</button></div>
          <button class="btnprimary" id="add">أضف للشنطة<span>${money(price * qty)} ج.م</span></button>
        </div>`;
      card.querySelector('#mclose').onclick = () => { location.hash = `#/m/${tenantId}`; };
      const seg = card.querySelector('#seg');
      if (seg) seg.querySelectorAll('button').forEach(b => b.onclick = () => { size = +b.dataset.i; draw(); });
      card.querySelector('#mcustom').onclick = () => { location.hash = `#/b/${tenantId}`; };
      card.querySelector('#plus').onclick = () => { qty++; draw(); };
      card.querySelector('#minus').onclick = () => { qty = Math.max(1, qty - 1); draw(); };
      card.querySelector('#add').onclick = () => {
        BAG.add(tenantId, { name: it.name, price: it.sizes[size].p, qty, size: it.sizes.length > 1 ? it.sizes[size].l : '', img: it.img || '' });
        toast('اتضاف للشنطة · ' + money(it.sizes[size].p * qty) + ' ج.م');
        location.hash = `#/m/${tenantId}`;
      };
    }
    draw();
  }

  /* ---------- السلة والدفع ---------- */
  function viewCart(tenantId) {
    if (window.TabaqMenu) return window.TabaqMenu.viewCart(tenantId);
    const t = T.tenants[tenantId]; if (!t) return viewHome();
    app.innerHTML = '';
    let mode = 'pickup';
    const shell = document.createElement('div'); shell.className = 'cartwrap'; app.appendChild(shell);
    function draw() {
      const bag = BAG.get(tenantId);
      const total = bag.reduce((n, i) => n + i.price * (i.qty || 1), 0);
      shell.innerHTML = `
        <div class="carthead"><button class="iconbtn" id="back">${icon.back}</button><h1>طلبك</h1></div>
        ${bag.length ? bag.map((i, k) => `<div class="cartrow">
            <div class="cthumb">${i.img ? `<img src="${i.img}" alt="">` : `<span>${t.name[0]}</span>`}</div>
            <div class="cbody"><b>${i.name}</b>${i.size ? `<small>${i.size}</small>` : ''}<div class="cprice">${money(i.price)} ج.م</div></div>
            <div class="stepper"><button data-m="${k}">−</button><b>${i.qty || 1}</b><button data-p="${k}">+</button></div>
            <button class="trash" data-x="${k}">🗑</button>
          </div>`).join('') : `<div class="cempty">الشنطة فاضية — ارجع للمنيو واختار حاجة.</div>`}
        <div class="csec"><div class="ctitle">عايزه إزاي؟</div>
          <div class="seg wide" id="mode">
            ${[['pickup', 'استلام'], ['dinein', 'في المطعم'], ['delivery', 'دليفري']].map(([k, l]) => `<button class="${mode === k ? 'on' : ''}" data-k="${k}">${l}</button>`).join('')}
          </div>
        </div>
        ${bag.length ? `<div class="cbar"><button class="btnprimary" id="place">أكّد الطلب<span>${money(total)} ج.م</span></button></div>` : ''}`;
      shell.querySelector('#back').onclick = () => { location.hash = `#/m/${tenantId}`; };
      shell.querySelectorAll('#mode button').forEach(b => b.onclick = () => { mode = b.dataset.k; draw(); });
      shell.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const b2 = BAG.get(tenantId); b2[+b.dataset.p].qty = (b2[+b.dataset.p].qty || 1) + 1; localStorage.setItem(BAG.key(tenantId), JSON.stringify(b2)); draw(); });
      shell.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const b2 = BAG.get(tenantId); const k = +b.dataset.m; b2[k].qty = Math.max(1, (b2[k].qty || 1) - 1); localStorage.setItem(BAG.key(tenantId), JSON.stringify(b2)); draw(); });
      shell.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const b2 = BAG.get(tenantId); b2.splice(+b.dataset.x, 1); localStorage.setItem(BAG.key(tenantId), JSON.stringify(b2)); draw(); });
      const place = shell.querySelector('#place');
      if (place) place.onclick = () => { const tot = total; BAG.clear(tenantId); app.innerHTML = `<div class="donewrap"><div class="doneico">✓</div><h2>وصل طلبك</h2><p>المطبخ هيتأكده في لحظة.</p><div class="donenum">${money(tot)} ج.م</div><button class="btnghost" id="ok">تمام</button></div>`; app.querySelector('#ok').onclick = () => { location.hash = `#/m/${tenantId}`; }; };
    }
    draw();
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function viewHome() {
    if (window.TABAQ) return location.hash = '#/m/napoli';
    app.innerHTML = '';
    app.appendChild(header('طبق', 'منيو وقاعدة طلبات لمطعمك'));
    const wrap = document.createElement('div');
    wrap.className = 'panel';
    wrap.innerHTML = `<div class="ptitle">المطاعم</div><div class="psub">منصة طلبات متعددة المطاعم</div>`;
    Object.values(T.tenants).forEach(t => {
      const b = document.createElement('button');
      b.className = 'item'; b.style.width = '100%'; b.style.textAlign = 'right';
      b.innerHTML = `<div class="txt"><b>${t.name}</b><p>${t.tag}</p><div class="pr">${t.menu.reduce((n, s) => n + s.items.length, 0)} صنف</div></div>
        <div class="thumb">${t.logo ? `<img src="${t.logo}" alt="">` : `<span class="ph">${t.name[0]}</span>`}</div>`;
      b.onclick = () => { location.hash = `#/m/${t.id}`; };
      wrap.appendChild(b);
    });
    app.appendChild(wrap);
  }

  /* ---------- التوجيه ---------- */
  function route() {
    const h = (location.hash || '#/').replace(/^#/, '').split('?')[0];
    const parts = h.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    document.documentElement.scrollLeft = 0;
    document.body.scrollLeft = 0;
    if (parts[0] === 'm') return viewMenu(parts[1]);
    if (parts[0] === 't') return viewMenu(parts[1], parts[2]);
    if (parts[0] === 'b') return viewBuilder(parts[1] || 'napoli');
    if (parts[0] === 'd') return viewDish(parts[1] || 'bazooka', parts[2]);
    if (parts[0] === 'c') return viewCart(parts[1] || 'bazooka');
    return viewHome();
  }
  window.TABAQ_APP = { route, BAG };
  window.addEventListener('hashchange', route);
  route();
})();
