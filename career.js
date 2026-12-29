/* Progressive enhancement: every chapter and project remains accessible without JS. */
(() => {
  'use strict';
  document.querySelectorAll('[data-timeline]').forEach(timeline => {
    const map = timeline.querySelector('.life-map');
    const entries = [...timeline.querySelectorAll('.life-entry')];
    const nodes = entries.map(entry => entry.querySelector('[data-life-node]'));
    const cards = entries.map(entry => entry.querySelector('.life-card'));
    const route = timeline.querySelector('.life-route');
    const line = timeline.querySelector('.life-route-line');
    const leader = timeline.querySelector('.life-route-leader');
    const watermark = timeline.querySelector('.life-watermark');
    const status = timeline.querySelector('.life-status');
    const previous = timeline.querySelector('.life-prev');
    const next = timeline.querySelector('.life-next');
    const counter = timeline.querySelector('.life-counter');
    if (!map || !entries.length || nodes.some(node => !node) || cards.some(card => !card)) return;

    const hover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let active = entries.length - 1;
    let pinned = active;
    let cursor = active;
    let points = [];
    let compact = false;
    let cardTop = 12;
    let closing = false;
    let measuredWidth = 0;

    function positionCard() {
      if (active < 0 || !points.length) { leader.setAttribute('d', ''); return; }
      const card = cards[active];
      const point = points[active];
      const left = compact ? (map.clientWidth - card.offsetWidth) / 2 : map.clientWidth - card.offsetWidth - 12;
      card.style.left = `${left}px`;
      card.style.top = `${cardTop}px`;
      card.style.setProperty('--pointer-x', `${point.x - left}px`);
      leader.setAttribute('d', '');
    }

    function select(index, { pin = false, announce = false, focus = false } = {}) {
      index = Math.max(0, Math.min(entries.length - 1, index));
      active = cursor = index;
      if (pin) pinned = index;
      nodes.forEach((node, i) => {
        node.setAttribute('aria-expanded', String(i === index));
        node.tabIndex = i === index ? 0 : -1;
        cards[i].hidden = i !== index;
      });
      watermark.textContent = entries[index].dataset.year;
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${entries.length}`;
      previous.disabled = index === 0;
      next.disabled = index === entries.length - 1;
      if (announce) status.textContent = `Chapter ${index + 1} of ${entries.length}: ${cards[index].querySelector('h3').textContent}.`;
      positionCard();
      if (focus) nodes[index].focus({ preventScroll: true });
    }

    function close({ restoreFocus = true } = {}) {
      active = pinned = -1;
      cards.forEach(card => { card.hidden = true; });
      nodes.forEach(node => node.setAttribute('aria-expanded', 'false'));
      leader.setAttribute('d', '');
      if (restoreFocus) {
        closing = true;
        nodes[cursor].focus({ preventScroll: true });
        closing = false;
        status.textContent = 'Chapter closed. Choose another point to keep exploring.';
      }
    }

    function draw() {
      const width = map.clientWidth;
      if (!width) return;
      measuredWidth = width;
      compact = window.matchMedia('(max-width: 899px)').matches;
      // Reserve enough room for every card so switching chapters never shifts the page.
      const hidden = cards.map(card => card.hidden);
      map.classList.add('is-measuring');
      cards.forEach(card => { card.hidden = false; });
      const tallest = Math.max(...cards.map(card => card.offsetHeight));
      cards.forEach((card, i) => { card.hidden = hidden[i]; });
      map.classList.remove('is-measuring');
      // Sample the same expanding spiral for the line and chapter positions.
      const span = compact ? Math.min(width, 490) : width - 390;
      const plotHeight = compact ? 370 : Math.max(440, tallest + 60);
      const left = compact ? (width-span)/2 : 0;
      cardTop = compact ? plotHeight + 8 : (plotHeight-tallest)/2;
      const height = compact ? cardTop + tallest + 12 : plotHeight;
      map.style.height = height + 'px';
      route.setAttribute('viewBox', [0,0,width,height].join(' '));
      function spiral(i) {
        const angle = 3.24 + i * 1.12;
        const r = .30 + .70 * i / (entries.length-1);
        return [r*Math.cos(angle), r*Math.sin(angle)];
      }
      const marks = entries.map((_,i)=>spiral(i));
      function scale(axis, size, inset) {
        const coordinates = marks.map(p=>p[axis]);
        const min = Math.min(...coordinates);
        return value=>inset + (value-min)*(size-2*inset)/(Math.max(...coordinates)-min);
      }
      const x = scale(0,span,compact ? 32 : 46);
      const y = scale(1,plotHeight,35);
      function project([a,b]) { return {x:left+x(a), y:y(b)}; }
      points = marks.map(project);
      line.setAttribute('d', Array.from({length:(entries.length-1)*40+1},(_,i)=>{
        const p = project(spiral(i/40));
        return (i?'L':'M') + p.x.toFixed(2)+' '+p.y.toFixed(2);
      }).join(' '));
      nodes.forEach((node,i)=>{
        node.style.setProperty('--point-x',points[i].x+'px');
        node.style.setProperty('--point-y',points[i].y+'px');
      });
      positionCard();
    }

    nodes.forEach((node, index) => {
      node.addEventListener('pointerenter', event => {
        if (hover.matches && event.pointerType !== 'touch') select(index);
      });
      node.addEventListener('click', () => select(index, { pin: true, announce: true }));
      node.addEventListener('focus', () => { if (!closing) select(index, { pin: true, announce: true }); });
      node.addEventListener('keydown', event => {
        const move = { ArrowLeft: index - 1, ArrowUp: index - 1, ArrowRight: index + 1, ArrowDown: index + 1, Home: 0, End: entries.length - 1 }[event.key];
        if (move === undefined) return;
        event.preventDefault();
        select(move, { pin: true, announce: true, focus: true });
      });
      cards[index].querySelector('.life-card-close').addEventListener('click', () => close());
    });
    map.addEventListener('pointerleave', () => {
      if (!hover.matches || map.contains(document.activeElement)) return;
      if (pinned < 0) close({ restoreFocus: false });
      else select(pinned);
    });
    timeline.addEventListener('keydown', event => {
      if (event.key === 'Escape' && active >= 0) { event.preventDefault(); close(); }
    });
    previous.addEventListener('click', () => select(cursor - 1, { pin: true, announce: true }));
    next.addEventListener('click', () => select(cursor + 1, { pin: true, announce: true }));

    timeline.classList.add('timeline-ready');
    [...nodes, ...timeline.querySelectorAll('.life-card-close,.life-instructions,.life-controls,.life-route,.life-watermark')].forEach(element => { element.hidden = false; element.removeAttribute('hidden'); });
    select(active);
    draw();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { if (map.clientWidth !== measuredWidth) draw(); }).observe(map);
    } else window.addEventListener('resize', draw);
    if (document.fonts?.ready) document.fonts.ready.then(draw);
  });

  const projectLinks = [...document.querySelectorAll('.career-jump a')];
  if (projectLinks.length && 'IntersectionObserver' in window) {
    const visible = new Map();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target.id, entry));
      const current = [...visible.values()]
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      projectLinks.forEach(link => {
        if (current && link.hash === `#${current.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-140px 0px -50% 0px', threshold: 0 });
    document.querySelectorAll('.career-entry').forEach(project => observer.observe(project));
  }
})();
