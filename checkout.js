// Preencha os dois links HTTPS fornecidos pelo checkout antes de abrir as vendas.
const checkoutLinks = {
  essencial: '',
  completo: '',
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
