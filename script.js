document.querySelectorAll('.offer').forEach((card) => {
  const url = card.dataset.url;
  const cta = card.querySelector('.offer-cta');

  if (!url) return;

  const redirect = () => {
    window.location.href = url;
  };

  card.addEventListener('click', (e) => {
    if (e.target.closest('.offer-cta')) return;
    redirect();
  });

  if (cta) {
    cta.addEventListener('click', (e) => {
      e.stopPropagation();
      redirect();
    });
  }

  if (window.matchMedia('(hover: hover)').matches) {
    let raf = null;
    let lastX = 0;
    let lastY = 0;

    const updateTilt = () => {
      raf = null;
      const rect = card.getBoundingClientRect();
      const x = (lastX - rect.left) / rect.width;
      const y = (lastY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * -8;
      const rotateY = (x - 0.5) * 8;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.03)`;
    };

    card.addEventListener('mousemove', (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) {
        card.style.willChange = 'transform';
        raf = requestAnimationFrame(updateTilt);
      }
    }, { passive: true });
    card.addEventListener('mouseleave', () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      card.style.transform = '';
      card.style.willChange = '';
    });
  }
});
