const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    });
});

const metricValues = document.querySelectorAll('.metric-value');
const metricsSection = document.querySelector('.metrics-bar');

const animateCounter = (element) => {

    const rawTarget = element.getAttribute('data-count');
    if (!rawTarget) return; 

    const target = parseInt(rawTarget);
    const duration = 2000; 
    const frameRate = 16; 
    const totalFrames = duration / frameRate;
    const increment = target / totalFrames;
    
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
 
            element.textContent = target + "+"; 
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, frameRate);
};


if (metricsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                metricValues.forEach(metric => {
                    
                    if (metric.hasAttribute('data-count')) {
                        animateCounter(metric);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(metricsSection);
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const servicio = document.getElementById('servicio').value;
        const descripcion = document.getElementById('descripcion').value.trim();
        
        if (!nombre || !email || !telefono || !servicio || !descripcion) {
            alert('ERROR DE PROTOCOLO: Todos los campos son requeridos para iniciar la solicitud.');
            return;
        }
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> TRANSMITIENDO...';
        submitBtn.disabled = true;
  
        setTimeout(() => {
            alert('TRANSMISIÓN EXITOSA: Su solicitud de operaciones ha sido recibida. El equipo de enlace se comunicará en breve.');
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        if (mobileToggle) {
            const icon = mobileToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    }
});

