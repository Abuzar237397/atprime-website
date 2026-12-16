(() => {
  const section = document.querySelector('.build-journey');
  if (!section) return;
  const sticky = section.querySelector('.journey-sticky');
  const images = [...section.querySelectorAll('.journey-image')];
  const buttons = [...section.querySelectorAll('.phase')];
  const stages = [
    ['Demolition & preparation', 'A new vision begins with careful strip-out, site preparation and pool excavation.'],
    ['Civil & structural works', 'Foundations, reinforced concrete, blockwork and the swimming pool shell take shape.'],
    ['Finishing & fit-out', 'Glazing, façade finishes, pool tiling and landscape construction bring the details together.'],
    ['Completed villa & pool', 'The finished home, sparkling pool and landscaped outdoor space are ready for handover.']
  ];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let current = -1, queued = false;
  const show = (index) => {
    if (index === current) return;
    current = index;
    document.querySelector('#journey-number').textContent = String(index + 1).padStart(2, '0') + ' / 04';
    document.querySelector('#journey-title').textContent = stages[index][0];
    document.querySelector('#journey-desc').textContent = stages[index][1];
    images.forEach((img, i) => img.classList.toggle('active', i === index));
    buttons.forEach((btn, i) => {
      btn.classList.toggle('selected', i === index);
      btn.classList.toggle('completed', i < index);
      if (i === index) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current');
    });
  };
  const update = () => {
    queued = false;
    if (reduce.matches) return;
    const room = Math.max(1, section.offsetHeight - sticky.offsetHeight);
    const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / room));
    show(Math.min(3, Math.floor(progress * 4)));
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  buttons.forEach((btn, i) => btn.addEventListener('click', () => {
    if (reduce.matches) { show(i); return; }
    const room = Math.max(1, section.offsetHeight - sticky.offsetHeight);
    const top = window.scrollY + section.getBoundingClientRect().top + room * ((i + .08) / 4);
    window.scrollTo({top, behavior: 'smooth'});
  }));
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule, {passive:true});
  show(0); update();
})();
