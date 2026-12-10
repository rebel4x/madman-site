(() => {
  const cards = [...document.querySelectorAll('.gallery-card')];
  const box = document.getElementById('lightbox');
  const image = document.getElementById('lightboxImage');
  const caption = document.getElementById('lightboxCaption');
  let current = 0;
  const show = (index) => {
    current = (index + cards.length) % cards.length;
    const img = cards[current].querySelector('img');
    image.src = img.src; image.alt = img.alt;
    caption.textContent = cards[current].querySelector('figcaption span').textContent;
    box.classList.add('open'); box.setAttribute('aria-hidden','false');
  };
  const close = () => { box.classList.remove('open'); box.setAttribute('aria-hidden','true'); image.src=''; };
  cards.forEach(card => card.addEventListener('click', () => show(Number(card.dataset.index))));
  box.querySelector('.close').addEventListener('click', close);
  box.querySelector('.prev').addEventListener('click', () => show(current-1));
  box.querySelector('.next').addEventListener('click', () => show(current+1));
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => { if (!box.classList.contains('open')) return; if (e.key==='Escape') close(); if (e.key==='ArrowLeft') show(current-1); if (e.key==='ArrowRight') show(current+1); });
})();
