// Links públicos de pagamento da Mivvo.
const checkoutLinks = {
  essencial: 'https://app.mivvo.com.br/checkout/01a222fa-c23f-7da0-aa10-a146cc8c000f',
  completo: 'https://app.mivvo.com.br/checkout/01a222a8-cab3-75d4-b83f-9983717a5bd7',
};

const upgradeDialog = document.getElementById('upgrade-dialog');
const upgradeLink = document.getElementById('open-upgrade');

if (upgradeLink && upgradeDialog && typeof upgradeDialog.showModal === 'function') {
  upgradeLink.setAttribute('aria-haspopup', 'dialog');
  upgradeLink.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    upgradeDialog.showModal();
    event.preventDefault();
  });
}

document.querySelectorAll('[data-checkout]').forEach((button) => {
  button.addEventListener('click', () => {
    const plan = button.dataset.checkout;
    const link = checkoutLinks[plan];
    if (link && new URL(link).protocol === 'https:') {
      window.location.assign(link);
      return;
    }
    const status = document.getElementById('checkout-status')
      ?? (button.closest('.closing-card')
        ? document.getElementById('closing-notice')
        : document.getElementById('purchase-notice'));
    const planName = plan === 'essencial' ? 'Essencial (R$ 10,00)' : 'Kit Completo (R$ 29,90)';
    status.textContent = 'O checkout do kit ' + planName + ' estará disponível em breve.';
    status.classList.add('show');
  });
});
