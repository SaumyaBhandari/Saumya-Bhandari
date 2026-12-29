(() => {
  const work = 'Career and Work';
  const shelf = document.querySelector('.shelf-tabs');
  if (shelf) {
    const buttons = [...shelf.querySelectorAll('button')];
    const preview = document.querySelectorAll('.home-article-list .article-card');
    function select(category) {
      buttons.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.shelf === category)));
      preview.forEach(card => card.hidden = card.dataset.category !== category);
      const link = document.querySelector('.shelf-more');
      link.href = 'articles.html?' + new URLSearchParams({category});
      link.textContent = 'More in ' + category + ' ↗';
    }
    buttons.forEach(button => button.onclick = () => select(button.dataset.shelf));
    select('Philosophy');
    shelf.hidden = false;
    return;
  }
  const list = document.querySelector('[data-article-list]');
  if (!list) return;
  const cards = [...list.querySelectorAll('.article-card')];
  const search = document.querySelector('#article-search');
  const sort = document.querySelector('#article-sort');
  const filters = [...document.querySelectorAll('[data-article-filter]')];
  const counter = document.querySelector('[data-article-count]');
  const empty = document.querySelector('[data-article-empty]');
  const reset = document.querySelector('[data-article-reset]');
  const company = document.querySelector('#company');
  const normalize = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const query = new URLSearchParams(location.search);
  company.value = query.get('company') || '';
  let category = company.value ? work : query.get('category') || (query.has('tag') || query.has('q') ? 'All' : 'Philosophy');
  if (!filters.some(f=>f.dataset.articleFilter===category)) category='All';
  search.value = query.get('q') || query.get('tag') || '';
  function update() {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let matches = 0;
    const ordered = [...cards].sort((a,b) => {
      if (sort.value==='reading') return a.dataset.minutes-b.dataset.minutes || a.dataset.order-b.dataset.order;
      const dates=a.dataset.date.localeCompare(b.dataset.date);
      return (sort.value==='oldest'?dates:-dates) || a.dataset.order-b.dataset.order;
    });
    for (const card of ordered) {
      const show = (category==='All'||card.dataset.category===category) &&
        (!company.value||card.dataset.company===company.value) &&
        words.every(word=>normalize(card.dataset.search).includes(word));
      card.hidden=!show;
      if(show) matches++;
      list.append(card);
    }
    for (const filter of filters) {
      const active=filter.dataset.articleFilter===category;
      filter.classList.toggle('active',active);
      filter.setAttribute('aria-pressed',String(active));
    }
    company.closest('.company-bar').hidden = category!==work;
    counter.textContent = matches + (matches===1?' article':' articles') + (matches===cards.length?'':' of '+cards.length);
    empty.hidden=matches!==0;
    reset.hidden=category==='All'&&!search.value;
    const url = new URL(location.href);
    ['tag','category','company','q'].forEach(k=>url.searchParams.delete(k));
    url.searchParams.set('category',category);
    if(company.value) url.searchParams.set('company',company.value);
    if(search.value) url.searchParams.set('q',search.value);
    if(url.href!==location.href) history.replaceState(null,'',url);
  }
  document.querySelector('[data-article-controls]').hidden=false;
  filters.forEach(filter=>filter.onclick=()=>{
    category=filter.dataset.articleFilter;
    company.value='';
    update();
  });
  search.oninput=sort.onchange=company.onchange=update;
  reset.onclick=()=>{category='All';company.value=search.value='';update();search.focus()};
  update();
})();
