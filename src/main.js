import '@styles/main.scss'

export function setupCounter(element) {
    let counter = 0
    const setCounter = (count) => {
      counter = count
      element.innerHTML = `count is ${counter}`
    }
    element.addEventListener('click', () => setCounter(counter + 1))
    setCounter(0)
  }
  
const expandableList = document.querySelector('.about__list-block');
const expandButton = document.querySelector('.expandButton');

if (expandableList && expandButton) {
  expandButton.addEventListener('click', () => {
    expandableList.classList.toggle('expanded');

    const isExpanded = expandableList.classList.contains('expanded');
    expandButton.textContent = isExpanded ? 'Скрыть мои услуги' : 'Показать остальное...';
    expandButton.setAttribute('aria-expanded', String(isExpanded));
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealElements = document.querySelectorAll(
    '.about__img, .about__block, .services > .section-kicker, .services__title, .services__intro, .service, .contacts > .section-kicker, .contacts__title, .contacts__intro, .contacts__phone, .contacts__wrapper, .information > .section-kicker, .information__title, .information__block'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
  });
  document.documentElement.classList.add('motion-ready');
}
