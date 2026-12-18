(() => {
  // Botões dos planos: levam ao checkout da HeroGateway.
  // Repassa os parâmetros do anúncio (utm_source, fbclid etc.) para o checkout,
  // assim a venda fica ligada à campanha que trouxe o cliente.
  // O evento InitiateCheckout do Pixel é disparado pela própria HeroGateway
  // quando o checkout abre; não dispare aqui para não duplicar.
  const params = new URLSearchParams(window.location.search);
  if (![...params.keys()].length) return;

  document.querySelectorAll('.js-checkout').forEach((link) => {
    const url = new URL(link.href);
    params.forEach((value, key) => {
      if (!url.searchParams.has(key)) url.searchParams.set(key, value);
    });
    link.href = url.toString();
  });
})();
