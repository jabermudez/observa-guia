'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = $('#toast');
  let toastTimer;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  $$('.copy').forEach(button => {
    button.addEventListener('click', async () => {
      const text = $('code', button.closest('.codebox')).textContent;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement('textarea');
          area.value = text;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          area.remove();
          if (!ok) throw new Error('Clipboard unavailable');
        }
        button.textContent = 'Copiado';
        notify('Bloque completo copiado.');
        setTimeout(() => { button.textContent = 'Copiar'; }, 1800);
      } catch {
        notify('Selecciona el texto del bloque y usa Ctrl + C.');
      }
    });
  });
  const storageKey = 'observa-guide-v1-progress';
  const boxes = $$('input[data-step]');
  let saved = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(parsed)) saved = parsed;
  } catch { /* Progress is optional; content remains accessible. */ }
  boxes.forEach(box => { box.checked = saved.includes(box.dataset.step); });
  function updateProgress(persist = true) {
    const selected = boxes.filter(box => box.checked).map(box => box.dataset.step);
    $('#progress').value = selected.length;
    $('#progress-text').textContent = `${selected.length} / ${boxes.length}`;
    boxes.forEach(box => box.closest('.step').classList.toggle('complete', box.checked));
    if (persist) {
      try { localStorage.setItem(storageKey, JSON.stringify(selected)); }
      catch { notify('Avance temporal: el navegador no permite guardarlo.'); }
    }
  }
  updateProgress(false);
  boxes.forEach(box => box.addEventListener('change', () => updateProgress()));
  $('#reset-progress').addEventListener('click', () => {
    if (!window.confirm('¿Borrar únicamente el avance guardado en este navegador?')) return;
    boxes.forEach(box => { box.checked = false; });
    updateProgress();
    notify('Avance reiniciado. Los archivos del laboratorio no cambian.');
  });
  const menuButton = $('#menu-toggle');
  const sidebar = $('#sidebar');
  function closeMenu() {
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
  menuButton.addEventListener('click', () => {
    const open = sidebar.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  $$('#sidebar nav a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  document.addEventListener('click', event => {
    if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  const navLinks = $$('#sidebar nav a');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-5% 0px -80% 0px', threshold: 0 });
    $$('.chapter').forEach(chapter => observer.observe(chapter));
  }
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const indexed = $$('.step, #problemas details, #comparacion, #recursos').map((item, i) => {
    if (!item.id) item.id = `ayuda-${i}`;
    const title = $('h3, summary, h2', item)?.textContent || 'Referencia';
    return { id: item.id, title, text: normalize(item.textContent) };
  });
  const results = $('#search-results');
  $('#search').addEventListener('input', event => {
    const query = normalize(event.target.value.trim());
    results.replaceChildren();
    results.hidden = query.length < 2;
    if (results.hidden) return;
    const words = query.split(/\s+/);
    const matches = indexed.filter(item => words.every(word => item.text.includes(word))).slice(0, 8);
    if (!matches.length) {
      const p = document.createElement('p');
      p.textContent = 'Sin resultados. Prueba con un nombre de servicio o un síntoma.';
      results.appendChild(p);
      return;
    }
    matches.forEach(item => {
      const link = document.createElement('a');
      link.href = `#${item.id}`;
      link.textContent = item.title;
      link.addEventListener('click', () => {
        const target = document.getElementById(item.id);
        if (target.tagName === 'DETAILS') target.open = true;
      });
      results.appendChild(link);
    });
    const tip = document.createElement('small');
    tip.textContent = 'Hasta 8 coincidencias. Todos los contenidos siguen visibles.';
    results.appendChild(tip);
  });
  let printState = [];
  window.addEventListener('beforeprint', () => {
    printState = $$('details').map(item => ({ item, open: item.open }));
    printState.forEach(({ item }) => { item.open = true; });
  });
  window.addEventListener('afterprint', () => {
    printState.forEach(({ item, open }) => { item.open = open; });
  });
  $('#print').addEventListener('click', () => window.print());
})();
