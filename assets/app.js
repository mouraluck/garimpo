/* ============================================================
   garimpo⭑ — interações, animações e cena 3D
   (GSAP + ScrollTrigger, Motion e three.js)
   Os produtos vêm de assets/data.js (window.GARIMPO).
   ============================================================ */

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const M = window.Motion;
const hasGsap = typeof gsap !== 'undefined';
if (hasGsap && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const PRODUTOS = (window.GARIMPO && window.GARIMPO.produtos) || [];
const POR_PAGINA = (window.GARIMPO && window.GARIMPO.porPagina) || 9;
const page = document.body.dataset.page;

/* ---------- fábrica de cards ---------- */
function cardHTML(p) {
  return `
  <a class="card" data-tilt data-tag="${p.tag}" href="${p.link}" target="_blank" rel="sponsored noopener"
     style="--glow:${p.glow}" aria-label="${p.nome} — ver oferta em ${p.lojaNome}">
    <span class="glare"></span>
    <div class="card-media">
      <span class="halo"></span>
      <img src="${p.img}" alt="${p.nome}" referrerpolicy="no-referrer" loading="lazy" decoding="async">
      ${p.vendas ? `<span class="off">${p.vendas}</span>` : ''}
    </div>
    <div class="card-body">
      <div class="meta-row">
        <span class="store ${p.loja}">${p.lojaNome}</span>
        <span class="tagchip">${p.tag}</span>
      </div>
      <h3>${p.nome}</h3>
      <p class="blurb">${p.blurb}</p>
      <div class="buy-row">
        <div class="price">${p.precoAntigo ? `<s>${p.precoAntigo}</s>` : ''}<b>${p.preco}</b></div>
        <span class="go">ver oferta
          <span class="circ"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"
            stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>
        </span>
      </div>
    </div>
  </a>`;
}

/* ---------- tilt 3D (GSAP quickTo) ---------- */
function bindTilt(scope) {
  if (!hasGsap || !finePointer || reduce) return;
  scope.querySelectorAll('[data-tilt]').forEach(card => {
    gsap.set(card, { transformPerspective: 1000 });
    const rx = gsap.quickTo(card, 'rotationX', { duration: .55, ease: 'power3' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: .55, ease: 'power3' });
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5;
      const py = (e.clientY - r.top) / r.height - .5;
      ry(px * 9); rx(-py * 8);
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    card.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ---------- botões magnéticos (Motion springs) ---------- */
function bindMagnets(scope) {
  if (!finePointer || reduce) return;
  scope.querySelectorAll('[data-magnet]').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .32;
      const y = (e.clientY - r.top - r.height / 2) * .42;
      if (M) M.animate(btn, { x, y }, { type: M.spring, stiffness: 320, damping: 24 });
      else if (hasGsap) gsap.to(btn, { x, y, duration: .4 });
    });
    btn.addEventListener('pointerleave', () => {
      if (M) M.animate(btn, { x: 0, y: 0 }, { type: M.spring, stiffness: 220, damping: 14 });
      else if (hasGsap) gsap.to(btn, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1, .45)' });
    });
  });
}

/* ---------- chrome compartilhado ---------- */
bindMagnets(document);

if (hasGsap && finePointer && !reduce) {
  const gx = gsap.quickTo('.glow', 'x', { duration: 1.1, ease: 'power3' });
  const gy = gsap.quickTo('.glow', 'y', { duration: 1.1, ease: 'power3' });
  addEventListener('pointermove', e => { gx(e.clientX); gy(e.clientY); });
} else {
  const glow = document.querySelector('.glow');
  if (glow) glow.style.display = 'none';
}

if (hasGsap && !reduce) {
  ScrollTrigger.create({ start: 40, toggleClass: { targets: '.nav', className: 'scrolled' } });
  gsap.from('.foot-mark', { yPercent: 42, autoAlpha: 0, duration: 1, scrollTrigger: { trigger: 'footer', start: 'top 82%' } });
}

/* ============================================================
   PÁGINA INICIAL
   ============================================================ */
if (page === 'home') {
  const grid = document.getElementById('grid');
  grid.innerHTML = PRODUTOS.filter(p => p.home).map(cardHTML).join('');
  bindTilt(grid);

  const nota = document.getElementById('more-note');
  if (nota) nota.textContent = `são ${PRODUTOS.length} achados no total, com filtro por categoria`;

  if (hasGsap && finePointer && !reduce) {
    const layers = [...document.querySelectorAll('.stage-layer')].map(el => ({
      x: gsap.quickTo(el, 'x', { duration: .9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: .9, ease: 'power3' }),
      d: parseFloat(el.dataset.depth || .05)
    }));
    addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      layers.forEach(l => { l.x(nx * 320 * l.d); l.y(ny * 220 * l.d); });
    });
  }

  if (hasGsap && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.nav-inner', { y: -26, autoAlpha: 0, duration: .7 }, .1)
      .from('.hero .eyebrow', { y: 16, autoAlpha: 0, duration: .55 }, .28)
      .from('.hero h1 .line-inner', { yPercent: 112, duration: 1.05, stagger: .09, ease: 'power4.out' }, .34)
      .from('.hero .sub', { y: 22, autoAlpha: 0, duration: .7 }, .8)
      .from('.cta-row', { y: 18, autoAlpha: 0, duration: .6 }, .95)
      .from('.hero-meta', { autoAlpha: 0, duration: .6 }, 1.1)
      .from('.hero-stage', { scale: .9, autoAlpha: 0, duration: 1.15, ease: 'power2.out' }, .5)
      .from('.chip-float', { scale: .4, autoAlpha: 0, stagger: .11, ease: 'back.out(2.2)', duration: .6 }, 1.05)
      .from('.badge-spin', { scale: 0, rotation: -100, autoAlpha: 0, ease: 'back.out(1.7)', duration: .8 }, 1.2)
      .from('.scroll-hint', { autoAlpha: 0 }, 1.5);

    gsap.to('.hero-stage', { y: -70, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.hero-copy', { y: -34, autoAlpha: .25, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: 1 } });

    gsap.fromTo('.marquee', { x: 60 }, { x: -60, ease: 'none', scrollTrigger: { trigger: '.marquee', start: 'top bottom', end: 'bottom top', scrub: 1.2 } });

    document.querySelectorAll('.section-head').forEach(el => {
      gsap.from(el, { y: 44, autoAlpha: 0, duration: .9, scrollTrigger: { trigger: el, start: 'top 86%' } });
    });

    ScrollTrigger.batch('.card', {
      start: 'top 90%',
      onEnter: batch => gsap.fromTo(batch,
        { y: 54, autoAlpha: 0, rotateX: 7 },
        { y: 0, autoAlpha: 1, rotateX: 0, duration: .9, stagger: .09, ease: 'power3.out', overwrite: true })
    });

    gsap.from('.more-row', { y: 30, autoAlpha: 0, duration: .8, scrollTrigger: { trigger: '.more-row', start: 'top 92%' } });
    gsap.from('.spot-copy > *', { y: 34, autoAlpha: 0, stagger: .08, duration: .8, scrollTrigger: { trigger: '.spot-card', start: 'top 74%' } });
    gsap.fromTo('.spot-img', { y: 60, rotation: -3 }, { y: -46, rotation: 3, ease: 'none', scrollTrigger: { trigger: '.spot-card', start: 'top bottom', end: 'bottom top', scrub: 1.3 } });

    ScrollTrigger.batch('.step', {
      start: 'top 88%',
      onEnter: batch => gsap.fromTo(batch, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .8, stagger: .12, ease: 'power3.out', overwrite: true })
    });
  }
}

/* ============================================================
   VITRINE COMPLETA — filtros + paginação
   ============================================================ */
if (page === 'vitrine') {
  const grid = document.getElementById('grid');
  const pag = document.getElementById('pagination');
  const count = document.getElementById('count');
  const state = { tag: 'todos', page: 1 };

  // chips de filtro gerados a partir das tags do catálogo
  const filtros = document.getElementById('filters');
  const tags = ['todos', ...new Set(PRODUTOS.map(p => p.tag))];
  filtros.innerHTML = tags.map(t =>
    `<button class="chip ${t === 'todos' ? 'on' : ''}" data-filter="${t}">${t === 'todos' ? 'tudo' : t}</button>`).join('');
  const chips = filtros.querySelectorAll('.chip[data-filter]');

  const filtrados = () => PRODUTOS.filter(p => state.tag === 'todos' || p.tag === state.tag);

  function renderPagination(pages) {
    if (pages <= 1) { pag.innerHTML = ''; return; }
    let html = `<button class="page-btn" data-go="prev" aria-label="página anterior" ${state.page === 1 ? 'disabled' : ''}>←</button>`;
    for (let i = 1; i <= pages; i++) {
      html += `<button class="page-btn ${i === state.page ? 'on' : ''}" data-go="${i}"
        ${i === state.page ? 'aria-current="page"' : ''}>${String(i).padStart(2, '0')}</button>`;
    }
    html += `<button class="page-btn" data-go="next" aria-label="próxima página" ${state.page === pages ? 'disabled' : ''}>→</button>`;
    pag.innerHTML = html;
    pag.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
      const go = b.dataset.go;
      state.page = go === 'prev' ? state.page - 1 : go === 'next' ? state.page + 1 : parseInt(go, 10);
      renderPage(true);
      document.querySelector('.section-head').scrollIntoView({ behavior: reduce ? 'instant' : 'smooth' });
    }));
  }

  function renderPage(animate) {
    const items = filtrados();
    const pages = Math.max(1, Math.ceil(items.length / POR_PAGINA));
    state.page = Math.min(Math.max(1, state.page), pages);
    const slice = items.slice((state.page - 1) * POR_PAGINA, state.page * POR_PAGINA);

    const aplicar = () => {
      grid.innerHTML = slice.map(cardHTML).join('');
      bindTilt(grid);
      count.textContent = `${items.length} achado${items.length === 1 ? '' : 's'} · página ${state.page} de ${pages}`;
      renderPagination(pages);
      if (hasGsap && !reduce) gsap.fromTo(grid.children,
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: .6, stagger: .05, ease: 'power3.out', overwrite: true });
    };

    if (animate && hasGsap && !reduce && grid.children.length) {
      gsap.to(grid.children, { autoAlpha: 0, y: -10, duration: .18, stagger: .015, ease: 'power1.in', onComplete: aplicar });
    } else aplicar();
  }

  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.toggle('on', c === chip));
    if (M && !reduce) M.animate(chip, { scale: [.88, 1] }, { type: M.spring, stiffness: 500, damping: 18 });
    state.tag = chip.dataset.filter;
    state.page = 1;
    renderPage(true);
  }));

  renderPage(false);

  if (hasGsap && !reduce) {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.nav-inner', { y: -26, autoAlpha: 0, duration: .7 }, .1)
      .from('.catalog .eyebrow', { y: 16, autoAlpha: 0, duration: .55 }, .25)
      .from('.catalog h2', { y: 34, autoAlpha: 0, duration: .8 }, .35)
      .from('.catalog .count', { autoAlpha: 0, duration: .6 }, .55)
      .from('.catalog .filters', { y: 16, autoAlpha: 0, duration: .6 }, .5);
  }
}

/* ============================================================
   three.js — formas 3D de estúdio (rim light colorido)
   ============================================================ */
if (!reduce) (async () => {
  try {
    const THREE = await import('three');
    const canvas = document.getElementById('fx');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setSize(innerWidth, innerHeight);
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xf4f2ec, 9, 24);
    const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, .1, 60);
    camera.position.z = 11;

    // formas de porcelana com luzes pastel (violeta / ciano / lime)
    scene.add(new THREE.AmbientLight(0xffffff, 1.35));
    const l1 = new THREE.PointLight(0x8b7bff, 220, 30); l1.position.set(-8, 6, 5); scene.add(l1);
    const l2 = new THREE.PointLight(0x5fd6f0, 180, 28); l2.position.set(8, -5, 6); scene.add(l2);
    const l3 = new THREE.PointLight(0xc8ff4d, 150, 24); l3.position.set(3, 7, -2); scene.add(l3);
    const l4 = new THREE.DirectionalLight(0xffffff, .5); l4.position.set(-2, 8, 6); scene.add(l4);

    const mat = () => new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .42, metalness: .06 });
    const group = new THREE.Group();
    scene.add(group);

    const defs = [
      { geo: new THREE.TorusGeometry(2.1, .52, 48, 96), pos: [4.9, .6, -2.2], spin: [.10, .14], amp: .5, vel: .5, fase: 0 },
      { geo: new THREE.IcosahedronGeometry(1.15, 0), pos: [-5.3, -2.5, -1.6], spin: [.16, .11], amp: .4, vel: .4, fase: 2 },
      { geo: new THREE.SphereGeometry(.78, 48, 48), pos: [-3.7, 3.1, -3], spin: [0, .05], amp: .55, vel: .33, fase: 4 },
      { geo: new THREE.TorusGeometry(.95, .3, 32, 72), pos: [6.6, -3.4, -4], spin: [.2, .12], amp: .45, vel: .6, fase: 1 },
      { geo: new THREE.DodecahedronGeometry(.9, 0), pos: [-7, 1.4, -4.5], spin: [.12, .18], amp: .5, vel: .45, fase: 3 },
      { geo: new THREE.IcosahedronGeometry(.55, 0), pos: [2.3, 4.4, -5], spin: [.22, .16], amp: .6, vel: .7, fase: 5 },
    ];
    const shapes = defs.map(d => {
      const m = new THREE.Mesh(d.geo, mat());
      m.position.set(...d.pos);
      m.userData = d;
      group.add(m);
      return m;
    });

    let mx = 0, my = 0, tx = 0, ty = 0;
    if (finePointer) addEventListener('pointermove', e => {
      tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5);
    });
    addEventListener('resize', () => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    });

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const t = clock.getElapsedTime();
      mx += (tx - mx) * .04; my += (ty - my) * .04;
      shapes.forEach(s => {
        const d = s.userData;
        s.rotation.x = t * d.spin[0] + d.fase;
        s.rotation.y = t * d.spin[1] + d.fase;
        s.position.y = d.pos[1] + Math.sin(t * d.vel + d.fase) * d.amp;
      });
      group.position.x = mx * 1.3;
      group.rotation.y = mx * .07;
      group.rotation.x = my * .05;
      group.position.y = scrollY * .0016;
      renderer.render(scene, camera);
    });
  } catch (err) {
    console.warn('three.js indisponível — seguindo sem a cena 3D', err);
  }
})();
