// main.js - Script Principal CORRIGIDO

class MainApp {
    constructor() {
        this.init();
    }
    
    init() {
        this.initDate();
        this.initLoadingScreen();
        this.initThemeToggle();
        this.initPhotoCheck();
        this.initScrollEffects();
    }
    
    initDate() {
        const yearElement = document.getElementById('current-year');
        const dateElement = document.getElementById('current-date');
        
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
        
        if (dateElement) {
            const now = new Date();
            const options = { 
                day: 'numeric', 
                month: 'long', 
                year: 'numeric' 
            };
            dateElement.textContent = now.toLocaleDateString('pt-BR', options);
        }
    }
    
    initLoadingScreen() {
        // Remover loading após carregamento
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
    
    initThemeToggle() {
        // Criar botão de tema (opcional)
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '<i class="fas fa-palette"></i>';
        themeToggle.className = 'theme-toggle';
        themeToggle.title = 'Alterar tema';
        
        Object.assign(themeToggle.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '1000',
            background: 'rgba(10, 25, 47, 0.8)',
            color: '#64ffda',
            border: '1px solid rgba(100, 255, 218, 0.3)',
            borderRadius: '50%',
            width: '45px',
            height: '45px',
            cursor: 'pointer',
            fontSize: '1.1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(5px)',
            transition: 'all 0.3s ease'
        });
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            themeToggle.style.transform = 'rotate(180deg)';
            
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 300);
        });
        
        themeToggle.addEventListener('mouseenter', () => {
            themeToggle.style.transform = 'scale(1.1)';
            themeToggle.style.boxShadow = '0 0 20px rgba(100, 255, 218, 0.5)';
        });
        
        themeToggle.addEventListener('mouseleave', () => {
            if (!document.body.classList.contains('light-mode')) {
                themeToggle.style.transform = '';
                themeToggle.style.boxShadow = '';
            }
        });
        
        document.body.appendChild(themeToggle);
        
        // Adicionar CSS para light mode
        const lightModeCSS = `
            .light-mode {
                --primary-color: #f0f4f8;
                --secondary-color: #3498db;
                --accent-color: #e74c3c;
                --light-color: #2c3e50;
                --dark-color: #ecf0f1;
                --text-color: #34495e;
                --text-light: #7f8c8d;
                background: linear-gradient(to bottom, #ecf0f1, #f0f4f8, #d6dbdf);
            }
            
            .light-mode header {
                background: rgba(240, 244, 248, 0.9);
                color: #2c3e50;
                border: 1px solid rgba(52, 152, 219, 0.2);
            }
            
            .light-mode .section {
                background: rgba(255, 255, 255, 0.85);
                color: #2c3e50;
                border: 1px solid rgba(52, 152, 219, 0.15);
            }
            
            .light-mode .profile-image {
                border-color: #3498db;
                box-shadow: 0 0 20px rgba(52, 152, 219, 0.3);
            }
            
            .light-mode .theme-toggle {
                background: rgba(255, 255, 255, 0.9);
                color: #3498db;
                border-color: rgba(52, 152, 219, 0.3);
            }
        `;
        
        const style = document.createElement('style');
        style.textContent = lightModeCSS;
        document.head.appendChild(style);
    }
    
    initPhotoCheck() {
        // Verificar se a foto carregou
        const photo = document.getElementById('profile-img');
        if (photo) {
            photo.onerror = () => {
                console.warn('Foto não encontrada. Usando placeholder.');
                photo.src = 'https://via.placeholder.com/140/64ffda/0a192f?text=CF';
            };
            
            // Log para debugging
            photo.onload = () => {
                console.log('✅ Foto carregada com sucesso:', photo.src);
                console.log('📏 Dimensões:', photo.naturalWidth, 'x', photo.naturalHeight);
                console.log('🎯 Posição atual:', photo.style.objectPosition || 'center 25%');
            };
        }
    }
    
    initScrollEffects() {
        // Efeito de parallax suave
        let lastScroll = 0;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const speed = 0.5;
            
            // Parallax no header
            const header = document.querySelector('header');
            if (header) {
                header.style.transform = `translateY(${currentScroll * 0.1}px)`;
            }
            
            // Parallax nas seções
            document.querySelectorAll('.section').forEach((section, index) => {
                const sectionTop = section.offsetTop;
                const distance = currentScroll - sectionTop;
                
                if (distance > -300 && distance < 300) {
                    section.style.transform = `translateY(${distance * 0.05}px)`;
                }
            });
            
            lastScroll = currentScroll;
        });
    }
}

// Inicializar aplicação
document.addEventListener('DOMContentLoaded', () => {
    new MainApp();
    
    // Efeito de entrada suave
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 200);
});