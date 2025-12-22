// Basic client-side validation for project forms
(function () {
  function trimValue(el) { if (el && typeof el.value === 'string') el.value = el.value.trim(); }

  function validateForm(form) {
    // Trim all inputs/textarea
    form.querySelectorAll('input, textarea').forEach(trimValue);
    // Let HTML5 validation handle basic checks
    if (!form.checkValidity()) {
      form.reportValidity();
      return false;
    }
    return true;
  }

  function attach(form) {
    if (!form) return;
    form.addEventListener('submit', function (e) {
      if (!validateForm(form)) {
        e.preventDefault();
        e.stopPropagation();
      }
    });

    // Clear custom validity on input
    form.querySelectorAll('input, textarea').forEach(function (el) {
      el.addEventListener('input', function () { el.setCustomValidity(''); });
    });
  }

  function init() {
    attach(document.querySelector('.popup__form'));
    attach(document.querySelector('.contact-form__form'));
    attach(document.querySelector('.subscribe-items__form'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

