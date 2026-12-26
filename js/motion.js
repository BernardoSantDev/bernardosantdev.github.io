/* Animações de entrada discretas e atalho de retorno ao topo. */
export function initMotion() {
    const topButton = document.querySelector('#back-to-top');
    function updateTop() { topButton.hidden = window.scrollY < 500; }
    window.addEventListener('scroll', updateTop, { passive: true });
    window.addEventListener('resize', updateTop, { passive: true });
    updateTop();
    topButton.addEventListener('click', () => {
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
        document.querySelector('.brand').focus({ preventScroll: true });
    });
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        });
    }, { threshold: .08 });
    document.querySelectorAll('main .section').forEach(section => {
        section.classList.add('reveal-on-scroll');
        observer.observe(section);
    });
}
