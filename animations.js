// animations.js - Sistema de Animações CORRIGIDO

class Animations {
    constructor() {
        this.init();
    }
    
    init() {
        this.initCustomCursor();
        this.initScrollAnimations();
        this.initBackToTop();
        this.animateTitle();
        this.initSkillsAnimation();
        this.initStats();
        this.initHoverEffects();
        this.observeElements();
        this.initPhotoAdjustment();
    }
    
    initCustomCursor() {
        if ('ontouchstart' in window) return;
        
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        
        if (!cursor || !follower) return;
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 100);
        });
        
        const interactiveElements = document.querySelectorAll('a, button, .skill-tag, .btn-social, .certificate-card');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursor.style.borderColor = '#ff6b9d';
                follower.style.transform = 'scale(1.2)';
                follower.style.borderColor = '#64ffda';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = '#64ffda';
                follower.style.transform = 'scale(1)';
                follower.style.borderColor = 'rgba(100, 255, 218, 0.3)';
            });
        });
    }
    
    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const delay = element.dataset.delay || 0;
                    
                    setTimeout(() => {
                        element.classList.add('animated');
                        
                        // Animações específicas
                        const animationType = element.dataset.animate;
                        if (animationType === 'bounce') {
                            element.style.animation = 'bounce 0.5s ease';
                        }
                    }, delay);
                    
                    observer.unobserve(element);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        document.querySelectorAll('[data-animate], .animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }
    
    initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    animateTitle() {
        const title = document.getElementById('main-title');
        const subtitle = document.getElementById('animated-subtitle');
        
        if (title) {
            setTimeout(() => {
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 500);
        }
        
        if (subtitle) {
            this.typeWriter(subtitle);
        }
    }
    
    typeWriter(element) {
        const text = element.textContent;
        element.textContent = '';
        
        let i = 0;
        const speed = 40;
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        setTimeout(type, 1000);
    }
    
    initSkillsAnimation() {
        const skills = document.querySelectorAll('.skill-tag');
        
        skills.forEach(skill => {
            skill.addEventListener('mouseenter', () => {
                skill.style.transform = 'translateY(-8px) scale(1.05)';
                skill.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.4)';
                
                // Efeito de brilho temporário
                const glow = document.createElement('div');
                glow.style.position = 'absolute';
                glow.style.top = '0';
                glow.style.left = '0';
                glow.style.width = '100%';
                glow.style.height = '100%';
                glow.style.background = 'radial-gradient(circle at center, rgba(100, 255, 218, 0.3), transparent 70%)';
                glow.style.borderRadius = '25px';
                glow.style.zIndex = '-1';
                skill.appendChild(glow);
                
                setTimeout(() => {
                    if (glow.parentNode === skill) {
                        skill.removeChild(glow);
                    }
                }, 600);
            });
            
            skill.addEventListener('mouseleave', () => {
                skill.style.transform = '';
                skill.style.boxShadow = '';
            });
        });
    }
    
    initStats() {
        // Contador de visitas
        let visitCount = localStorage.getItem('visitCount') || 0;
        visitCount = parseInt(visitCount) + 1;
        localStorage.setItem('visitCount', visitCount);
        
        const visitElement = document.getElementById('visit-count');
        if (visitElement) {
            let count = 0;
            const target = visitCount;
            const increment = target / 30;
            
            const timer = setInterval(() => {
                count += increment;
                if (count >= target) {
                    count = target;
                    clearInterval(timer);
                }
                visitElement.textContent = `Visitante #${Math.floor(count)}`;
            }, 50);
        }
        
        // Timer
        const timeElement = document.getElementById('page-time');
        if (timeElement) {
            let seconds = 0;
            
            setInterval(() => {
                seconds++;
                const minutes = Math.floor(seconds / 60);
                const remainingSeconds = seconds % 60;
                timeElement.textContent = `Tempo: ${minutes}m ${remainingSeconds}s`;
            }, 1000);
        }
    }
    
    initHoverEffects() {
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            section.addEventListener('mouseenter', () => {
                section.style.transform = 'translateY(-5px)';
            });
            
            section.addEventListener('mouseleave', () => {
                section.style.transform = '';
            });
        });
    }
    
    observeElements() {
        const profileImg = document.getElementById('profile-img');
        if (profileImg) {
            profileImg.addEventListener('mouseenter', () => {
                profileImg.style.transform = 'scale(1.08)';
            });
            
            profileImg.addEventListener('mouseleave', () => {
                profileImg.style.transform = '';
            });
        }
    }
    
    initPhotoAdjustment() {
        // Teclas para ajustar o enquadramento da foto
        const photo = document.getElementById('profile-img');
        if (!photo) return;
        
        console.log('Ajuste a foto com teclas:');
        console.log('1-5: Ajustar posição vertical (20%-40%)');
        console.log('R: Resetar');
        
        document.addEventListener('keydown', (e) => {
            if (e.key >= '1' && e.key <= '5') {
                const position = (parseInt(e.key) + 1) * 10; // 20, 30, 40, 50, 60
                photo.style.objectPosition = `center ${position}%`;
                photo.classList.add('photo-adjusted');
                console.log(`Posição ajustada para: center ${position}%`);
                
                // Feedback visual
                photo.style.boxShadow = '0 0 30px #ff6b9d';
                setTimeout(() => {
                    photo.style.boxShadow = '';
                }, 500);
            }
            
            if (e.key === 'r' || e.key === 'R') {
                photo.style.objectPosition = 'center 25%';
                photo.classList.remove('photo-adjusted');
                console.log('Posição resetada para: center 25%');
            }
        });
    }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    new Animations();
});