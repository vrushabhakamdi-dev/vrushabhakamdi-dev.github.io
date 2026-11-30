document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Interactive Flying Particles Background Engine
    const canvas = document.createElement('canvas');
    canvas.id = 'particles-canvas';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles = [];
    const particleCount = Math.floor(width < 768 ? 40 : 80);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.speedY = (Math.random() - 0.5) * 0.6;
            this.alpha = Math.random() * 0.6 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
                this.reset();
            }
        }

        draw() {
            ctx.fillStyle = `rgba(52, 211, 153, ${this.alpha})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Connect nearby particles with subtle emerald lines
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 110) {
                    ctx.strokeStyle = `rgba(16, 185, 129, ${0.15 * (1 - distance / 110)})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
    });

    initParticles();
    animateParticles();

    // 2. Hero Typewriter Effect
    const textArray = [
        "Full-Stack Web Developer",
        "Next.js & Node.js Developer",
        "Arduino & IoT Developer",
        "C / C++ Programmer",
        "Python Automation Engineer"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterEl = document.getElementById('typewriter');

    function type() {
        if (!typewriterEl) return;
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typewriterEl.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();

    // 3. Interactive Skills Explorer (All Skill Cards)
    const skillDetailsData = {
        web: {
            badge: "Frontend & Web Fundamentals",
            title: "Web Development",
            summary: "Responsive UI design, dynamic DOM manipulation, HTML5, CSS3, JavaScript, and interactive web application interfaces.",
            tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "DOM Manipulation", "Interactive Web Interfaces"],
            subskills: [
                { name: "HTML5", desc: "Semantic structure, clean markup, and accessible web document foundations." },
                { name: "CSS3", desc: "Modern layouts, glassmorphism, transitions, and adaptive styling rules." },
                { name: "JavaScript", desc: "Client-side logic, event handling, API requests, and dynamic behavior." },
                { name: "Responsive UI", desc: "Layouts tailored to adapt smoothly across desktop, tablet, and mobile screens." },
                { name: "DOM Manipulation", desc: "Real-time element updates, interactive states, and dynamic UI rendering." },
                { name: "Interactive Web Interfaces", desc: "Engaging controls, visual feedback, and browser-based utility tools." }
            ]
        },
        nextjs: {
            badge: "Modern Frontend Architecture",
            title: "Next.js & React",
            summary: "Server-side rendering, static site generation, component-based frontend architecture, routing, and modern UI engineering.",
            tech: ["React Components", "Next.js", "Routing", "Static Site Generation", "Server-Side Rendering", "Component-Based Architecture"],
            subskills: [
                { name: "React Components", desc: "Modular, reusable UI building blocks with predictable state and props." },
                { name: "Next.js", desc: "Full-featured React framework workflows for modern web applications." },
                { name: "Routing", desc: "Structured page and view navigation across application views." },
                { name: "Static Site Generation", desc: "Pre-rendered pages for fast delivery and predictable load performance." },
                { name: "Server-Side Rendering", desc: "Server-rendered views supporting dynamic content and strong SEO readiness." },
                { name: "Component-Based Architecture", desc: "Scalable UI organization that keeps code maintainable as features grow." }
            ]
        },
        nodejs: {
            badge: "Server & API Engineering",
            title: "Node.js & Backend",
            summary: "Server-side runtime logic, RESTful API design, asynchronous execution, database integration, and microservices.",
            tech: ["Node.js", "REST APIs", "Backend Logic", "Asynchronous Programming", "Database Integration", "Server Architecture"],
            subskills: [
                { name: "Node.js", desc: "JavaScript server runtime for building fast, event-driven backend services." },
                { name: "REST APIs", desc: "Structured HTTP endpoints for data exchange and client-server communication." },
                { name: "Backend Logic", desc: "Business rules, request handling, validation, and application workflows." },
                { name: "Asynchronous Programming", desc: "Non-blocking I/O operations and concurrent task orchestration." },
                { name: "Database Integration", desc: "Connecting backend services with persistent data stores and queries." },
                { name: "Server Architecture", desc: "Organized service boundaries and modular backend application structure." }
            ]
        },
        arduino: {
            badge: "Embedded Hardware & IoT",
            title: "Arduino & Microcontrollers",
            summary: "Embedded systems programming, sensor interfacing, circuit engineering, C++ microcontroller firmware, and hardware prototyping.",
            tech: ["Arduino", "Embedded Programming", "Sensor Integration", "Motor Control", "Microcontroller Firmware", "Hardware Prototyping"],
            subskills: [
                { name: "Arduino", desc: "Rapid hardware prototyping and microcontroller development across 100 beginner lab projects." },
                { name: "Embedded Programming", desc: "Resource-aware code written directly for constrained hardware targets." },
                { name: "Sensor Integration", desc: "Reading environmental and input signals through analog and digital pins." },
                { name: "Motor Control", desc: "Driving actuators and motion components with controlled output signals." },
                { name: "Microcontroller Firmware", desc: "Structured setup and loop routines managing hardware states reliably." },
                { name: "Hardware Prototyping", desc: "Wiring circuits, testing schematics, and iterating physical builds." }
            ]
        },
        cpp: {
            badge: "Systems & Algorithmic Foundations",
            title: "C & C++ Programming",
            summary: "Low-level system logic, data structures, algorithms, memory management, and efficient computational programming.",
            tech: ["C", "C++", "Data Structures", "Algorithms", "Low-Level Programming", "Memory Management"],
            subskills: [
                { name: "C", desc: "Procedural systems programming close to hardware and operating interfaces." },
                { name: "C++", desc: "Structured and object-oriented programming for performance-focused software." },
                { name: "Data Structures", desc: "Organizing data efficiently for fast access, traversal, and manipulation." },
                { name: "Algorithms", desc: "Step-by-step problem solving, search/lookup logic, and computational efficiency." },
                { name: "Low-Level Programming", desc: "Direct control over execution flow, bitwise operations, and system behavior." },
                { name: "Memory Management", desc: "Careful allocation, pointers, and resource lifecycle discipline." }
            ]
        },
        python: {
            badge: "Scripting, CLI & Security Tooling",
            title: "Python Automation",
            summary: "System utilities, password analysis tools, CLI applications, script automation, and cryptographic security analysis.",
            tech: ["Python", "CLI Tools", "Script Automation", "System Utilities", "Data Processing", "Cryptographic Analysis"],
            subskills: [
                { name: "Python", desc: "Versatile scripting and automation language for rapid tool development." },
                { name: "CLI Tools", desc: "Command-line utilities for focused, repeatable terminal workflows." },
                { name: "Script Automation", desc: "Automating repetitive file, log, and operational tasks cleanly." },
                { name: "System Utilities", desc: "Practical scripts for inspecting local system and network details." },
                { name: "Data Processing", desc: "Parsing, filtering, and transforming structured and unstructured text data." },
                { name: "Cryptographic Analysis", desc: "Evaluating password entropy, strength metrics, and hash resilience." }
            ]
        },
        cybersecurity: {
            badge: "Security Testing & Defense",
            title: "Cybersecurity & Ethical Hacking",
            summary: "Exploring cybersecurity through ethical security testing, vulnerability analysis, defensive security tools, network monitoring and hands-on security labs.",
            tech: ["Ethical Hacking", "Web Security", "Network Security", "Vulnerability Analysis", "Security Monitoring", "Linux Security (Kali Linux / Parrot OS)", "Python Security Automation", "Threat Analysis"],
            subskills: [
                { name: "Ethical Hacking", desc: "Hands-on security testing and lab exercises focused on understanding system weaknesses responsibly." },
                { name: "Web Security", desc: "Inspecting web application behavior, input handling, and common web security risks." },
                { name: "Network Security", desc: "Monitoring network traffic, analyzing connection behavior, and network diagnostics." },
                { name: "Vulnerability Analysis", desc: "Identifying weak configurations, low-entropy credentials, and potential security flaws." },
                { name: "Security Monitoring", desc: "Parsing logs and tracking relevant events to spot anomalies and security issues." },
                { name: "Linux Security (Kali Linux / Parrot OS)", desc: "Working in Kali Linux and Parrot OS environments for command-line security labs." },
                { name: "Python Security Automation", desc: "Building Python scripts for log file analysis, password auditing, and hash checks." },
                { name: "Threat Analysis", desc: "Examining threat vectors, credential weaknesses, and defensive controls to build resilience." }
            ]
        }
    };

    const skillCards = document.querySelectorAll('.skill-card');
    const detailsPanel = document.getElementById('skill-details-panel');
    const detailsBadge = document.getElementById('skill-details-badge');
    const detailsTitle = document.getElementById('skill-details-title');
    const detailsSummary = document.getElementById('skill-details-summary');
    const techTagsContainer = document.getElementById('skill-tech-tags');
    const subskillsGrid = document.getElementById('skill-subskills-grid');
    const closeDetailsBtn = document.getElementById('skill-details-close');

    let activeSkillKey = null;
    let switchTimeoutId = null;
    let collapseTimeoutId = null;

    function clearPendingSkillTimers() {
        if (switchTimeoutId) {
            clearTimeout(switchTimeoutId);
            switchTimeoutId = null;
        }
        if (collapseTimeoutId) {
            clearTimeout(collapseTimeoutId);
            collapseTimeoutId = null;
        }
    }

    function collapseSkillDetails() {
        clearPendingSkillTimers();
        activeSkillKey = null;

        skillCards.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-expanded', 'false');
            btn.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });

        if (!detailsPanel) return;

        detailsPanel.classList.remove('open', 'switching');
        collapseTimeoutId = setTimeout(() => {
            if (activeSkillKey === null && !detailsPanel.classList.contains('open')) {
                detailsPanel.hidden = true;
            }
            collapseTimeoutId = null;
        }, 350);
    }

    function populateSkillContent(skillKey) {
        const data = skillDetailsData[skillKey];
        if (!data || !detailsPanel || !detailsTitle || !detailsSummary || !subskillsGrid) return false;

        if (detailsBadge) {
            detailsBadge.textContent = data.badge;
        }
        detailsTitle.textContent = data.title;
        detailsSummary.textContent = data.summary;

        if (techTagsContainer) {
            techTagsContainer.innerHTML = '';
            data.tech.forEach(tagText => {
                const chip = document.createElement('span');
                chip.className = 'skill-tech-chip';
                chip.textContent = tagText;
                techTagsContainer.appendChild(chip);
            });
        }

        subskillsGrid.innerHTML = '';
        data.subskills.forEach(item => {
            const cardEl = document.createElement('div');
            cardEl.className = 'subskill-item';

            const headingEl = document.createElement('h4');
            headingEl.textContent = item.name;

            const descEl = document.createElement('p');
            descEl.textContent = item.desc;

            cardEl.appendChild(headingEl);
            cardEl.appendChild(descEl);
            subskillsGrid.appendChild(cardEl);
        });

        return true;
    }

    function selectSkill(skillKey, clickedCard) {
        if (!Object.prototype.hasOwnProperty.call(skillDetailsData, skillKey) || !detailsPanel) return;

        const panelCurrentlyVisible = !detailsPanel.hidden && detailsPanel.classList.contains('open');
        clearPendingSkillTimers();
        activeSkillKey = skillKey;

        skillCards.forEach(btn => {
            const isSelected = btn === clickedCard;
            btn.classList.toggle('active', isSelected);
            btn.setAttribute('aria-expanded', String(isSelected));
            if (!isSelected) {
                btn.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            }
        });

        if (panelCurrentlyVisible) {
            detailsPanel.classList.add('switching');
            switchTimeoutId = setTimeout(() => {
                if (activeSkillKey === skillKey) {
                    populateSkillContent(skillKey);
                }
                detailsPanel.classList.remove('switching');
                switchTimeoutId = null;
            }, 140);
        } else {
            detailsPanel.classList.remove('switching');
            detailsPanel.hidden = false;
            populateSkillContent(skillKey);
            requestAnimationFrame(() => {
                if (activeSkillKey === skillKey) {
                    detailsPanel.classList.add('open');
                }
            });
        }
    }

    skillCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            const key = card.dataset.skill || card.getAttribute('data-skill');
            if (!key || !Object.prototype.hasOwnProperty.call(skillDetailsData, key)) return;

            const isPanelOpen = detailsPanel && !detailsPanel.hidden && detailsPanel.classList.contains('open');
            if (activeSkillKey === key && isPanelOpen) {
                collapseSkillDetails();
                return;
            }

            selectSkill(key, card);
        });
    });

    if (closeDetailsBtn) {
        closeDetailsBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            collapseSkillDetails();
        });
    }

    // 4. 3D Card Tilt Engine (Applied across Skill, Project, and Contact Cards)
    const tiltCards = document.querySelectorAll('.card, .project-card, .contact-box');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // 5. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.card, .project-card, .about-card, .contact-box, .section-title');

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Scroll Progress Bar Update
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // 7. Mobile Menu Toggle
    const menuBtn = document.querySelector('#menu-btn');
    const navbar = document.querySelector('.navbar');

    if (menuBtn && navbar) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('fa-times');
            navbar.classList.toggle('active');
        });
    }

    // 8. Active Navigation Link Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        root: null,
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    });

    sections.forEach(section => sectionObserver.observe(section));

    // 9. Close Mobile Menu on Link Click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuBtn && navbar) {
                menuBtn.classList.remove('fa-times');
                navbar.classList.remove('active');
            }
        });
    });
});
