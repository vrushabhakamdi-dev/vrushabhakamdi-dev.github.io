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

    // 3. Scroll Reveal Observer (Registered BEFORE Skills Explorer so skill cards never stay stuck at opacity: 0)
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
        threshold: 0.05
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Safety fallback: ensure skill cards in or above viewport are active immediately
    document.querySelectorAll('.skill-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.15) {
            card.classList.add('active');
        }
    });

    // 4. Interactive Skills Explorer (Immutable Catalog + Single Source of Truth State)
    const SKILLS_CATALOG = Object.freeze({
        web: Object.freeze({
            id: "web",
            badge: "Frontend & Web Fundamentals",
            title: "Web Development",
            summary: "Responsive UI design, dynamic DOM manipulation, HTML5, CSS3, JavaScript, and interactive web application interfaces.",
            tech: Object.freeze(["HTML5", "CSS3", "JavaScript", "Responsive UI", "DOM Manipulation", "Interactive Web Interfaces"]),
            subskills: Object.freeze([
                Object.freeze({ name: "HTML5", desc: "Semantic structure, clean markup, and accessible web document foundations." }),
                Object.freeze({ name: "CSS3", desc: "Modern layouts, glassmorphism, transitions, and adaptive styling rules." }),
                Object.freeze({ name: "JavaScript", desc: "Client-side logic, event handling, API requests, and dynamic behavior." }),
                Object.freeze({ name: "Responsive UI", desc: "Layouts tailored to adapt smoothly across desktop, tablet, and mobile screens." }),
                Object.freeze({ name: "DOM Manipulation", desc: "Real-time element updates, interactive states, and dynamic UI rendering." }),
                Object.freeze({ name: "Interactive Web Interfaces", desc: "Engaging controls, visual feedback, and browser-based utility tools." })
            ])
        }),
        nextjs: Object.freeze({
            id: "nextjs",
            badge: "Modern Frontend Architecture",
            title: "Next.js & React",
            summary: "Server-side rendering, static site generation, component-based frontend architecture, routing, and modern UI engineering.",
            tech: Object.freeze(["React Components", "Next.js", "Routing", "Static Site Generation", "Server-Side Rendering", "Component-Based Architecture"]),
            subskills: Object.freeze([
                Object.freeze({ name: "React Components", desc: "Modular, reusable UI building blocks with predictable state and props." }),
                Object.freeze({ name: "Next.js", desc: "Full-featured React framework workflows for modern web applications." }),
                Object.freeze({ name: "Routing", desc: "Structured page and view navigation across application views." }),
                Object.freeze({ name: "Static Site Generation", desc: "Pre-rendered pages for fast delivery and predictable load performance." }),
                Object.freeze({ name: "Server-Side Rendering", desc: "Server-rendered views supporting dynamic content and strong SEO readiness." }),
                Object.freeze({ name: "Component-Based Architecture", desc: "Scalable UI organization that keeps code maintainable as features grow." })
            ])
        }),
        nodejs: Object.freeze({
            id: "nodejs",
            badge: "Server & API Engineering",
            title: "Node.js & Backend",
            summary: "Server-side runtime logic, RESTful API design, asynchronous execution, database integration, and microservices.",
            tech: Object.freeze(["Node.js", "REST APIs", "Backend Logic", "Asynchronous Programming", "Database Integration", "Server Architecture"]),
            subskills: Object.freeze([
                Object.freeze({ name: "Node.js", desc: "JavaScript server runtime for building fast, event-driven backend services." }),
                Object.freeze({ name: "REST APIs", desc: "Structured HTTP endpoints for data exchange and client-server communication." }),
                Object.freeze({ name: "Backend Logic", desc: "Business rules, request handling, validation, and application workflows." }),
                Object.freeze({ name: "Asynchronous Programming", desc: "Non-blocking I/O operations and concurrent task orchestration." }),
                Object.freeze({ name: "Database Integration", desc: "Connecting backend services with persistent data stores and queries." }),
                Object.freeze({ name: "Server Architecture", desc: "Organized service boundaries and modular backend application structure." })
            ])
        }),
        arduino: Object.freeze({
            id: "arduino",
            badge: "Embedded Hardware & IoT",
            title: "Arduino & Microcontrollers",
            summary: "Embedded systems programming, sensor interfacing, circuit engineering, C++ microcontroller firmware, and hardware prototyping.",
            tech: Object.freeze(["Arduino", "Embedded Programming", "Sensor Integration", "Motor Control", "Microcontroller Firmware", "Hardware Prototyping"]),
            subskills: Object.freeze([
                Object.freeze({ name: "Arduino", desc: "Rapid hardware prototyping and microcontroller development across 100 beginner lab projects." }),
                Object.freeze({ name: "Embedded Programming", desc: "Resource-aware code written directly for constrained hardware targets." }),
                Object.freeze({ name: "Sensor Integration", desc: "Reading environmental and input signals through analog and digital pins." }),
                Object.freeze({ name: "Motor Control", desc: "Driving actuators and motion components with controlled output signals." }),
                Object.freeze({ name: "Microcontroller Firmware", desc: "Structured setup and loop routines managing hardware states reliably." }),
                Object.freeze({ name: "Hardware Prototyping", desc: "Wiring circuits, testing schematics, and iterating physical builds." })
            ])
        }),
        cpp: Object.freeze({
            id: "cpp",
            badge: "Systems & Algorithmic Foundations",
            title: "C & C++ Programming",
            summary: "Low-level system logic, data structures, algorithms, memory management, and efficient computational programming.",
            tech: Object.freeze(["C", "C++", "Data Structures", "Algorithms", "Low-Level Programming", "Memory Management"]),
            subskills: Object.freeze([
                Object.freeze({ name: "C", desc: "Procedural systems programming close to hardware and operating interfaces." }),
                Object.freeze({ name: "C++", desc: "Structured and object-oriented programming for performance-focused software." }),
                Object.freeze({ name: "Data Structures", desc: "Organizing data efficiently for fast access, traversal, and manipulation." }),
                Object.freeze({ name: "Algorithms", desc: "Step-by-step problem solving, search/lookup logic, and computational efficiency." }),
                Object.freeze({ name: "Low-Level Programming", desc: "Direct control over execution flow, bitwise operations, and system behavior." }),
                Object.freeze({ name: "Memory Management", desc: "Careful allocation, pointers, and resource lifecycle discipline." })
            ])
        }),
        python: Object.freeze({
            id: "python",
            badge: "Scripting, CLI & Security Tooling",
            title: "Python Automation",
            summary: "System utilities, password analysis tools, CLI applications, script automation, and cryptographic security analysis.",
            tech: Object.freeze(["Python", "CLI Tools", "Script Automation", "System Utilities", "Data Processing", "Cryptographic Analysis"]),
            subskills: Object.freeze([
                Object.freeze({ name: "Python", desc: "Versatile scripting and automation language for rapid tool development." }),
                Object.freeze({ name: "CLI Tools", desc: "Command-line utilities for focused, repeatable terminal workflows." }),
                Object.freeze({ name: "Script Automation", desc: "Automating repetitive file, log, and operational tasks cleanly." }),
                Object.freeze({ name: "System Utilities", desc: "Practical scripts for inspecting local system and network details." }),
                Object.freeze({ name: "Data Processing", desc: "Parsing, filtering, and transforming structured and unstructured text data." }),
                Object.freeze({ name: "Cryptographic Analysis", desc: "Evaluating password entropy, strength metrics, and hash resilience." })
            ])
        }),
        cybersecurity: Object.freeze({
            id: "cybersecurity",
            badge: "Security Testing & Defense",
            title: "Cybersecurity & Ethical Hacking",
            summary: "Exploring cybersecurity through ethical security testing, vulnerability analysis, defensive security tools, network monitoring and hands-on security labs.",
            tech: Object.freeze(["Ethical Hacking", "Web Security", "Network Security", "Vulnerability Analysis", "Security Monitoring", "Linux Security (Kali Linux / Parrot OS)", "Python Security Automation", "Threat Analysis"]),
            subskills: Object.freeze([
                Object.freeze({ name: "Ethical Hacking", desc: "Hands-on security testing and lab exercises focused on understanding system weaknesses responsibly." }),
                Object.freeze({ name: "Web Security", desc: "Inspecting web application behavior, input handling, and common web security risks." }),
                Object.freeze({ name: "Network Security", desc: "Monitoring network traffic, analyzing connection behavior, and network diagnostics." }),
                Object.freeze({ name: "Vulnerability Analysis", desc: "Identifying weak configurations, low-entropy credentials, and potential security flaws." }),
                Object.freeze({ name: "Security Monitoring", desc: "Parsing logs and tracking relevant events to spot anomalies and security issues." }),
                Object.freeze({ name: "Linux Security (Kali Linux / Parrot OS)", desc: "Working in Kali Linux and Parrot OS environments for command-line security labs." }),
                Object.freeze({ name: "Python Security Automation", desc: "Building Python scripts for log file analysis, password auditing, and hash checks." }),
                Object.freeze({ name: "Threat Analysis", desc: "Examining threat vectors, credential weaknesses, and defensive controls to build resilience." })
            ])
        })
    });

    const skillsGrid = document.getElementById('skills-grid');
    const skillCards = Array.from(document.querySelectorAll('.skill-card'));
    const detailsPanel = document.getElementById('skill-details-panel');
    const detailsBadge = document.getElementById('skill-details-badge');
    const detailsTitle = document.getElementById('skill-details-title');
    const detailsSummary = document.getElementById('skill-details-summary');
    const techTagsContainer = document.getElementById('skill-tech-tags');
    const subskillsGrid = document.getElementById('skill-subskills-grid');
    const closeDetailsBtn = document.getElementById('skill-details-close');

    const explorerState = {
        selectedSkillId: null,
        isOpen: false,
        transitionTimer: null
    };

    function clearExplorerTimer() {
        if (explorerState.transitionTimer !== null) {
            clearTimeout(explorerState.transitionTimer);
            explorerState.transitionTimer = null;
        }
    }

    function syncCardSelectionUI(selectedId) {
        skillCards.forEach(card => {
            const cardSkillId = card.dataset.skill;
            const isSelected = Boolean(selectedId && cardSkillId === selectedId);
            card.classList.toggle('active', isSelected);
            card.setAttribute('aria-expanded', String(isSelected));
            if (!isSelected) {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            }
        });
    }

    function renderSkillDetails(skillId) {
        const entry = Object.prototype.hasOwnProperty.call(SKILLS_CATALOG, skillId)
            ? SKILLS_CATALOG[skillId]
            : null;
        if (!entry || !detailsPanel || !detailsTitle || !detailsSummary || !subskillsGrid) return false;

        if (detailsBadge) {
            detailsBadge.textContent = entry.badge;
        }
        detailsTitle.textContent = entry.title;
        detailsSummary.textContent = entry.summary;

        if (techTagsContainer) {
            const tagsFrag = document.createDocumentFragment();
            entry.tech.forEach(tagText => {
                const chip = document.createElement('span');
                chip.className = 'skill-tech-chip';
                chip.textContent = tagText;
                tagsFrag.appendChild(chip);
            });
            techTagsContainer.replaceChildren(tagsFrag);
        }

        const subskillsFrag = document.createDocumentFragment();
        entry.subskills.forEach(sub => {
            const itemEl = document.createElement('div');
            itemEl.className = 'subskill-item';

            const headingEl = document.createElement('h4');
            headingEl.textContent = sub.name;

            const descEl = document.createElement('p');
            descEl.textContent = sub.desc;

            itemEl.appendChild(headingEl);
            itemEl.appendChild(descEl);
            subskillsFrag.appendChild(itemEl);
        });
        subskillsGrid.replaceChildren(subskillsFrag);

        return true;
    }

    function returnToSkillsGrid() {
        clearExplorerTimer();
        explorerState.selectedSkillId = null;
        explorerState.isOpen = false;
        syncCardSelectionUI(null);

        if (!detailsPanel) return;

        detailsPanel.classList.remove('open', 'switching');
        explorerState.transitionTimer = setTimeout(() => {
            if (!explorerState.isOpen && explorerState.selectedSkillId === null) {
                detailsPanel.hidden = true;
            }
            explorerState.transitionTimer = null;
        }, 350);
    }

    function openOrSwitchSkill(skillId) {
        if (!Object.prototype.hasOwnProperty.call(SKILLS_CATALOG, skillId) || !detailsPanel) return;

        const wasOpen = explorerState.isOpen && !detailsPanel.hidden;
        clearExplorerTimer();
        explorerState.selectedSkillId = skillId;
        explorerState.isOpen = true;
        syncCardSelectionUI(skillId);

        if (wasOpen) {
            detailsPanel.classList.add('switching');
            explorerState.transitionTimer = setTimeout(() => {
                if (explorerState.isOpen && explorerState.selectedSkillId === skillId) {
                    renderSkillDetails(skillId);
                }
                detailsPanel.classList.remove('switching');
                explorerState.transitionTimer = null;
            }, 140);
        } else {
            detailsPanel.classList.remove('switching');
            detailsPanel.hidden = false;
            renderSkillDetails(skillId);
            requestAnimationFrame(() => {
                if (explorerState.isOpen && explorerState.selectedSkillId === skillId) {
                    detailsPanel.classList.add('open');
                }
            });
        }
    }

    if (skillsGrid) {
        skillsGrid.addEventListener('click', (event) => {
            const card = event.target instanceof Element ? event.target.closest('.skill-card') : null;
            if (!card || !skillsGrid.contains(card)) return;

            const skillId = card.dataset.skill;
            if (!skillId || !Object.prototype.hasOwnProperty.call(SKILLS_CATALOG, skillId)) return;

            if (explorerState.isOpen && explorerState.selectedSkillId === skillId) {
                returnToSkillsGrid();
            } else {
                openOrSwitchSkill(skillId);
            }
        });
    }

    if (closeDetailsBtn) {
        closeDetailsBtn.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            returnToSkillsGrid();
        });
    }

    // 5. 3D Card Tilt Engine (Applied across Skill, Project, and Contact Cards)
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

    // 6. Scroll Progress Bar Update
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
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
