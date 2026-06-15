document.addEventListener("DOMContentLoaded", function() {

    // Seleccionamos todos los elementos que tengan la clase 'fade-element'
    const fadeElements = document.querySelectorAll('.fade-element');

    // Configuramos el observador
    const observerOptions = {
        root: null, // usa el viewport del navegador
        rootMargin: '0px',
        threshold: 0.15 // El elemento aparecerá cuando el 15% sea visible en pantalla
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Añadimos la clase 'visible' que dispara la animación CSS
                entry.target.classList.add('visible');
                // Dejamos de observar el elemento una vez que ya apareció
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Iteramos sobre cada sección para que el observador la vigile
    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // Lógica para el Menú Hamburguesa
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            // Activa o desactiva el menú
            const isOpen = navLinks.classList.toggle('nav-active');

            // Activa la animación de la X
            hamburger.classList.toggle('toggle');

            // Actualiza atributos de accesibilidad
            hamburger.setAttribute('aria-expanded', isOpen);
            hamburger.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
        });
    }

    // Cerrar el menú automáticamente al hacer clic en un enlace
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            hamburger.classList.remove('toggle');
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Abrir menú de navegación');
        });
    });
});
