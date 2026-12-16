(function () {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const brandLink = document.querySelector('.company-name');

  function activateTab(tabName) {
    // Update button ARIA states
    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-tab') === tabName;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    // Toggle matching content panel
    tabPanels.forEach((panel) => {
      const isMatch = panel.id === `panel-${tabName}`;
      panel.classList.toggle('active', isMatch);
      panel.hidden = !isMatch;
    });
  }

  // Tab click listeners
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateTab(btn.getAttribute('data-tab'));
    });
  });

  // Reset to home tab when clicking company name
  if (brandLink) {
    brandLink.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab('home');
    });
  }
})();
