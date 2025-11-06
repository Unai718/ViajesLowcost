document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('formulario');
    const mensaje = document.getElementById('mensaje');

    formulario.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const destino = document.getElementById('destino').value.trim();

        if (nombre === '' || email === '') {
            mensaje.style.color = 'red';
            mensaje.textContent = 'Por favor, completa tu nombre y correo.';
            return;
        }

        mensaje.style.color = 'black';
        mensaje.textContent = `¡Gracias ${nombre}! Hemos recibido tu solicitud para viajar a ${destino || 'cualquier destino'} y te contactaremos pronto.`;

        formulario.reset();
    });

    const buscadorButton = document.querySelector('.hero button');
    buscadorButton.addEventListener('click', () => {
        document.querySelector('.destinos').scrollIntoView({
            behavior: 'smooth'
        });
    });

    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50){
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        animateOnScroll();
    });

    const faders = document.querySelectorAll('.destinos h2, .card, .interes h2, .interes-item, .contacto h2');

    function animateOnScroll() {
        faders.forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight - 100) {
                el.classList.add('fade-in');
            }
        });
    }

    animateOnScroll();
});
