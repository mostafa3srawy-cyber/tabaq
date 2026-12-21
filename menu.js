/* طبق — نسخة مطابقة لبنية Carte: صفحة المطعم، صفحة الطبق، السلة والدفع */
(function () {
  const T = window.TABAQ;
  const app = document.getElementById('app');
  const money = n => Math.round(n).toLocaleString('en-US');
  const bag = () => window.TABAQ_APP.BAG;

  const svg = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l-1.2 11.2a2 2 0 01-2 1.8H9.2a2 2 0 01-2-1.8L6 8z"/><path d="M9 8V6.5a3 3 0 016 0V8"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c0-3.3 2.5-5.4 5.5-5.4s5.5 2.1 5.5 5.4"/><path d="M16 5.4a3.2 3.2 0 010 5.6"/><path d="M17.6 14.9c2 .6 3.4 2.4 3.4 5.1"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5.5A1.5 1.5 0 0110.5 4h3A1.5 1.5 0 0115 5.5V7"/><path d="M6.5 7l.8 12a2 2 0 002 1.9h5.4a2 2 0 002-1.9L17.5 7"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>'
  };

  const flat = t => { const o = []; t.menu.forEach(s => s.items.forEach(it => o.push(it))); return o; };
  const findItem = (t, key) => {
    const f = flat(t);
    if (typeof key === 'number' || /^\d+$/.test(key)) return f[+key];
    return f.find(i => i.id === key);
  };

  /* =============== صفحة المطعم / المنيو =============== */
  function viewMenu(tenantId, table) {
    const t = T.tenants[tenantId];
    if (!t) return location.hash = '#/';
    app.innerHTML = '';
    let q = '', diet = 'الكل', cat = 0;

    const picks = flat(t).filter(i => i.pick);

    const top = document.createElement('div');
    top.className = 'c-top';
    top.innerHTML = `
      <button class="c-ico" id="back">${svg.back}</button>
      <div class="c-brand">${t.name}</div>
      <button class="c-cartbtn" id="cart">${svg.bag}<b id="cnum">${bag().get(tenantId).length}</b></button>`;
    app.appendChild(top);

    const hero = document.createElement('div');
    hero.className = 'c-hero';
    hero.innerHTML = `
      <h1>${t.name}</h1>
      <p class="c-tag">${t.tag}</p>
      <div class="c-meta"><span class="c-pin">${svg.pin}</span><span>${t.address}</span>${t.openNow ? '<span class="c-open"><i></i>مفتوح الآن</span>' : ''}</div>
      <div class="c-fulfil">
        <div class="c-seg" id="fulfil">
          <button class="on" data-k="pickup">استلام</button>
          <button data-k="delivery">دليفري</button>
          <button data-k="dinein">في المطعم</button>
        </div>
        <button class="c-outline">${svg.people}<span>كاترينج للمجموعات</span></button>
      </div>
      ${t.notice ? `<div class="c-notice">${t.notice}</div>` : ''}`;
    app.appendChild(hero);

    const tools = document.createElement('div');
    tools.className = 'c-tools';
    tools.innerHTML = `
      <div class="c-search">${svg.search}<input id="q" placeholder="ابحث في المنيو" autocomplete="off"></div>
      <div class="c-tabs" id="tabs">${t.menu.map((s, i) => `<button class="c-tab ${i === cat ? 'on' : ''}" data-i="${i}">${s.name}</button>`).join('')}</div>`;
    app.appendChild(tools);

    const picksWrap = document.createElement('div');
    picksWrap.className = 'c-pickswrap';
    picksWrap.innerHTML = `
      <div class="c-h2row"><h2>مختاراتنا</h2>
        <div class="c-arrows"><button data-d="-1">${svg.chev}</button><button data-d="1">${svg.chev}</button></div></div>
      <div class="c-picks" id="picks">${picks.map(it => `
        <div class="c-pick" data-id="${it.id}">
          <div class="c-pickimg">${it.img ? `<img src="${it.img}" alt="">` : `<span class="c-noimg">${it.name}</span>`}<button class="c-add" data-add="${it.id}">${svg.plus}</button></div>
          <b>${it.name}</b><span class="c-price">${money(it.sizes[0].p)} ج.م</span>
        </div>`).join('')}</div>`;
    app.appendChild(picksWrap);

    const dietWrap = document.createElement('div');
    dietWrap.className = 'c-diet';
    dietWrap.innerHTML = (t.diet || []).map((d, i) => `<button class="${i === 0 ? 'on' : ''}" data-d="${d}">${d}</button>`).join('');
    app.appendChild(dietWrap);

    const list = document.createElement('div');
    list.className = 'c-list';
    app.appendChild(list);

    function cardHTML(it) {
      const tags = (it.tags || []).join(' · ');
      const meta = [it.kcal ? `${it.kcal} كالوري` : '', tags].filter(Boolean).join(' · ');
      const price = it.sizes.length > 1 ? `من ${money(it.sizes[0].p)} ج.م` : `${money(it.sizes[0].p)} ج.م`;
      return `<div class="c-card" data-id="${it.id}">
        <div class="c-ctxt">
          <b>${it.name}</b>
          ${it.desc ? `<p>${it.desc}</p>` : ''}
          ${meta ? `<div class="c-kcal">${meta}</div>` : ''}
          <div class="c-cprice">${price}</div>
        </div>
        ${it.img ? `<div class="c-thumb"><img src="${it.img}" alt=""></div>` : ''}
      </div>`;
    }

    function buildRow(it) {
      return `<div class="c-buildcard">
        <div class="c-bctxt"><b>${it.name}</b><p>${it.desc}</p>
          <div class="c-kcal">من ${money(it.sizes[0].p)} ج.م</div></div>
        <button class="c-bcbtn">ابنِها <span>${svg.chev}</span></button>
      </div>`;
    }

    function renderList() {
      const query = q.trim();
      if (query || diet !== 'الكل') {
        const all = flat(t).filter(it => {
          const okQ = !query || (it.name + ' ' + (it.desc || '')).includes(query);
          const okD = diet === 'الكل' || (it.tags || []).includes(diet);
          return okQ && okD && !it.build;
        });
        list.innerHTML = `<div class="c-h2row"><h2>${query ? 'نتيجة البحث' : diet}</h2><span class="c-count">${all.length} صنف</span></div>` +
          (all.length ? all.map(cardHTML).join('') : `<div class="c-empty">مفيش حاجة بالاسم ده. جرّب كلمة تانية.</div>`);
        picksWrap.style.display = 'none';
      } else {
        picksWrap.style.display = '';
        list.innerHTML = t.menu.map((s, i) => `
          <section class="c-sec" id="csec-${i}">
            <h2>${s.name}</h2>
            ${s.items.map(it => it.build ? buildRow(it) : cardHTML(it)).join('')}
          </section>`).join('');
      }
      list.querySelectorAll('.c-card').forEach(c => c.onclick = () => { location.hash = `#/d/${tenantId}/${c.dataset.id}`; });
      const b = list.querySelector('.c-bcbtn');
      if (b) b.onclick = () => { location.hash = `#/b/${tenantId}`; };
    }

    top.querySelector('#back').onclick = () => { location.hash = '#/'; };
    top.querySelector('#cart').onclick = () => { location.hash = `#/c/${tenantId}`; };
    hero.querySelectorAll('#fulfil button').forEach(b => b.onclick = () => {
      hero.querySelectorAll('#fulfil button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    });
    const qi = tools.querySelector('#q');
    qi.oninput = () => { q = qi.value; renderList(); };
    tools.querySelectorAll('#tabs button').forEach(b => b.onclick = () => {
      cat = +b.dataset.i;
      tools.querySelectorAll('#tabs button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      q = ''; qi.value = ''; diet = 'الكل';
      dietWrap.querySelectorAll('button').forEach((x, i) => x.classList.toggle('on', i === 0));
      renderList();
      const sec = list.querySelector(`#csec-${cat}`);
      if (sec) window.scrollTo({ top: sec.offsetTop - 120, behavior: 'smooth' });
    });
    dietWrap.querySelectorAll('button').forEach(b => b.onclick = () => {
      diet = b.dataset.d;
      dietWrap.querySelectorAll('button').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      renderList();
    });
    picksWrap.querySelectorAll('.c-pick').forEach(p => p.onclick = (e) => {
      if (e.target.closest('[data-add]')) return;
      location.hash = `#/d/${tenantId}/${p.dataset.id}`;
    });
    picksWrap.querySelectorAll('[data-add]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const it = findItem(t, b.dataset.add);
      bag().add(tenantId, { name: it.name, price: it.sizes[0].p, qty: 1, size: it.sizes.length > 1 ? it.sizes[0].l : '', img: it.img || '', id: it.id });
      top.querySelector('#cnum').textContent = bag().get(tenantId).length;
      top.querySelector('#cart').classList.add('bump');
      setTimeout(() => top.querySelector('#cart').classList.remove('bump'), 400);
    });
    const strip = picksWrap.querySelector('#picks');
    picksWrap.querySelectorAll('.c-arrows button').forEach(b => b.onclick = () => {
      strip.scrollBy({ left: (+b.dataset.d) * 260, behavior: 'smooth' });
    });

    renderList();
  }

  /* =============== صفحة الطبق =============== */
  function viewDish(tenantId, key) {
    const t = T.tenants[tenantId]; if (!t) return location.hash = '#/';
    const it = findItem(t, key); if (!it) return location.hash = `#/m/${tenantId}`;
    if (it.build) return location.hash = `#/b/${tenantId}`;
    viewMenu(tenantId);
    app.querySelectorAll('button,a,input').forEach(el => { el.onclick = (e) => e.preventDefault(); });

    const extras = t.extras || [];
    let size = 0, qty = 1;
    const chosen = {};

    const wrap = document.createElement('div');
    wrap.className = 'c-modalwrap';
    const sheet = document.createElement('div');
    sheet.className = 'c-sheet';
    wrap.appendChild(sheet);
    app.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('in'));

    const unit = () => it.sizes[size].p + Object.keys(chosen).reduce((n, k) => n + (chosen[k] ? extras.find(e => e.id === k).price : 0), 0);

    function draw() {
      sheet.innerHTML = `
        <button class="c-close" id="x">✕</button>
        <div class="c-scroll">
        ${it.img ? `<div class="c-hero-img"><img src="${it.img}" alt=""></div>` : ''}
        <div class="c-sheet-body">
          <h2>${it.name}</h2>
          ${it.desc ? `<p class="c-sdesc">${it.desc}</p>` : ''}
          ${(it.kcal || (it.tags || []).length) ? `<div class="c-kcal"><span dir="auto">${[it.kcal ? `${it.kcal} كالوري` : '', (it.tags || []).join(' · ')].filter(Boolean).join(' · ')}</span></div>` : ''}
          ${it.sizes.length > 1 ? `<div class="c-row"><div class="c-rlbl">المقاس</div>
            <div class="c-seg wide" id="sizes">${it.sizes.map((s, i) => `<button class="${i === size ? 'on' : ''}" data-i="${i}">${s.l}</button>`).join('')}</div></div>` : ''}
          ${extras.length ? `<div class="c-row col"><div class="c-rlbl">إضافات</div>
            <div class="c-extras">${extras.map(e => `<button class="c-extra ${chosen[e.id] ? 'on' : ''}" data-e="${e.id}">
              <span class="c-box">${chosen[e.id] ? '✓' : ''}</span><span class="c-en">${e.name}</span><span class="c-ep" dir="ltr">+${money(e.price)}</span></button>`).join('')}</div></div>` : ''}
          <div class="c-row"><div class="c-rlbl">الكمية</div>
            <div class="c-stepper"><button id="mi">−</button><b>${qty}</b><button id="pl">+</button></div></div>
        </div>
        </div>
        <div class="c-sheetbar">
          <button class="c-primary" id="add"><span>أضف للطلب</span><b>${money(unit() * qty)} ج.م</b></button>
        </div>`;
      sheet.querySelector('#x').onclick = close;
      const seg = sheet.querySelector('#sizes');
      if (seg) seg.querySelectorAll('button').forEach(b => b.onclick = () => { size = +b.dataset.i; draw(); });
      sheet.querySelectorAll('.c-extra').forEach(b => b.onclick = () => { chosen[b.dataset.e] = !chosen[b.dataset.e]; draw(); });
      sheet.querySelector('#pl').onclick = () => { qty++; draw(); };
      sheet.querySelector('#mi').onclick = () => { qty = Math.max(1, qty - 1); draw(); };
      sheet.querySelector('#add').onclick = () => {
        const names = Object.keys(chosen).filter(k => chosen[k]).map(k => extras.find(e => e.id === k).name);
        bag().add(tenantId, {
          name: it.name, price: unit(), qty,
          size: it.sizes.length > 1 ? it.sizes[size].l : '',
          extras: names, img: it.img || '', id: it.id
        });
        close(); location.hash = `#/c/${tenantId}`;
      };
    }
    function close() { wrap.classList.remove('in'); setTimeout(() => { location.hash = `#/m/${tenantId}`; }, 160); }
    wrap.onclick = (e) => { if (e.target === wrap) close(); };
    draw();
  }

  /* =============== السلة والدفع =============== */
  function viewCart(tenantId) {
    const t = T.tenants[tenantId]; if (!t) return location.hash = '#/';
    app.innerHTML = '';
    let mode = 'pickup';
    const wrap = document.createElement('div');
    wrap.className = 'c-cart';
    app.appendChild(wrap);

    const sugg = flat(t).filter(i => i.pick && !i.build).slice(0, 6);

    function draw() {
      const items = bag().get(tenantId);
      const sub = items.reduce((n, i) => n + i.price * (i.qty || 1), 0);
      const fee = mode === 'delivery' && sub > 0 ? 25 : 0;
      const total = sub + fee;
      wrap.innerHTML = `
        <div class="c-top"><button class="c-ico" id="back">${svg.back}</button><div class="c-brand">طلبك</div><span class="c-ico ghost"></span></div>
        <div class="c-cartbody">
          <h1>طلبك</h1>
          ${items.length ? `<div class="c-rows">${items.map((i, k) => `
            <div class="c-row-item">
              ${i.img ? `<div class="c-rimg"><img src="${i.img}" alt=""></div>` : ''}
              <div class="c-rbody"><b>${i.name}</b>${i.size ? `<small>${i.size}</small>` : ''}${(i.extras && i.extras.length) ? `<small>${i.extras.join(' · ')}</small>` : ''}
                <span class="c-rprice">${money(i.price * (i.qty || 1))} ج.م</span></div>
              <div class="c-stepper sm"><button data-m="${k}">−</button><b>${i.qty || 1}</b><button data-p="${k}">+</button></div>
              <button class="c-trash" data-x="${k}">${svg.trash}</button>
            </div>`).join('')}</div>`
          : `<div class="c-empty">سلتك فاضية. ارجع للمنيو واختار حاجة.</div>`}

          ${items.length ? `<div class="c-block"><div class="c-btitle">هتستلمه إزاي؟</div>
            <div class="c-seg wide" id="mode">${[['pickup', 'استلام'], ['delivery', 'دليفري'], ['dinein', 'في المطعم']].map(([k, l]) => `<button class="${mode === k ? 'on' : ''}" data-k="${k}">${l}</button>`).join('')}</div>
          </div>` : `<button class="c-outline c-backmenu" id="backmenu">ارجع للمنيو واختار حاجة</button>`}

          ${items.length ? `<div class="c-block"><div class="c-btitle">حاجة تانية؟</div>
            <div class="c-addlist">${sugg.slice(0,3).map(it => `<div class="c-addrow" data-id="${it.id}">
              ${it.img ? `<div class="c-arimg"><img src="${it.img}" alt=""></div>` : ''}
              <div class="c-artxt"><b>${it.name}</b><span>${money(it.sizes[0].p)} ج.م</span></div>
              <button class="c-aradd" data-add="${it.id}">${svg.plus}</button>
            </div>`).join('')}</div></div>` : ''}

          ${items.length ? `<div class="c-block"><div class="c-btitle">بياناتك</div>
            <div class="c-fields">
              <label><span>الاسم</span><input id="f-name" placeholder="اسمك" autocomplete="name"></label>
              <label><span>الموبايل</span><input id="f-phone" inputmode="tel" placeholder="01xxxxxxxxx" autocomplete="tel"></label>
              <label><span>ملاحظات</span><input id="f-note" placeholder="أي حاجة تحب تقولها للمطبخ"></label>
            </div></div>` : ''}

          ${items.length ? `<div class="c-block c-sum">
            <div><span>المجموع</span><b>${money(sub)} ج.م</b></div>
            ${fee ? `<div><span>التوصيل</span><b>${money(fee)} ج.م</b></div>` : ''}
            <div class="c-tot"><span>الإجمالي</span><b>${money(total)} ج.م</b></div>
          </div>` : ''}
        </div>
        ${items.length ? `<div class="c-sheetbar"><button class="c-primary" id="place"><span>أكّد الطلب</span><b>${money(total)} ج.م</b></button></div>` : ''}`;

      wrap.querySelector('#back').onclick = () => { location.hash = `#/m/${tenantId}`; };
      const bm = wrap.querySelector('#backmenu'); if (bm) bm.onclick = () => { location.hash = `#/m/${tenantId}`; };
      wrap.querySelectorAll('#mode button').forEach(b => b.onclick = () => { mode = b.dataset.k; draw(); });
      const save = () => localStorage.setItem(bag().key(tenantId), JSON.stringify(bag().get(tenantId)));
      wrap.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const a = bag().get(tenantId); const k = +b.dataset.p; a[k].qty = (a[k].qty || 1) + 1; save(); draw(); });
      wrap.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const a = bag().get(tenantId); const k = +b.dataset.m; a[k].qty = Math.max(1, (a[k].qty || 1) - 1); save(); draw(); });
      wrap.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { const a = bag().get(tenantId); a.splice(+b.dataset.x, 1); save(); draw(); });
      wrap.querySelectorAll('.c-addrow').forEach(s => s.onclick = (e) => { if (e.target.closest('[data-add]')) return; location.hash = `#/d/${tenantId}/${s.dataset.id}`; });
      wrap.querySelectorAll('[data-add]').forEach(b => b.onclick = (e) => {
        e.stopPropagation();
        const it = findItem(t, b.dataset.add);
        bag().add(tenantId, { name: it.name, price: it.sizes[0].p, qty: 1, size: it.sizes.length > 1 ? it.sizes[0].l : '', img: it.img || '', id: it.id });
        draw();
      });
      const place = wrap.querySelector('#place');
      if (place) place.onclick = () => {
        const name = (wrap.querySelector('#f-name') || {}).value || '';
        const phone = (wrap.querySelector('#f-phone') || {}).value || '';
        const tot = total, num = items.reduce((n, i) => n + (i.qty || 1), 0);
        bag().clear(tenantId);
        app.innerHTML = `<div class="c-done">
          <div class="c-doneico">✓</div>
          <h2>وصل طلبك</h2>
          <p>${num} صنف · ${mode === 'delivery' ? 'دليفري' : mode === 'dinein' ? 'في المطعم' : 'استلام'}${name ? ' · ' + name : ''}</p>
          <div class="c-donenum">${money(tot)} ج.م</div>
          <p class="c-donesub">${mode === 'delivery' ? 'المطبخ استلم طلبك وهنبدأ التجهيز' : 'المطبخ استلم طلبك — هننده عليك لما يجهز'}</p>
          <button class="c-outline" id="ok">ارجع للمنيو</button>
        </div>`;
        app.querySelector('#ok').onclick = () => { location.hash = `#/m/${tenantId}`; };
      };
    }
    draw();
  }

  window.TabaqMenu = { viewMenu, viewDish, viewCart };
})();
