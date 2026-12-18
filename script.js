(() => {
  // Planos e order bump. Os nomes e preços dos itens também estão em funnel.js.
  const PLANS = {
    essencial: {
      name: 'Plano Essencial',
      label: 'Faça em Drywall — Essencial',
      desc: 'Manual +100 capítulos + 100 projetos',
      price: 14.90
    },
    completo: {
      name: 'Plano Completo',
      label: 'Faça em Drywall — Completo',
      desc: 'Manual +100 capítulos + 300 projetos + Lista de loja + Fichas de obra',
      price: 29.90
    }
  };

  const BUMP_PRICE = 9.90;
  const ORDER_KEY = 'fd_order';

  // Para onde ir depois do pagamento. Ao usar uma plataforma (Kiwify, Hotmart etc.),
  // configure este mesmo endereço como página pós-compra do produto principal.
  const NEXT_PAGE = 'upsell.html';

  const modal = document.getElementById('checkout-modal');
  const modalClose = document.getElementById('modal-close');

  const selectedPlanNameEl = document.getElementById('selected-plan-name');
  const summaryPlanLabelEl = document.getElementById('summary-plan-label');
  const summaryPlanDescEl = document.getElementById('summary-plan-desc');
  const summaryPlanPriceEl = document.getElementById('summary-plan-price');
  const bumpCheckbox = document.getElementById('bump-revista');
  const totalValueEl = document.getElementById('checkout-total-value');
  const checkoutForm = document.getElementById('checkout-form');

  const buyerNameInput = document.getElementById('buyer-name');
  const buyerEmailInput = document.getElementById('buyer-email');

  let planKey = 'completo';

  function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function updateCheckoutTotal() {
    const total = PLANS[planKey].price + (bumpCheckbox.checked ? BUMP_PRICE : 0);
    totalValueEl.textContent = formatBRL(total);
  }

  function openModal(key) {
    planKey = key in PLANS ? key : 'completo';
    const plan = PLANS[planKey];

    selectedPlanNameEl.textContent = plan.name;
    summaryPlanLabelEl.textContent = plan.label;
    summaryPlanDescEl.textContent = plan.desc;
    summaryPlanPriceEl.textContent = formatBRL(plan.price);
    bumpCheckbox.checked = false;
    updateCheckoutTotal();

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    buyerNameInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-buy-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.plan));
  });

  bumpCheckbox.addEventListener('change', updateCheckoutTotal);

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const order = {
      plan: planKey,
      bump: bumpCheckbox.checked,
      upsell: false,
      downsell: false,
      name: buyerNameInput.value.trim(),
      email: buyerEmailInput.value.trim()
    };
    try {
      sessionStorage.setItem(ORDER_KEY, JSON.stringify(order));
    } catch (e) {
      // Sem sessionStorage, a página de obrigado mostra a versão genérica.
    }
    window.location.href = NEXT_PAGE;
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
})();
