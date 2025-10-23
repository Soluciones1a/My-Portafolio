// ===== CONFIGURACIÓN INICIAL =====
// Esperamos a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio de Jesús Darío Torrado cargado correctamente');
    
    // Inicializamos todas las funcionalidades
    initNavigation();
    initContactForm();
    initScrollEffects();
    initMobileMenu();
});

// ===== NAVEGACIÓN SUAVE =====
function initNavigation() {
    // Obtenemos todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Agregamos un evento click a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenimos el comportamiento por defecto
            
            // Obtenemos el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculamos la posición de la sección (restando la altura de la navbar)
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Hacemos scroll suave hasta la sección
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Cerramos el menú móvil si está abierto
                closeMobileMenu();
            }
        });
    });
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
    // Obtenemos el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Agregamos un evento de envío al formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenimos el envío por defecto del formulario
            
            // Obtenemos los datos del formulario
            const formData = new FormData(this);
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const mensaje = formData.get('mensaje');
            
            // Validamos que todos los campos estén llenos
            if (!nombre || !email || !mensaje) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }
            
            // Validamos el formato del email
            if (!isValidEmail(email)) {
                showNotification('Por favor, ingresa un email válido', 'error');
                return;
            }
            
            // Simulamos el envío del formulario
            simulateFormSubmission(nombre, email, mensaje);
        });
    }
}

// ===== VALIDACIÓN DE EMAIL =====
function isValidEmail(email) {
    // Expresión regular para validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== SIMULACIÓN DE ENVÍO DEL FORMULARIO =====
function simulateFormSubmission(nombre, email, mensaje) {
    // Mostramos un mensaje de carga
    showNotification('Enviando mensaje...', 'loading');
    
    // Simulamos un delay de 2 segundos (como si fuera una petición real)
    setTimeout(() => {
        // Mostramos el mensaje de éxito en consola (como se requiere)
        console.log('Formulario enviado correctamente');
        
        // Mostramos mensaje de éxito al usuario
        showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
        
        // Limpiamos el formulario
        document.getElementById('contactForm').reset();
        
        // Aquí podrías agregar código para enviar los datos a un servidor real
        // Por ejemplo: sendToServer(nombre, email, mensaje);
        
    }, 2000);
}

// ===== SISTEMA DE NOTIFICACIONES =====
function showNotification(message, type = 'info') {
    // Creamos el elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    `;
    
    // Colores según el tipo de notificación
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        loading: '#007bff',
        info: '#17a2b8'
    };
    
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Agregamos la notificación al body
    document.body.appendChild(notification);
    
    // Animamos la entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Removemos la notificación después de 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// ===== EFECTOS DE SCROLL =====
function initScrollEffects() {
    // Creamos un observador para detectar cuando los elementos entran en la vista
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregamos la clase 'animate' cuando el elemento es visible
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1, // Se activa cuando el 10% del elemento es visible
        rootMargin: '0px 0px -50px 0px' // Margen adicional
    });
    
    // Observamos todos los elementos que queremos animar
    const elementsToAnimate = document.querySelectorAll('.experience-card, .project-card, .skill-item');
    elementsToAnimate.forEach(element => {
        observer.observe(element);
    });
    
    // Efecto de navbar al hacer scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Agregamos/removemos clase según la dirección del scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling hacia abajo
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling hacia arriba
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// ===== MENÚ MÓVIL =====
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            // Alternamos la clase 'active' en el menú
            navMenu.classList.toggle('active');
            
            // Animamos las barras del hamburguesa
            this.classList.toggle('active');
        });
        
        // Cerramos el menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });
        
        // Cerramos el menú al hacer click fuera de él
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

// ===== FUNCIÓN PARA CERRAR MENÚ MÓVIL =====
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu && hamburger) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
}

// ===== EFECTOS ADICIONALES =====
// Agregamos estilos CSS dinámicos para las animaciones
const style = document.createElement('style');
style.textContent = `
    .experience-card,
    .project-card,
    .skill-item {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .experience-card.animate,
    .project-card.animate,
    .skill-item.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .navbar {
        transition: transform 0.3s ease;
    }
    
    .hamburger.active .bar:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active .bar:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }
    
    .hamburger.active .bar:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
`;
document.head.appendChild(style);

// ===== FUNCIONES ADICIONALES PARA FUTURAS MEJORAS =====
// Función para enviar datos a un servidor real (comentada para uso futuro)
/*
function sendToServer(nombre, email, mensaje) {
    const data = {
        nombre: nombre,
        email: email,
        mensaje: mensaje,
        timestamp: new Date().toISOString()
    };
    
    // Aquí podrías hacer una petición AJAX o fetch a tu servidor
    fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Datos enviados al servidor:', data);
    })
    .catch(error => {
        console.error('Error al enviar datos:', error);
    });
}
*/

// ===== FUNCIÓN PARA MOSTRAR INFORMACIÓN DE DESARROLLO =====
// Esta función es útil para desarrolladores que quieren entender el código
function showDeveloperInfo() {
    console.log(`
    ===== INFORMACIÓN DEL PORTAFOLIO =====
    Desarrollado para: Jesús Darío Torrado
    Tecnologías: HTML5, CSS3, JavaScript ES6+
    Características:
    - Diseño responsive
    - Navegación suave
    - Formulario de contacto funcional
    - Efectos de scroll
    - Menú móvil
    - Notificaciones dinámicas
    ======================================
    `);
}

// Ejecutamos la función de información del desarrollador
showDeveloperInfo();
