// background.js - Sistema de Fundo Estrelado CORRIGIDO

class Starfield {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.shootingStars = [];
        this.planets = [];
        
        this.init();
    }
    
    init() {
        // Configurar canvas
        this.canvas.id = 'starfield-canvas';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.zIndex = '-3';
        this.canvas.style.pointerEvents = 'none';
        document.getElementById('starfield').appendChild(this.canvas);
        
        this.resize();
        this.createStars();
        this.createPlanets();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        
        // Criar estrelas cadentes
        setInterval(() => this.createShootingStar(), 4000);
    }
    
    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }
    
    createStars() {
        const starCount = Math.min(400, Math.floor((this.width * this.height) / 4000));
        
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2 + 0.5,
                brightness: Math.random() * 0.7 + 0.3,
                speed: Math.random() * 0.2 + 0.1,
                twinkleSpeed: Math.random() * 0.02 + 0.01,
                twinkleOffset: Math.random() * Math.PI * 2
            });
        }
    }
    
    createPlanets() {
        // Criar planetas flutuantes
        const planetColors = ['#64ffda', '#ff6b9d', '#ffd166', '#06d6a0', '#118ab2'];
        
        // Número de planetas baseado no tamanho da tela
        const planetCount = Math.min(5, Math.floor(this.width / 400));
        
        for (let i = 0; i < planetCount; i++) {
            this.planets.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                radius: Math.random() * 30 + 15,
                color: planetColors[Math.floor(Math.random() * planetColors.length)],
                speed: Math.random() * 0.3 + 0.1,
                angle: Math.random() * Math.PI * 2,
                orbitRadius: Math.random() * 80 + 40,
                orbitSpeed: Math.random() * 0.001 + 0.0005,
                rotation: 0,
                rotationSpeed: Math.random() * 0.008 + 0.004
            });
        }
    }
    
    createShootingStar() {
        if (this.shootingStars.length < 2) {
            const startSide = Math.floor(Math.random() * 2);
            let x, y, vx, vy;
            
            if (startSide === 0) {
                // Começa no topo
                x = Math.random() * this.width;
                y = -20;
                vx = (Math.random() - 0.5) * 6;
                vy = Math.random() * 3 + 4;
            } else {
                // Começa no lado direito
                x = this.width + 20;
                y = Math.random() * this.height;
                vx = -(Math.random() * 3 + 4);
                vy = (Math.random() - 0.5) * 6;
            }
            
            this.shootingStars.push({
                x, y,
                vx, vy,
                size: Math.random() * 1.5 + 1,
                trail: [],
                maxTrail: 12,
                life: 80,
                decay: 1.5
            });
        }
    }
    
    drawStars() {
        const time = Date.now() * 0.001;
        
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        
        this.stars.forEach(star => {
            const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5;
            const brightness = star.brightness * twinkle;
            
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
            this.ctx.fill();
            
            // Movimento suave
            star.y += star.speed;
            if (star.y > this.height) {
                star.y = 0;
                star.x = Math.random() * this.width;
            }
        });
    }
    
    drawShootingStars() {
        this.shootingStars.forEach((star, index) => {
            star.x += star.vx;
            star.y += star.vy;
            star.life -= star.decay;
            
            // Adicionar ponto à trilha
            star.trail.push({ x: star.x, y: star.y });
            if (star.trail.length > star.maxTrail) {
                star.trail.shift();
            }
            
            // Desenhar trilha (mais suave)
            star.trail.forEach((point, i) => {
                const alpha = (i / star.trail.length) * (star.life / 100) * 0.8;
                const size = star.size * (i / star.trail.length);
                
                this.ctx.beginPath();
                this.ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(100, 255, 218, ${alpha})`;
                this.ctx.fill();
            });
            
            // Cabeça da estrela cadente
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.life / 100})`;
            this.ctx.fill();
            
            // Remover se estiver morta ou fora da tela
            if (star.life <= 0 || 
                star.x < -100 || star.x > this.width + 100 || 
                star.y < -100 || star.y > this.height + 100) {
                this.shootingStars.splice(index, 1);
            }
        });
    }
    
    drawPlanets() {
        const time = Date.now() * 0.001;
        
        this.planets.forEach(planet => {
            planet.angle += planet.orbitSpeed;
            planet.rotation += planet.rotationSpeed;
            
            const orbitX = Math.cos(planet.angle) * planet.orbitRadius;
            const orbitY = Math.sin(planet.angle) * planet.orbitRadius * 0.5;
            
            const x = planet.x + orbitX;
            const y = planet.y + orbitY;
            
            // Desenhar planeta
            this.ctx.save();
            this.ctx.translate(x, y);
            this.ctx.rotate(planet.rotation);
            
            // Gradiente
            const gradient = this.ctx.createRadialGradient(0, 0, 0, 0, 0, planet.radius);
            gradient.addColorStop(0, planet.color);
            gradient.addColorStop(0.7, planet.color);
            gradient.addColorStop(1, 'transparent');
            
            this.ctx.beginPath();
            this.ctx.arc(0, 0, planet.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
            
            // Anel sutil
            this.ctx.beginPath();
            this.ctx.ellipse(0, 0, planet.radius * 1.4, planet.radius * 0.25, planet.rotation, 0, Math.PI * 2);
            this.ctx.strokeStyle = `rgba(255, 255, 255, 0.2)`;
            this.ctx.lineWidth = 1.5;
            this.ctx.stroke();
            
            this.ctx.restore();
        });
    }
    
    animate() {
        // Fundo gradiente
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#020c1b');
        gradient.addColorStop(0.4, '#0a192f');
        gradient.addColorStop(0.8, '#112240');
        gradient.addColorStop(1, '#0a192f');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.drawStars();
        this.drawPlanets();
        this.drawShootingStars();
        
        requestAnimationFrame(() => this.animate());
    }
}

// Inicializar
if (document.getElementById('starfield')) {
    new Starfield();
}