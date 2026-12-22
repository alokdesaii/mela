// Shared across pages: product card markup + sticky header shadow
const card = d => `<article class="card">
  ${d.oos ? '<span class="tag oos">Out of stock</span>' : d.tag ? `<span class="tag">${d.tag}</span>` : ''}
  <a class="thumb" href="product.html"><img loading="lazy" src="${d.i}" alt="${d.n}"></a>
  <h3><a href="product.html">${d.n}</a></h3>
  <div class="price"><b>HK$${d.p}</b>${d.o ? `<s>HK$${d.o}</s>` : ''}</div>
  <button class="btn btn-primary" ${d.oos ? 'disabled' : ''}>${d.oos ? 'Notify me' : 'Add to cart'}</button>
</article>`;

// Shop mega menu: same categories as the live site; every link uses the one listing template
const megaCats = [
  ['Dairy Products', ['Cheese','Butter','Paneer Products','Milk','Coconut Milk & Cream','Flavoured Milk']],
  ['Fresh Fruits & Vegetables', ['Fresh Vegetables','Fresh Fruits']],
  ['Snacks & Munchies', ['Namkeen','Chips','Healthy Snacks']],
  ['Tea, Coffee & Beverages', ['Tea','Coffee']],
  ['Flours, Rice & Pulses', ['Atta & Flour','Pulses & Lentils','Rice','Soya Products','Millets & Grains','Lentils','Papad & Fryums']],
  ['Dry Fruits, Nuts & Seeds', ['Nuts & Seeds','Dried Fruits']],
  ['Breakfast, Pasta & Instant Foods', ['Ready-to-Eat','Instant Meals','Instant Mixes','Breakfast Cereals','Pasta, Noodles & Vermicelli']],
  ['Personal Care', ['Hair Care','Bath & Body','Skin Care','Oral Care']],
  ['Puja Essentials', ['Incense','Puja Supplies']],
  ['Sweets, Desserts & Confectionery', ['Sweets','Candy & Mints']],
  ['Cooking Oils & Ghee', ['Edible Oils','Ghee','Premium Oils','Traditional Oils']],
  ['Spices & Seasonings', ['Whole Spices','Spice Powders','Spice Blends','Salt & Seasonings','Sugar, Jaggery & Honey','Baking & Cooking Essentials']],
  ['Bakery & Biscuits', ['Biscuits & Cookies','Bakery Products']],
  ['Sauces, Spreads & Condiments', ['Sauces','Pickles & Chutneys','Cooking Sauces & Vinegar']],
  ['Home & Office Essentials', ['Paper Products','Stationery','Disposable Tableware','Laundry Care']],
  ['Soft Drinks & Juices', ['Soft Drinks','Fruit Juices','Water','Milk & Speciality Drinks','Coffee Drinks']],
  ['Pharma & Wellness', ['Vitamins & Supplements','Ayurvedic Products','Digestive Care']],
  ['Festive Items', ['Rakhi']],
];
const shopLink = [...document.querySelectorAll('.nav ul a')].find(a => a.textContent.trim().startsWith('Shop'));
if (shopLink) {
  const amp = s => s.replace(/&/g, '&amp;');
  const I = 'assets/menu/';
  const icon = (f, size = 16, cls = '') => `<img src="${I}${f}.svg" width="${size}" height="${size}" alt=""${cls ? ` class="${cls}"` : ''}>`;
  const mega = document.createElement('div');
  mega.className = 'mega'; mega.id = 'mega';
  mega.innerHTML = `<div class="mega-p1">
      <div class="mega-hd">Explore Mela ${icon('arrow-white', 16, 'rot')}</div>
      <div class="mega-scroll">
        <div class="mega-label">Browse Categories</div>
        ${megaCats.map(([c], i) => `<a class="mega-row mega-cat" href="listing.html" data-i="${i}"><span><i class="dot"></i>${amp(c)}</span>${icon('arrow-grey', 16, 'off')}${icon('arrow-green', 16, 'on')}</a>`).join('')}
        <div class="mega-group mega-help">Help &amp; Settings</div>
        <a class="mega-row help" href="contact.html">${icon('support')}<span>Customer Support</span></a>
        <a class="mega-row help" href="login.html">${icon('sign-out')}<span>Sign Out</span></a>
      </div>
    </div>
    <div class="mega-p2 mega-scroll" hidden></div>`;
  const scrim = document.createElement('div');
  scrim.className = 'mega-scrim';
  const nav = shopLink.closest('.nav');
  nav.append(mega, scrim);
  const p2 = mega.querySelector('.mega-p2');
  const show = i => {
    mega.querySelectorAll('.mega-row.mega-cat').forEach(r => r.classList.toggle('active', +r.dataset.i === i));
    const [c, subs] = megaCats[i];
    p2.innerHTML = `<a class="mega-row all" href="listing.html"><span>All in ${amp(c)}</span>${icon('arrow-green-down', 16, 'rot')}</a>
      <div class="mega-group">${amp(c)}</div>
      ${subs.map(s => `<a class="mega-row sub" href="listing.html"><span>${amp(s)}</span>${icon('arrow-small', 14)}</a>`).join('')}`;
    p2.hidden = false;
  };
  mega.querySelectorAll('.mega-row.mega-cat').forEach(r => {
    r.addEventListener('mouseenter', () => show(+r.dataset.i));
    r.addEventListener('focus', () => show(+r.dataset.i));
  });
  // drawer lines up with the page's content edge; scrim covers the page below the header
  const place = () => {
    const w = nav.querySelector(':scope > .wrap');
    mega.style.left = w.offsetLeft + parseFloat(getComputedStyle(w).paddingLeft) + 'px';
    scrim.style.top = nav.getBoundingClientRect().bottom + 'px';
  };
  addEventListener('resize', place);
  addEventListener('scroll', () => mega.classList.contains('open') && place(), {passive: true});
  shopLink.textContent = 'Shop';
  shopLink.classList.add('mega-toggle');
  shopLink.setAttribute('aria-expanded', 'false');
  shopLink.setAttribute('aria-controls', 'mega');

  let t;
  const set = open => {
    clearTimeout(t);
    if (open) { place(); if (p2.hidden) show(0); }
    mega.classList.toggle('open', open); scrim.classList.toggle('open', open);
    shopLink.setAttribute('aria-expanded', open);
  };
  const later = () => { clearTimeout(t); t = setTimeout(() => set(false), 150); };
  const hover = matchMedia('(hover: hover) and (min-width: 861px)');
  [shopLink, mega].forEach(el => {
    el.addEventListener('mouseenter', () => hover.matches && set(true));
    el.addEventListener('mouseleave', () => hover.matches && later());
  });
  // touch and keyboard: click toggles; hover users still follow the link
  shopLink.addEventListener('click', e => { if (!hover.matches || !mega.classList.contains('open')) { e.preventDefault(); set(!mega.classList.contains('open')); } });
  scrim.addEventListener('click', () => set(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && mega.classList.contains('open')) { set(false); shopLink.focus(); } });
  document.addEventListener('click', e => { if (!mega.contains(e.target) && e.target !== shopLink) set(false); });
}

const head = document.querySelector('.site-head');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 36), {passive:true});

// countdown: demo only, runs from a fixed offset
let left = ((1*24+23)*60+34)*60+57;
const tb = document.querySelectorAll('#timer b');
if (tb.length) setInterval(() => {
  left = Math.max(0, left-1);
  [Math.floor(left/86400), Math.floor(left/3600)%24, Math.floor(left/60)%60, left%60]
    .forEach((v,i) => tb[i].textContent = String(v).padStart(2,'0'));
}, 1000);
