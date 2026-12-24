{
  // Mobile menu
  const btn = document.getElementById('menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Work filter
  const grid = document.getElementById('work-grid');
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f;
    grid.querySelectorAll('.work-card').forEach(c => { c.hidden = f !== 'all' && c.dataset.kind !== f; });
  }));


  // Workstream explorer tabs
  const tabs = [...document.querySelectorAll('.wsx-tab')];
  const pick = t => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  };
  // On phones, move each panel directly under its tab (accordion); back on desktop
  const wsxHome = document.querySelector('.wsx > div:last-child');
  const mq = window.matchMedia('(max-width: 820px)');
  const place = () => {
    tabs.forEach(t => {
      const p = document.getElementById(t.getAttribute('aria-controls'));
      if (mq.matches) t.after(p); else wsxHome.appendChild(p);
    });
    // desktop always shows one panel
    if (!mq.matches && !tabs.some(t => t.getAttribute('aria-selected') === 'true')) pick(tabs[0]);
  };
  if (tabs.length && wsxHome) { place(); mq.addEventListener('change', place); }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => {
      const was = t.getAttribute('aria-selected') === 'true';
      if (mq.matches && was) {
        // phones: tapping the open row collapses it
        t.setAttribute('aria-selected', 'false');
        document.getElementById(t.getAttribute('aria-controls')).hidden = true;
        return;
      }
      pick(t);
      if (mq.matches && !was) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      pick(n); n.focus();
    });
  });

  // Contact form
  const form = document.getElementById('contact-form');
  if (form) {
    try {
      const s = new URLSearchParams(location.search).get('s');
      const box = s && document.getElementById('svc-' + s);
      if (box) box.checked = true;
    } catch (e) {}
    form.addEventListener('submit', e => {
      e.preventDefault();
      const note = document.getElementById('form-note');
      const d = new FormData(form);
      if (!d.get('name') || !d.get('email')) {
        note.textContent = 'Please add your name and email so I can reply.';
        note.classList.add('show');
        return;
      }
      // Until a form service is connected, hand the message to the visitor's email app.
      const lines = [
        'Name: ' + d.get('name'), 'Business: ' + (d.get('business') || ''),
        'Email: ' + d.get('email'), 'Phone: ' + (d.get('phone') || ''),
        'Website: ' + (d.get('website') || ''), 'Interested in: ' + d.getAll('services').join(', '),
        'Heard about SimplexIT: ' + (d.get('source') || ''), '', d.get('message') || ''
      ];
      const href = 'mailto:chadhowell11@simplexit.ai?subject=' + encodeURIComponent('First look request: ' + (d.get('business') || d.get('name'))) + '&body=' + encodeURIComponent(lines.join('\n'));
      note.textContent = 'Thanks! Your email app should open with your note ready to send. If it doesn\'t, email chadhowell11@simplexit.ai or call 985-373-5409.';
      note.classList.add('show');
      location.href = href;
    });
  }
}

