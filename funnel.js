// Upsell, downsell e obrigado.
// O pedido vem do checkout (script.js) pelo sessionStorage. Sem ele (por exemplo,
// quando a plataforma de pagamento redireciona direto para cá), as páginas
// funcionam do mesmo jeito e a de obrigado mostra a versão genérica.
(() => {
  const ORDER_KEY = 'fd_order';

  const ITEMS = {
    essencial: { label: 'Faça em Drywall — Essencial', price: 14.90 },
    completo: { label: 'Faça em Drywall — Completo', price: 29.90 },
    bump: { label: 'Guia Acabamento de Revista', price: 9.90 },
    upsell: { label: 'App Drywall na Foto', price: 47.90 },
    downsell: { label: 'App Drywall na Foto (desconto especial)', price: 29.90 }
  };

  function readOrder() {
    try {
      return JSON.parse(sessionStorage.getItem(ORDER_KEY)) || null;
    } catch (e) {
      return null;
    }
  }

  function saveOrder(order) {
    try {
      sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch (e) {
      /* segue sem salvar */
    }
  }

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // Botões de aceitar/recusar: data-order="upsell:true" grava no pedido antes de seguir o link.
  document.querySelectorAll('[data-order]').forEach((link) => {
    link.addEventListener('click', () => {
      const [field, value] = link.dataset.order.split(':');
      const order = readOrder();
      if (order) {
        order[field] = value === 'true';
        saveOrder(order);
      }
    });
  });

  // Página de obrigado: nome, e-mail e resumo do pedido.
  if (document.body.dataset.page === 'obrigado') {
    const order = readOrder();
    if (!order) return;

    const firstName = (order.name || '').split(' ')[0];
    if (firstName) {
      document.querySelectorAll('.js-name').forEach((el) => { el.textContent = firstName; });
    }
    if (order.email) {
      document.querySelectorAll('.js-email').forEach((el) => { el.textContent = order.email; });
    }

    const items = [ITEMS[order.plan] || ITEMS.completo];
    if (order.bump) items.push(ITEMS.bump);
    if (order.upsell) items.push(ITEMS.upsell);
    else if (order.downsell) items.push(ITEMS.downsell);

    const list = document.getElementById('receipt-items');
    const totalEl = document.getElementById('receipt-total');
    const box = document.getElementById('receipt');
    if (!list || !totalEl || !box) return;

    list.innerHTML = '';
    items.forEach((item) => {
      const li = document.createElement('li');
      const name = document.createElement('span');
      const price = document.createElement('strong');
      name.textContent = item.label;
      price.textContent = formatBRL(item.price);
      li.append(name, price);
      list.appendChild(li);
    });
    totalEl.textContent = formatBRL(items.reduce((sum, item) => sum + item.price, 0));
    box.hidden = false;
  }
})();
