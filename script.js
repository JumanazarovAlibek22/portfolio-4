    // Silliq navigatsiya
    document.querySelectorAll('.nav-links a, .btn-primary, .btn-outline').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const hash = this.getAttribute('href');
            if(hash && hash.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(hash);
                if(target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });

    // Ko'nikmalar ma'lumotlari
    const skillsData = {
        frontend: [
            { name: "React.js", icon: "fab fa-react", level: 92, description: "Hooks, Context API, Redux, Next.js bilan tajriba" },
            { name: "Vue.js", icon: "fab fa-vuejs", level: 85, description: "Vuex, Vue Router, Composition API" },
            { name: "TypeScript", icon: "fab fa-js", level: 88, description: "Type xavfsizlik, interfeyslar va generics" },
            { name: "Tailwind CSS", icon: "fab fa-css3-alt", level: 95, description: "Responsive va custom dizaynlar" },
            { name: "Figma", icon: "fab fa-figma", level: 87, description: "UI/UX dizayn, prototiplash" }
        ],
        backend: [
            { name: "Node.js", icon: "fab fa-node-js", level: 89, description: "Express, REST API, JWT" },
            { name: "Python", icon: "fab fa-python", level: 86, description: "Django, FastAPI, data analysis" },
            { name: "MongoDB", icon: "fas fa-database", level: 90, description: "Aggregation, indexing, mongoose" },
            { name: "PostgreSQL", icon: "fas fa-database", level: 82, description: "JOIN, CTE, optimizatsiya" }
        ],
        tools: [
            { name: "Git & GitHub", icon: "fab fa-git-alt", level: 94, description: "Branch strategiyasi, CI/CD asoslari" },
            { name: "Docker", icon: "fab fa-docker", level: 78, description: "Konteynerizatsiya, docker-compose" },
            { name: "VS Code", icon: "fas fa-code", level: 96, description: "Custom snippet va ekstansiyalar" },
            { name: "Figma", icon: "fab fa-figma", level: 85, description: "Dizayn system va componentlar" }
        ]
    };

    // Skill kartasini yaratish funksiyasi
    function createSkillCard(skill) {
        const card = document.createElement('div');
        card.className = 'skill-card';
        
        // Ikonka uchun rangni aniqlash (har bir skill uchun individual)
        const iconColors = {
            'fab fa-react': '#61dafb',
            'fab fa-vuejs': '#42b883',
            'fab fa-js': '#f7df1e',
            'fab fa-css3-alt': '#2965f1',
            'fab fa-figma': '#f24e1e',
            'fab fa-node-js': '#68a063',
            'fab fa-python': '#3776ab',
            'fas fa-database': '#4ea94b',
            'fab fa-git-alt': '#f05032',
            'fab fa-docker': '#2496ed',
            'fas fa-code': '#007acc'
        };
        
        const iconClass = skill.icon;
        const iconColor = iconColors[iconClass] || '#ffb347';
        
        card.innerHTML = `
            <div class="skill-icon" style="color: ${iconColor};">
                <i class="${iconClass}"></i>
            </div>
            <div class="skill-name">${skill.name}</div>
            <div class="skill-level">
                <div class="level-bar">
                    <div class="level-fill" data-level="${skill.level}"></div>
                </div>
                <div class="level-text">${skill.level}%</div>
            </div>
            <div class="skill-description">
                <i class="fas fa-star-of-life" style="font-size: 8px; color: #ff5e7e; margin-right: 6px;"></i>
                ${skill.description}
            </div>
        `;
        
        return card;
    }

    // Barcha skilllarni yuklash
    function loadSkills() {
        const frontendContainer = document.getElementById('frontendSkills');
        const backendContainer = document.getElementById('backendSkills');
        const toolsContainer = document.getElementById('toolsSkills');
        
        skillsData.frontend.forEach(skill => {
            frontendContainer.appendChild(createSkillCard(skill));
        });
        
        skillsData.backend.forEach(skill => {
            backendContainer.appendChild(createSkillCard(skill));
        });
        
        skillsData.tools.forEach(skill => {
            toolsContainer.appendChild(createSkillCard(skill));
        });
        
        // Scroll bilan level barlarni animatsiya qilish
        animateSkillBars();
    }
    
    // Level barlarni animatsiya qilish (Intersection Observer)
    function animateSkillBars() {
        const skillCards = document.querySelectorAll('.skill-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fillBar = entry.target.querySelector('.level-fill');
                    if (fillBar && !fillBar.style.width) {
                        const level = fillBar.getAttribute('data-level');
                        fillBar.style.width = level + '%';
                    }
                    // Bir marta ko‘rsatilgandan keyin kuzatuvni to‘xtatish
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        skillCards.forEach(card => {
            observer.observe(card);
        });
    }
    
    // Forma ishlovchisi
    const form = document.getElementById('uniqueContactForm');
    const feedback = document.getElementById('formFeedback');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if(!name || !email || !message) {
            feedback.innerHTML = "❌ Iltimos, barcha maydonlarni to‘ldiring.";
            feedback.style.color = "#ff8c6b";
            return;
        }
        if(!email.includes('@')) {
            feedback.innerHTML = "❌ Email manzil to‘g‘ri emas.";
            feedback.style.color = "#ff8c6b";
            return;
        }
        
        console.log({ name, email, message });
        feedback.innerHTML = "✅ Xabaringiz jo‘natildi! Tez orada javob yozaman ✨";
        feedback.style.color = "#ffb347";
        form.reset();
        
        setTimeout(() => {
            feedback.innerHTML = "";
        }, 4500);
    });
    
    // Sahifa yuklanganda skilllarni yuklash
    document.addEventListener('DOMContentLoaded', () => {
        loadSkills();
    });