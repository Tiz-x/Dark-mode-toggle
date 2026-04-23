 // --- Stars ---
  const starsContainer = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.className = 'star-dot';
    s.style.cssText = `
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      --dur:${2 + Math.random()*4}s;
      --delay:${Math.random()*5}s;
      --op:${0.3 + Math.random()*0.7};
      width:${Math.random()>0.8?3:2}px;
      height:${Math.random()>0.8?3:2}px;
    `;
    starsContainer.appendChild(s);
  }

  // --- Toggle logic ---
  const html = document.documentElement;
  const btn = document.getElementById('toggleBtn');
  const corePath = document.getElementById('corePath');
  const sparkles = [sp1, sp2, sp3, sp4, sp5];
  const modeWord = document.getElementById('modeWord');
  const leftStatus = document.getElementById('leftStatus');
  const rightStatus = document.getElementById('rightStatus');
  const cardVal1 = document.getElementById('cardVal1');
  const cardVal2 = document.getElementById('cardVal2');
  const cardVal3 = document.getElementById('cardVal3');
  let isDark = false;
  let switchCount = 0;

  // Sun path: circle at center
  const sunPath = "M14 8 A6 6 0 1 1 13.99 8Z";
  // Moon path: crescent using two arcs
  const moonPath = "M14 6 A8 8 0 1 0 14 22 A5 5 0 1 1 14 6Z";

  function animateSparkles() {
    sparkles.forEach((sp, i) => {
      sp.style.transition = 'none';
      sp.style.transform = 'scale(0)';
      sp.style.opacity = '0';
      setTimeout(() => {
        sp.style.transition = `transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${i*0.07}s, opacity 0.5s ease ${i*0.07}s`;
        sp.style.transform = 'scale(1)';
        sp.style.opacity = '0.85';
        setTimeout(() => {
          sp.style.transition = `transform 0.4s ease ${i*0.05}s, opacity 0.4s ease ${i*0.05}s`;
          sp.style.transform = 'scale(0)';
          sp.style.opacity = '0';
        }, 600);
      }, 50);
    });
  }

  function morphCore(toDark) {
    // Animate d attribute manually via requestAnimationFrame
    const start = performance.now();
    const duration = 700;

    // We'll do a CSS trick: swap class and use CSS transition on fill
    // For true path morphing, animate the path directly
    corePath.style.transition = 'fill 0.7s ease, d 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    corePath.setAttribute('d', toDark ? moonPath : sunPath);
  }

  function triggerRipple(toDark) {
    const r = document.getElementById('rippleEl');
    r.style.background = toDark ? 'rgba(124,106,245,0.4)' : 'rgba(200,86,42,0.3)';
    r.style.left = toDark ? '70px' : '10px';
    r.style.top = '15px';
    r.style.animation = 'none';
    r.offsetHeight; // reflow
    r.style.animation = 'ripple 0.6s ease-out forwards';
  }

  function toggle() {
    isDark = !isDark;
    switchCount++;

    html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    btn.setAttribute('aria-checked', isDark);

    morphCore(isDark);
    animateSparkles();
    triggerRipple(isDark);

    // Update text
    modeWord.textContent = isDark ? 'dark' : 'light';
    leftStatus.textContent = isDark ? '—' : 'Light';
    rightStatus.textContent = isDark ? 'Dark' : '—';
    cardVal1.textContent = isDark ? 'Dark' : 'Light';
    cardVal2.textContent = switchCount;
    cardVal3.textContent = isDark ? '🌙' : '☀️';
  }

  btn.addEventListener('click', toggle);

  // Keyboard
  btn.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });

  // Init SVG path
  corePath.setAttribute('d', sunPath);