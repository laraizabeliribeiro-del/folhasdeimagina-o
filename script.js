// ==================== SCROLL SMOOTH NAVIGATION ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== CTA BUTTON ==================== 
document.querySelector('.cta-button').addEventListener('click', () => {
    document.getElementById('folhas').scrollIntoView({
        behavior: 'smooth'
    });
});

// ==================== FORM SUBMISSION ==================== 
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Validação simples
    if (nome && email && mensagem) {
        alert(`Obrigada ${nome}! Sua mensagem foi recebida com sucesso! 💚\n\nEntraremos em contato em breve através do email: ${email}`);
        
        // Limpar formulário
        document.querySelector('.contact-form').reset();
    }
});

// ==================== ANIMAÇÃO AO SCROLL ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todos os cards
document.querySelectorAll('.folha-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// ==================== NAVBAR ATIVA ==================== 
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== EFEITO PARALLAX ==================== 
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.pageYOffset;
    
    if (scrollPosition < hero.offsetHeight) {
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ==================== CARD HOVER EFFECT ==================== 
document.querySelectorAll('.folha-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== BOTÃO "SAIBA MAIS" ==================== 
document.querySelectorAll('.card-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const card = link.closest('.folha-card');
        const title = card.querySelector('h3').textContent;
        const description = card.querySelector('p').textContent;
        
        alert(`📖 ${title}\n\n${description}\n\nEsta é uma folha especial cheia de imaginação! 🍃`);
    });
});

// ==================== EFEITO DE DIGITAÇÃO NO TÍTULO ==================== 
function typeWriter() {
    const title = document.querySelector('.title');
    const text = title.textContent;
    const originalText = text;
    
    // Efeito apenas na primeira visita
    if (!sessionStorage.getItem('titleTyped')) {
        title.textContent = '';
        let index = 0;
        
        const type = () => {
            if (index < text.length) {
                title.textContent += text[index];
                index++;
                setTimeout(type, 50);
            } else {
                sessionStorage.setItem('titleTyped', 'true');
            }
        };
        
        type();
    }
}

// Executar ao carregar a página
document.addEventListener('DOMContentLoaded', typeWriter);

// ==================== CONSOLE EASTER EGG ==================== 
console.log('%c🍃 Bem-vindo a Folhas de Imaginação! 🍃', 'color: #2d5016; font-size: 20px; font-weight: bold;');
console.log('%cCada folha tem sua essência...', 'color: #558b2f; font-size: 14px; font-style: italic;');
console.log('%cCodificado com ❤️ para leitores que amam imaginar', 'color: #9ccc65; font-size: 12px;');