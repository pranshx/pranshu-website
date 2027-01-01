{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const inr = (n) => '₹' + n.toLocaleString('en-IN', {maximumFractionDigits: n < 10 ? 1 : 0});

  /* "Your call" boxes: pick an option, then the answer opens */
  $$('.call').forEach((box) => {
    const ans = $('.ans', box);
    $$('.opt', box).forEach((b) => b.addEventListener('click', () => {
      $$('.opt', box).forEach((o) => o.classList.toggle('on', o === b));
      if (ans) ans.classList.add('show');
    }));
  });

  /* Quick commerce: cart value vs fee vs profit per order */
  const qc = $('#qc-cart');
  if (qc) {
    const draw = () => {
      const v = +qc.value;
      const fee = v < 99 ? 20 : 0;
      $('#qc-v').textContent = inr(v);
      $('#qc-fee').textContent = fee ? inr(fee) : 'None';
      $('#qc-x').textContent = fee ? Math.round(fee / 1.575) + 'x' : 'n/a';
    };
    qc.addEventListener('input', draw); draw();
  }

  /* ₹10 pack: shrink the grams, watch the real price move */
  const pk = $('#pk-g');
  if (pk) {
    const draw = () => {
      const g = +pk.value;
      $('#pk-v').textContent = g + ' g';
      $('#pk-up').textContent = '+' + ((100 / g - 1) * 100).toFixed(1) + '%';
      $('#pk-m').textContent = inr(Math.round(500 * 100 / g));
    };
    pk.addEventListener('input', draw); draw();
  }


  /* tabs */
  $$('.tbox').forEach((box) => {
    const ts = $$('.tab', box), ps = $$('.tp', box);
    ts.forEach((t) => t.addEventListener('click', () => {
      ts.forEach((x) => { x.classList.toggle('on', x === t); x.setAttribute('aria-selected', x === t); });
      ps.forEach((p) => p.classList.toggle('on', p.dataset.t === t.dataset.t));
    }));
  });

  /* Glico: gut health share of a RM5.5bn supplement market */
  const gl = $('#gl-s');
  if (gl) {
    const draw = () => {
      const s = +gl.value;
      const rm = 5500 * s / 100;
      $('#gl-v').textContent = s + '%';
      $('#gl-rm').textContent = 'RM' + Math.round(rm) + 'M';
      $('#gl-usd').textContent = 'US$' + Math.round(rm * 0.2227) + 'M';
    };
    gl.addEventListener('input', draw); draw();
  }

  /* REVIVA: NPS mix */
  const np = $('#np-p'), nd = $('#np-d');
  if (np && nd) {
    const draw = (src) => {
      let p = +np.value, d = +nd.value;
      if (p + d > 100) { if (src === nd) { p = 100 - d; np.value = p; } else { d = 100 - p; nd.value = d; } }
      $('#np-pv').textContent = p + '%';
      $('#np-dv').textContent = d + '%';
      $('#np-pa').textContent = (100 - p - d) + '%';
      const n = p - d;
      $('#np-n').textContent = (n > 0 ? '+' : '') + n;
    };
    np.addEventListener('input', () => draw(np)); nd.addEventListener('input', () => draw(nd));
    $$('[data-np]').forEach((b) => b.addEventListener('click', () => {
      const [p, d] = b.dataset.np.split(',');
      np.value = p; nd.value = d; draw();
      $$('[data-np]').forEach((x) => x.classList.toggle('on', x === b));
    }));
    draw();
  }

  /* reveal on scroll */
  document.documentElement.classList.add('js');
  const els = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add('in'));

  /* copy email */
  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch (e) { b.textContent = b.dataset.copy; }
  }));

  const pv = $('#pvx');
  if (pv) pv.addEventListener('click', () => $('.preview').remove());
}
