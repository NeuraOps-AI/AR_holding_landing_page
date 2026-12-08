(() => {
  const hero = document.querySelector('.opening');
  const frames = [...hero.querySelectorAll('.opening-slide')];
  const choices = [...hero.querySelectorAll('.photo-choice')];
  const controls = hero.querySelector('.photo-controls');
  const playback = controls.querySelector('.photo-playback');
  const caption = controls.querySelector('.photo-caption');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 6500;
  let wantsPlay = !reduced.matches;
  let visible = false;
  let current = 0;
  let requested = 0;
  let timer;
  let fade;

  function ready(index) {
    const image = frames[index].firstElementChild;
    return image.complete && image.naturalWidth > 0;
  }

  function schedule() {
    clearTimeout(timer);
    const playing = wantsPlay && visible && !document.hidden && !controls.hidden;
    hero.dataset.playing = String(playing);
    const label = wantsPlay ? 'Pause slideshow' : 'Play slideshow';
    playback.dataset.action = wantsPlay ? 'pause' : 'play';
    playback.setAttribute('aria-label', label);
    playback.title = label;
    if (playing) timer = setTimeout(() => {
      for (let step = 1; step < frames.length; step++) {
        const next = (current + step) % frames.length;
        if (ready(next)) { show(next); break; }
      }
    }, interval);
  }

  function show(index) {
    if (!ready(index)) return;
    requested = index;
    if (fade || index === current) return;
    const outgoing = frames[current];
    const incoming = frames[index];
    current = index;
    outgoing.classList.replace('is-current', 'is-previous');
    incoming.classList.add('is-current');
    choices.forEach((choice, i) => choice.setAttribute('aria-pressed', String(i === current)));
    caption.textContent = choices[current].dataset.name;
    schedule();

    // An opaque outgoing photo stays beneath the dissolve, including when looping to the first.
    if (reduced.matches || !outgoing.firstElementChild.naturalWidth) {
      outgoing.classList.remove('is-previous');
      return;
    }
    fade = incoming.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1150, easing: 'ease-in-out' });
    fade.onfinish = () => {
      outgoing.classList.remove('is-previous');
      fade = null;
      if (requested !== current) show(requested);
    };
  }

  function updateImages() {
    choices.forEach((button, i) => { button.disabled = !ready(i); });
    controls.hidden = choices.filter(button => !button.disabled).length < 2;
    if (!ready(current)) {
      const first = frames.findIndex((_, i) => ready(i));
      if (first >= 0 && frames[current].firstElementChild.complete) show(first);
    }
    schedule();
  }

  hero.dataset.motion = '';
  frames.forEach(frame => {
    frame.firstElementChild.addEventListener('load', updateImages);
    frame.firstElementChild.addEventListener('error', updateImages);
  });
  choices.forEach((button, index) => button.addEventListener('click', () => {
    wantsPlay = false;
    schedule();
    show(index);
  }));
  playback.addEventListener('click', () => {
    wantsPlay = !wantsPlay;
    if (!wantsPlay) fade?.finish();
    schedule();
  });
  controls.addEventListener('focusin', event => {
    if (event.target !== playback && event.target.matches(':focus-visible')) {
      wantsPlay = false;
      schedule();
    }
  });
  reduced.addEventListener('change', event => {
    if (event.matches) {
      wantsPlay = false;
      fade?.finish();
    }
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(hero);
  updateImages();
})();
