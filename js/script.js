
// =========================================
// JOÃO PANETO - PORTFÓLIO
// Funcionalidades JavaScript
// =========================================


// MENU MOBILE

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

menuToggle.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Fechar menu' : 'Abrir menu'
    );

});


// FECHAR MENU AO CLICAR EM UM LINK

navItems.forEach(link => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');

    });

});


// ANO AUTOMÁTICO NO RODAPÉ

const currentYear = document.querySelector('#current-year');

currentYear.textContent = `© ${new Date().getFullYear()}`;


// ANIMAÇÃO AO ROLAR A PÁGINA

const revealElements = document.querySelectorAll('.reveal');

const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {

    revealElements.forEach(element => {
        element.classList.add('visible');
    });

} else {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

}
