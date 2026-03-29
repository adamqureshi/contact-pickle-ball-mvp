(function () {
  const pageTitle = document.title;
  const pageUrl = window.location.href;
  const yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach((el) => (el.textContent = new Date().getFullYear()));

  const city = document.body.getAttribute('data-city') || '';
  const forms = document.querySelectorAll('form[data-lead-form]');

  forms.forEach((form) => {
    const sourcePage = form.querySelector('input[name="source_page"]');
    const pageUrlField = form.querySelector('input[name="_url"]');
    const nextField = form.querySelector('input[name="_next"]');
    const subjectField = form.querySelector('input[name="_subject"]');
    const cityField = form.querySelector('[data-city-input]');
    const referrerField = form.querySelector('input[name="referrer"]');

    if (sourcePage) sourcePage.value = pageTitle;
    if (pageUrlField) pageUrlField.value = pageUrl;
    if (referrerField) referrerField.value = document.referrer || 'direct';

    if (subjectField && city) {
      subjectField.value = `New ${city} portable pickleball court lead`;
    }

    if (cityField && city && !cityField.value.trim()) {
      cityField.value = city;
    }

    if (nextField) {
      const relativeNext = nextField.getAttribute('data-relative-next') || nextField.value || 'thanks/';
      nextField.value = new URL(relativeNext, window.location.href).href;
    }
  });
})();