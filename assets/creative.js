/* Rakentaa mainoskuvan HTML:n sarjan tiedoista. Käytössä sekä renderöinnissä että sivuston esikatselussa. */
(function (g) {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function imgSrc(s, base) { return (s.image.local && s.image._localOk !== false) ? base + s.image.local : s.image.url; }
  function img(s, base, pos) {
    return `<img class="cr-img"${pos ? ` style="object-position:${esc(pos)}"` : ''} src="${esc(imgSrc(s, base))}" data-fallback="${esc(s.image.url)}" alt="${esc(s.image.alt)}" onerror="if(this.src!==this.dataset.fallback)this.src=this.dataset.fallback">`;
  }
  function creative(s, format, brand, base = '') {
    const c = s.creative, b = esc(brand.name);
    if (format === 'facebook') return `<div class="cr cr-fb"><div class="cr-media">${img(s, base, s.image.fb_position)}</div><div class="cr-shade"></div>
      <div class="cr-copy"><span class="cr-kicker">${esc(c.kicker)}</span><h1 class="cr-head">${esc(c.headline)}</h1>
      <p class="cr-sub">${esc(c.sub)}</p><div class="cr-brand"><i></i>${b}</div></div></div>`;
    if (format === 'instagram') return `<div class="cr cr-ig"><div class="cr-media">${img(s, base)}</div>
      <div class="cr-panel"><span class="cr-kicker">${esc(c.kicker)}</span><h1 class="cr-head">${esc(c.headline)}</h1>
      <p class="cr-sub">${esc(c.sub)}</p><div class="cr-foot"><div class="cr-brand"><i></i>${b}</div><span class="cr-domain">${esc(brand.domain)} →</span></div></div></div>`;
    if (format === 'story') return `<div class="cr cr-st"><div class="cr-glow"></div>
      <div class="cr-top"><div class="cr-brand"><i></i>${b}</div><span class="cr-kicker">${esc(c.kicker)}</span></div>
      <div class="cr-media">${img(s, base)}</div>
      <div class="cr-stack"><div class="cr-copy"><h1 class="cr-head">${esc(s.story.headline)}</h1><p class="cr-sub">${esc(s.story.sub)}</p></div>
      <div class="cr-teaser"><div class="cr-thumb">${img(s, base)}</div><div><span>${esc(s.story.teaser || 'Uusi julkaisu')} · @${esc(brand.handle)}</span><b>${esc(c.headline)}</b></div></div></div>
      </div>`;
    throw new Error('Tuntematon formaatti: ' + format);
  }
  // Pienentää otsikoita, kunnes sisältö mahtuu alueelleen (ei päällekkäisyyksiä).
  function fit(root) {
    root.querySelectorAll('.cr-stack, .cr-copy, .cr-panel').forEach((box) => {
      const h = box.querySelector('.cr-head'); if (!h) return;
      let size = parseFloat(getComputedStyle(h).fontSize);
      while (box.scrollHeight > box.clientHeight + 1 && size > 40) { size -= 4; h.style.fontSize = size + 'px'; }
    });
  }
  g.MetaCreative = { fit, creative, esc, SIZES: { facebook: [1200, 628], instagram: [1080, 1350], story: [1080, 1920] } };
})(typeof window !== 'undefined' ? window : globalThis);
