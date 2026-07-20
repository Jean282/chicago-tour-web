// Efecto de aparición al bajar (Scroll animado)
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Lógica de clonación para el Carrusel Infinito de Reseñas
const track = document.getElementById('reviewTrack');
if (track) {
    const clone = track.innerHTML;
    track.innerHTML += clone;
}

// Evento de tu botón de descarga REAL
const downloadBtn = document.getElementById('downloadBtn');
const downloadMessage = document.getElementById('downloadMessage');

downloadBtn.addEventListener('click', () => {
    // Te avisa en la página que la descarga está abriendo
    downloadMessage.style.display = 'block';
    downloadMessage.textContent = "¡Redirigiendo a la descarga! Asegúrate de tener espacio en tu disco...";

    // Aquí pegas el link real de tu Google Drive, Mega, MediaFire, etc.
    const linkDeDescarga = "https://download946.mediafire.com/k2nlax2ksghgz7wmq7tUBkzwUn6C_G8f8kLtKFWnjyyu8KcVgPq0t-Ok7P56xqRVFptrKk80MoxZ1TM5PcqhnlRb0yIR4bg4icYHW3SA__u24Hmzy-3rrG2LyWF0Gsj_AHGyWZ5hZOZAX2FqG5u5S_Tj31SwY3DIRNqjHCfl91mWCeTp/2dp4ki4oek0sowq/Game+Chicago+Tour+VR.rar";

    // Esto abre el enlace de descarga en una pestaña nueva al toque
    window.open(linkDeDescarga, '_blank');

    // Desaparece el mensaje después de 5 segundos
    setTimeout(() => {
        downloadMessage.style.display = 'none';
        // Regresa el texto a la normalidad por si le vuelven a dar clic
        downloadMessage.textContent = "¡Descargando el ejecutable! Preparando tu recorrido...";
    }, 5000);
});

// Lógica de la sección de Preguntas Frecuentes (FAQ)
const faqItems = document.querySelectorAll('.faq-item');
const expandAllBtn = document.getElementById('expandAllBtn');
const collapseAllBtn = document.getElementById('collapseAllBtn');
const extraFaqs = document.querySelectorAll('.extra-faq');

// Para abrir o cerrar una pregunta al darle clic
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        // Cierra todas las demás preguntas primero (opcional, si quieres que solo haya una abierta a la vez)
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Abre o cierra la pregunta en la que hiciste clic
        item.classList.toggle('active');
    });
});

// Mostrar las 10 preguntas ocultas
expandAllBtn.addEventListener('click', () => {
    extraFaqs.forEach(faq => {
        faq.style.display = 'block';
    });
    // Ocultar botón expandir y mostrar el de colapsar
    expandAllBtn.style.display = 'none';
    collapseAllBtn.style.display = 'inline-block';
});

// Ocultar de nuevo las 10 preguntas
collapseAllBtn.addEventListener('click', () => {
    extraFaqs.forEach(faq => {
        faq.style.display = 'none';
        faq.classList.remove('active'); // Se asegura de cerrarlas si se quedaron abiertas
    });
    // Volver a mostrar el botón de expandir
    collapseAllBtn.style.display = 'none';
    expandAllBtn.style.display = 'inline-block';
});