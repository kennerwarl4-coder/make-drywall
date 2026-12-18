(() => {
  // Botões dos planos: levam ao checkout da HeroGateway.
  // 1) Repassa os parâmetros do anúncio (utm_source, fbclid etc.) para o checkout,
  //    assim a venda fica ligada à campanha que trouxe o cliente.
  // 2) Avisa o Pixel do Meta que a pessoa iniciou o checkout.
  const params = new URLSearchParams(window.location.search);

  document.querySelectorAll('.js-checkout').forEach((link) => {
    if ([...params.keys()].length) {
      const url = new URL(link.href);
      params.forEach((value, key) => {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
      });
      link.href = url.toString();
    }

    link.addEventListener('click', () => {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'InitiateCheckout', {
          value: Number(link.dataset.value) || undefined,
          currency: 'BRL',
          content_name: link.dataset.plan
        });
      }
    });
  });
})();
