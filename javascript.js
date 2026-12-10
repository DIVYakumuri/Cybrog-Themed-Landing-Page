document.addEventListener('DOMContentLoaded', () => {
  // 1. Interactive Organic Synaptic Waveform Canvas
  const canvas = document.getElementById('neural-canvas');
  const stage = document.getElementById('hero-stage');
  const readout = document.getElementById('cursor-readout');

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let width = 500;
    let height = 360;
    let mouse = { x: -999, y: -999, active: false };
    let phase = 0;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width > 0 ? rect.width : 500;
      height = rect.height > 0 ? rect.height : 360;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeCanvas).observe(canvas);
    }

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
      mouse.active = true;
      if (readout) {
        readout.textContent = `IMPULSE: ${Math.max(0, Math.round(mouse.x))}Hz // ${Math.max(0, Math.round(mouse.y))}mV`;
      }
    }

    const targetEl = stage || canvas;

    targetEl.addEventListener('mousemove', (e) => {
      updatePointer(e.clientX, e.clientY);
    });

    targetEl.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    targetEl.addEventListener('mouseleave', () => {
      mouse.active = false;
      if (readout) readout.textContent = 'MOVE CURSOR TO STIMULATE';
    });

    targetEl.addEventListener('touchend', () => {
      mouse.active = false;
      if (readout) readout.textContent = 'MOVE CURSOR TO STIMULATE';
    });

    function drawWaveforms() {
      ctx.clearRect(0, 0, width, height);
      const strands = 9;

      for (let s = 0; s < strands; s++) {
        ctx.beginPath();
        const isFocal = s === 4;
        ctx.strokeStyle = isFocal ? '#ff4d1c' : 'rgba(18, 19, 22, 0.25)';
        ctx.lineWidth = isFocal ? 2.4 : 1.15;

        const baseY = (height / (strands + 1)) * (s + 1);

        for (let x = 0; x <= width; x += 5) {
          const dist = mouse.active ? Math.hypot(x - mouse.x, baseY - mouse.y) : 999;
          const influence = Math.max(0, 1 - dist / 160);

          const wave =
            Math.sin(x * 0.016 + phase + s * 0.5) * (10 + influence * 38) +
            Math.cos(x * 0.032 - phase * 1.4) * (4 + influence * 16);

          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      phase += 0.04;
      requestAnimationFrame(drawWaveforms);
    }

    drawWaveforms();
  }

  // 2. Editorial Accordion Spec Index (+ / × Toggle)
  const specRows = document.querySelectorAll('.spec-row');

  specRows.forEach((row) => {
    const trigger = row.querySelector('.spec-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isAlreadyOpen = row.classList.contains('active');

      specRows.forEach((otherRow) => {
        otherRow.classList.remove('active');
        const otherBtn = otherRow.querySelector('.spec-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isAlreadyOpen) {
        row.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Mobile Navigation Drawer
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');

  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // 4. Clean Fitting Consultation Form
  const fittingForm = document.getElementById('fitting-form');
  const formResult = document.getElementById('form-result');

  if (fittingForm && formResult) {
    fittingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('user-name');
      const emailInput = document.getElementById('user-email');
      const systemInput = document.getElementById('system-choice');

      const name = nameInput ? nameInput.value.trim() : 'Guest';
      const email = emailInput ? emailInput.value.trim() : '';
      const system = systemInput ? systemInput.value : '';
      const dossier = 'KF-' + Math.floor(1000 + Math.random() * 9000);

      formResult.textContent = `Session reserved for ${name} (${system}). Dossier #${dossier} dispatched to ${email}.`;
      fittingForm.reset();
    });
  }
});