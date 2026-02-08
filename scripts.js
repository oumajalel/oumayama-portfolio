// Navigation et interactions magiques pour le portfolio
document.addEventListener('DOMContentLoaded', function() {
    // Éléments de navigation
    const magicBtns = document.querySelectorAll('.magic-btn');
    const sections = document.querySelectorAll('.content-section');
    const mapLinks = document.querySelectorAll('.map-link');
    
    // Fonction pour changer de section avec animation
    function switchSection(sectionId) {
        // Masquer toutes les sections avec animation de sortie
        sections.forEach(section => {
            if (section.classList.contains('active')) {
                section.style.animation = 'fadeOutDown 0.3s ease';
                setTimeout(() => {
                    section.classList.remove('active');
                    section.style.animation = '';
                }, 300);
            }
        });
        
        // Afficher la section cible avec animation d'entrée
        setTimeout(() => {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.classList.add('active');
                targetSection.style.animation = 'fadeInUp 0.6s ease';
            }
        }, 350);
        
        // Mettre à jour la navigation active
        magicBtns.forEach(btn => {
            btn.classList.remove('active');
            const href = btn.getAttribute('href');
            if (href === `#${sectionId}`) {
                btn.classList.add('active');
            }
        });
        
        // Mettre à jour les liens de la carte
        mapLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${sectionId}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Gestion des clics sur les boutons de navigation magique
    magicBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const targetId = href.substring(1);
            switchSection(targetId);
            
            // Effet sonore magique (simulation visuelle)
            createMagicalEffect(this);
        });
    });
    
    // Gestion des clics sur les liens de la carte
    mapLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const targetId = href.substring(1);
            switchSection(targetId);
            
            // Effet de téléportation
            createTeleportEffect(this);
        });
    });
    
    // Créer un effet magique au clic
    function createMagicalEffect(element) {
        const effect = document.createElement('div');
        effect.className = 'magical-effect';
        effect.style.cssText = `
            position: absolute;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, #d4af37, transparent);
            border-radius: 50%;
            pointer-events: none;
            animation: magicalPulse 0.6s ease-out;
            z-index: 1000;
        `;
        
        const rect = element.getBoundingClientRect();
        effect.style.left = rect.left + rect.width / 2 - 10 + 'px';
        effect.style.top = rect.top + rect.height / 2 - 10 + 'px';
        
        document.body.appendChild(effect);
        
        setTimeout(() => {
            effect.remove();
        }, 600);
    }
    
    // Effet de téléportation pour la carte
    function createTeleportEffect(element) {
        const effect = document.createElement('div');
        effect.className = 'teleport-effect';
        effect.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle, rgba(212, 175, 55, 0.3), transparent);
            transform: translate(-50%, -50%);
            pointer-events: none;
            animation: teleportPulse 0.8s ease-out;
            z-index: 999;
        `;
        
        document.body.appendChild(effect);
        
        setTimeout(() => {
            effect.remove();
        }, 800);
    }
    
    // Animation des barres de progression des langues
    function animateLanguageBars() {
        const langFills = document.querySelectorAll('.lang-fill');
        langFills.forEach((fill, index) => {
            const width = fill.style.width;
            fill.style.width = '0%';
            
            setTimeout(() => {
                fill.style.width = width;
            }, 500 + index * 200);
        });
    }
    
    // Animation des cartes de compétences au scroll
    function animateSkillCards() {
        const skillCards = document.querySelectorAll('.skill-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.animation = 'slideInUp 0.6s ease forwards';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });
        
        skillCards.forEach(card => {
            card.style.opacity = '0';
            observer.observe(card);
        });
    }
    
    // Animation des cartes d'expérience
    function animateExperienceItems() {
        const experienceItems = document.querySelectorAll('.experience-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.animation = 'slideInLeft 0.6s ease forwards';
                    }, index * 200);
                }
            });
        }, { threshold: 0.1 });
        
        experienceItems.forEach(item => {
            item.style.opacity = '0';
            observer.observe(item);
        });
    }
    
    // Effet de particules magiques flottantes
    function createMagicalParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'magical-particles';
        particlesContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #d4af37;
                border-radius: 50%;
                opacity: 0.6;
                animation: float ${5 + Math.random() * 10}s linear infinite;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
        
        document.body.appendChild(particlesContainer);
    }
    
    // Gestion du scroll pour effets parallax
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const delta = scrollY - lastScrollY;
        
        // Effet de parallax sur le header
        const header = document.querySelector('.magical-header');
        if (header) {
            header.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
        
        lastScrollY = scrollY;
    });
    
    // Initialisation des animations
    function initializeAnimations() {
        // Ajouter les animations CSS manquantes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOutDown {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(20px); }
            }
            
            @keyframes magicalPulse {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(3); opacity: 0.5; }
                100% { transform: scale(5); opacity: 0; }
            }
            
            @keyframes teleportPulse {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                50% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
                100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
            }
            
            @keyframes slideInUp {
                from { opacity: 0; transform: translateY(30px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            @keyframes slideInLeft {
                from { opacity: 0; transform: translateX(-30px); }
                to { opacity: 1; transform: translateX(0); }
            }
            
            @keyframes float {
                0% { transform: translateY(0px) rotate(0deg); }
                33% { transform: translateY(-20px) rotate(120deg); }
                66% { transform: translateY(20px) rotate(240deg); }
                100% { transform: translateY(0px) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
        
        // Lancer les animations
        animateLanguageBars();
        animateSkillCards();
        animateExperienceItems();
        createMagicalParticles();
    }
    
    // Activer la première section par défaut
    if (magicBtns.length > 0) {
        const firstBtn = magicBtns[0];
        const firstSectionId = firstBtn.getAttribute('href').substring(1);
        switchSection(firstSectionId);
    }
    
    // Initialiser toutes les animations
    initializeAnimations();
    
    // Gestion des raccourcis clavier
    document.addEventListener('keydown', function(e) {
        // Numéros 1-5 pour naviguer entre les sections
        if (e.key >= '1' && e.key <= '5') {
            const sectionIndex = parseInt(e.key) - 1;
            if (magicBtns[sectionIndex]) {
                const targetId = magicBtns[sectionIndex].getAttribute('href').substring(1);
                switchSection(targetId);
            }
        }
        
        // Flèches gauche/droite pour navigation
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const activeBtn = document.querySelector('.magic-btn.active');
            const btns = Array.from(magicBtns);
            const currentIndex = btns.indexOf(activeBtn);
            
            let nextIndex;
            if (e.key === 'ArrowLeft') {
                nextIndex = currentIndex > 0 ? currentIndex - 1 : btns.length - 1;
            } else {
                nextIndex = currentIndex < btns.length - 1 ? currentIndex + 1 : 0;
            }
            
            if (btns[nextIndex]) {
                const targetId = btns[nextIndex].getAttribute('href').substring(1);
                switchSection(targetId);
            }
        }
    });
    
    // Effet de chargement initial
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
});