// Link do checkout do Plano Completo por R$ 19,90 (HeroGateway).
// Se ficar vazio, a oferta só aparece em teste (arquivo local, localhost ou
// ?ver-oferta no endereço) e, no site, o Essencial vai direto ao checkout dele.
const LINK_COMPLETO_1990 = 'https://herogateway.com/c/ZXAM6RJY?o=FWV3KSF4';

if (LINK_COMPLETO_1990) {
  const accept = document.getElementById('upsellAccept');
  if (accept) accept.href = LINK_COMPLETO_1990;
}

(() => {
  // Botões dos planos: levam ao checkout da HeroGateway.
  // Repassa os parâmetros do anúncio (utm_source, fbclid etc.) para o checkout,
  // assim a venda fica ligada à campanha que trouxe o cliente.
  // O evento InitiateCheckout do Pixel é disparado pela própria HeroGateway
  // quando o checkout abre; não dispare aqui para não duplicar.
  const params = new URLSearchParams(window.location.search);
  if (![...params.keys()].length) return;

  document.querySelectorAll('.js-checkout[href]').forEach((link) => {
    const url = new URL(link.href);
    params.forEach((value, key) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    link.href = url.toString();
  });
})();

(() => {
  // Lightbox para ampliar as 3 folhas reais de projeto na página.
  const modal = document.getElementById('projectLightbox');
  if (!modal) return;

  const imgEl = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  let lastTrigger = null;

  const openLightbox = (trigger) => {
    lastTrigger = trigger;
    imgEl.src = trigger.dataset.src;
    imgEl.alt = trigger.dataset.title;
    titleEl.textContent = trigger.dataset.title;
    modal.hidden = false;
    document.body.classList.add('lightbox-open');
    const closeBtn = modal.querySelector('.lightbox-close');
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    modal.hidden = true;
    imgEl.src = '';
    document.body.classList.remove('lightbox-open');
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll('.js-lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn));
  });

  modal.querySelectorAll('.js-lightbox-close').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeLightbox();
  });
})();

(() => {
  // Carrossel minimalista dos 3 projetos reais (setas + pontos).
  const track = document.querySelector('.js-deliverable-carousel');
  if (!track) return;

  const slides = [...track.querySelectorAll('.deliverable-slide')];
  const dots = [...document.querySelectorAll('.js-carousel-dots .carousel-dot')];
  const prevBtn = document.querySelector('.js-carousel-prev');
  const nextBtn = document.querySelector('.js-carousel-next');
  let activeIndex = 0;

  const setActiveDot = (index) => {
    activeIndex = Math.max(0, Math.min(slides.length - 1, index));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeIndex));
  };

  const goTo = (index) => {
    const target = slides[Math.max(0, Math.min(slides.length - 1, index))];
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    setActiveDot(index);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(activeIndex + 1));
  dots.forEach((dot) => {
    dot.addEventListener('click', () => goTo(Number(dot.dataset.index)));
  });

  let scrollTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      slides.forEach((slide, i) => {
        const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(center - slideCenter);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActiveDot(closest);
    }, 60);
  }, { passive: true });
})();

(() => {
  // Oferta do Completo por R$ 19,90, mostrada a quem escolhe o Essencial.
  const dialog = document.getElementById('upsellCompleto');
  const trigger = document.querySelector('.js-checkout[data-plan="essencial"]');
  if (!dialog || !trigger || typeof dialog.showModal !== 'function') return;

  const isTest = ['', 'localhost', '127.0.0.1'].includes(window.location.hostname)
    || new URLSearchParams(window.location.search).has('ver-oferta');
  if (!LINK_COMPLETO_1990 && !isTest) return;

  const accept = document.getElementById('upsellAccept');
  const decline = document.getElementById('upsellDecline');

  trigger.addEventListener('click', (e) => {
    // Ctrl/Cmd/Shift + clique abre o checkout em outra aba, como um link normal.
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    // Copia na hora, para levar também os parâmetros do anúncio (utm etc.).
    decline.href = trigger.href;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('upsell-open');
  });

  accept.addEventListener('click', (e) => {
    if (!LINK_COMPLETO_1990) {
      e.preventDefault();
      window.alert('Teste: falta colar o link do checkout de R$ 19,90 no topo do script.js.');
      return;
    }
    dialog.close();
  });
  decline.addEventListener('click', () => dialog.close());
  dialog.querySelector('.js-upsell-close').addEventListener('click', () => dialog.close());
  // Clique fora do card (no fundo escuro) fecha.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => document.body.classList.remove('upsell-open'));
})();
