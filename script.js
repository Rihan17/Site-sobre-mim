// Particles.js configuration
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 200,
            "density": {
                "enable": true,
                "value_area": 1000
            }
        },
        "color": {
            "value": "#ffffff"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            },
            "polygon": {
                "nb_sides": 5
            }
        },
        "opacity": {
            "value": 0.7,
            "random": true,
            "anim": {
                "enable": true,
                "speed": 0.5,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 1.5,
            "random": true,
            "anim": {
                "enable": true,
                "speed": 1,
                "size_min": 0.5,
                "sync": false
            }
        },
        "line_linked": {
            "enable": false,
            "distance": 150,
            "color": "#ffffff",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 0.5,
            "direction": "none",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "bubble"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 0.5
                }
            },
            "bubble": {
                "distance": 100,
                "size": 5,
                "duration": 2,
                "opacity": 2,
                "speed": 3
            },
            "repulse": {
                "distance": 200,
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll reveal animations
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '50px',
    duration: 1000,
    delay: 200,
    reset: true
});

sr.reveal('.hero-content, .hero-image', { origin: 'left' });
sr.reveal('.section-title, .about-content, .projects-grid, .timeline', { interval: 200 });
sr.reveal('.project-card', { interval: 200, origin: 'bottom' });
sr.reveal('.timeline-item', { interval: 200 });

// Modal de Sucesso
const successModal = document.getElementById('successModal');
const successCloseButton = successModal.querySelector('.close-button');
const successModalButton = successModal.querySelector('.modal-button');

function openSuccessModal() {
    successModal.classList.add('show');
}

function closeSuccessModal() {
    successModal.classList.remove('show');
}

successCloseButton.addEventListener('click', closeSuccessModal);
successModalButton.addEventListener('click', closeSuccessModal);

// Modal de Erro
const errorModal = document.getElementById('errorModal');
const errorCloseButton = errorModal.querySelector('.close-button');
const errorModalButton = errorModal.querySelector('.modal-button');

function openErrorModal() {
    errorModal.classList.add('show');
}

function closeErrorModal() {
    errorModal.classList.remove('show');
}

errorCloseButton.addEventListener('click', closeErrorModal);
errorModalButton.addEventListener('click', closeErrorModal);

// Fecha qualquer modal ao clicar fora do conteúdo do modal
window.addEventListener('click', function(event) {
    if (event.target == successModal) {
        closeSuccessModal();
    }
    if (event.target == errorModal) {
        closeErrorModal();
    }
});

// Formulário de contato (Envio de email)
const form = document.querySelector('#form');
form.addEventListener('submit', function (e) {
    e.preventDefault();
    emailjs.init({
        publicKey: "slG5oTlZWAZLd-HgX",
    });

    emailjs.sendForm("service_rihan", "template_l76alwf", form)
        .then((response) => {
            openSuccessModal(); 
            form.reset();
        })
        .catch((error) => {
            console.log(error);
            openErrorModal(); 
        });
});

