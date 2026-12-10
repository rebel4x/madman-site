(() => {
  const wrap = document.getElementById('vesperWrap');
  const figure = document.getElementById('vesper');
  const status = document.getElementById('status');
  let statusTimer;
  const say = (message) => { status.textContent = message; status.classList.add('show'); clearTimeout(statusTimer); statusTimer = setTimeout(() => status.classList.remove('show'), 2200); };
  // Pointer motion makes the apparition subtly lean away, then settle back.
  if (wrap && figure && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const move = (event) => {
      const box = wrap.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
      const y = (event.clientY - (box.top + box.height / 2)) / (box.height / 2);
      const rx = Math.max(-1, Math.min(1, x));
      const ry = Math.max(-1, Math.min(1, y));
      figure.style.transform = `translate3d(${rx * -8}px, ${ry * 6}px, 0) rotate(${rx * -2.3}deg) scale(${1 + Math.abs(rx) * .018})`;
      wrap.classList.add('is-hovered');
    };
    const reset = () => { figure.style.transform = 'translate3d(0,0,0) rotate(0deg) scale(1)'; wrap.classList.remove('is-hovered'); };
    document.addEventListener('pointermove', move, {passive:true});
    document.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
  }

  const backdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalKicker = document.getElementById('modalKicker');
  const modalText = document.getElementById('modalText');
  const modalAction = document.getElementById('modalAction');
  const close = () => { backdrop.classList.remove('open'); backdrop.setAttribute('aria-hidden','true'); };
  const content = {
    notes: { kicker:'A NOTE LEFT IN THE WALL', title:'Notes', text:'The lights flicker even when the power is gone. Do not follow the sound beneath the floor. If the figure moves, look away only once.', action:'OPEN THE GALLERY ↗', href:'gallery.html' },
    shop: { kicker:'ROOM 004 / SEALED', title:'The shop is sleeping', text:'There is nothing for sale here yet. The shelves are empty, but something has been left behind.', action:'RETURN TO THE THRESHOLD', href:'index.html' },
    help: { kicker:'HOW TO MOVE THROUGH THIS PLACE', title:'Help', text:'Choose one of the flower markers. Gallery opens the photo archive. Notes and shop reveal hidden rooms. Music turns a quiet ambient drone on or off. Move your pointer over Vesper and she will shift toward it. The game entrance is hidden here.', action:'ENTER THE GAME ↗', href:'https://madmanawoken.base44.app/' }
  };
  document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
    const item = content[button.dataset.modal]; if (!item) return;
    modalKicker.textContent = item.kicker; modalTitle.textContent = item.title; modalText.textContent = item.text;
    modalAction.textContent = item.action; modalAction.href = item.href; modalAction.hidden = false;
    backdrop.classList.add('open'); backdrop.setAttribute('aria-hidden','false'); document.getElementById('modalClose').focus();
  }));
  document.getElementById('modalClose').addEventListener('click', close);
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  // User-initiated low ambient drone. Nothing plays until the music flower is pressed.
  const toggle = document.getElementById('musicToggle');
  const label = document.getElementById('musicLabel');
  let audioContext = null, master = null, oscillators = [];
  const stopMusic = () => {
    if (!audioContext || !master) return;
    const ctx = audioContext;
    master.gain.setTargetAtTime(0, ctx.currentTime, .25);
    setTimeout(() => { oscillators.forEach(o => { try { o.stop(); } catch (_) {} }); oscillators = []; ctx.close().catch(()=>{}); audioContext = null; master = null; }, 900);
  };
  toggle.addEventListener('click', async () => {
    if (audioContext) {
      stopMusic(); toggle.setAttribute('aria-pressed','false'); label.textContent='music'; say('THE SILENCE RETURNS'); return;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) throw new Error('Audio unavailable');
      audioContext = new Ctx(); await audioContext.resume();
      master = audioContext.createGain(); master.gain.value = 0.0001; master.connect(audioContext.destination);
      const notes = [55, 55.7, 82.4];
      notes.forEach((hz,i) => { const osc = audioContext.createOscillator(); const gain = audioContext.createGain(); osc.type = i === 2 ? 'triangle' : 'sine'; osc.frequency.value = hz; gain.gain.value = i === 2 ? .12 : .23; osc.connect(gain); gain.connect(master); osc.start(); oscillators.push(osc); });
      master.gain.setTargetAtTime(.045, audioContext.currentTime, 1.8);
      toggle.setAttribute('aria-pressed','true'); label.textContent='music on'; say('A LOW SOUND BEGINS');
    } catch (_) { audioContext = null; say('THE MUSIC CANNOT BE HEARD HERE'); }
  });
})();
