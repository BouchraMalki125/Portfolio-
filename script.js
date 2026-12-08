/* ============================================
   BOUCHRA MALKI — PORTFOLIO SCRIPTS
   Alabaster Vector Network Canvas, Typewriter,
   3D Portrait Tilt, Count-Up Stats, Scroll Reveals,
   Navigation, Project Filters & Web3Forms
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ============================================
    // SCROLL PROGRESS THREAD
    // ============================================
    const scrollProgress = document.getElementById('scrollProgress');
    function updateScrollProgress() {
        if (!scrollProgress) return;
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const pct = Math.min(Math.max((window.scrollY / max) * 100, 0), 100);
        scrollProgress.style.width = `${pct.toFixed(1)}%`;
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // ============================================
    // ALABASTER VECTOR NETWORK CANVAS
    // ============================================
    const canvas = document.getElementById('networkCanvas');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let nodes = [];
    const mouse = { x: null, y: null };

    function resizeCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function initNodes() {
        if (!canvas) return;
        nodes = [];
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 21000), 68);
        for (let i = 0; i < count; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                r: Math.random() * 1.8 + 1.1,
                isSignal: i % 6 === 0
            });
        }
    }

    function renderNetworkFrame(animate) {
        if (!canvas || !ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (animate) {
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
                if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

                if (mouse.x !== null) {
                    const dx = n.x - mouse.x;
                    const dy = n.y - mouse.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < 140 && dist > 1) {
                        n.x += (dx / dist) * 0.65;
                        n.y += (dy / dist) * 0.65;
                    }
                }
            }

            for (let j = i + 1; j < nodes.length; j++) {
                const m = nodes[j];
                const dist = Math.hypot(n.x - m.x, n.y - m.y);
                if (dist < 145) {
                    const alpha = (1 - dist / 145) * 0.14;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(m.x, m.y);
                    ctx.strokeStyle = (n.isSignal || m.isSignal)
                        ? `rgba(184, 51, 36, ${alpha * 1.45})`
                        : `rgba(17, 17, 19, ${alpha})`;
                    ctx.lineWidth = 0.85;
                    ctx.stroke();
                }
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = n.isSignal
                ? 'rgba(184, 51, 36, 0.55)'
                : 'rgba(17, 17, 19, 0.24)';
            ctx.fill();
        }

        if (animate) {
            requestAnimationFrame(() => renderNetworkFrame(true));
        }
    }

    if (canvas && ctx) {
        resizeCanvas();
        initNodes();
        renderNetworkFrame(!prefersReducedMotion);

        window.addEventListener('resize', () => {
            resizeCanvas();
            initNodes();
            if (prefersReducedMotion) renderNetworkFrame(false);
        });

        document.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        document.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });
    }

    // ============================================
    // NAVBAR — Scroll Effect & Active Link
    // ============================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero-section');

    function handleNavScroll() {
        if (!navbar) return;
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 220;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // ============================================
    // MOBILE NAVIGATION
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const navLinksContainer = document.getElementById('navLinks');

    if (navToggle && navLinksContainer) {
        navToggle.addEventListener('click', () => {
            const isActive = navToggle.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', String(isActive));
        });

        navLinksContainer.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinksContainer.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR NAV LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 76;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
        });
    });

    // ============================================
    // ROTATING TYPEWRITER ROLE PROMPT
    // ============================================
    const typingEl = document.getElementById('typingRole');
    if (typingEl && !prefersReducedMotion) {
        const phrases = [
            'Securing Digital & Embedded Infrastructures',
            'Designing Resilient Networks & Firewalls',
            'Applying ML to Cryptographic Side-Channels'
        ];
        let pIdx = 0;
        let charIdx = phrases[0].length;
        let deleting = true;

        function stepTypewriter() {
            const currentPhrase = phrases[pIdx];
            if (deleting) {
                charIdx--;
                typingEl.textContent = currentPhrase.slice(0, charIdx);
                if (charIdx <= 0) {
                    deleting = false;
                    pIdx = (pIdx + 1) % phrases.length;
                    setTimeout(stepTypewriter, 320);
                    return;
                }
                setTimeout(stepTypewriter, 24);
            } else {
                charIdx++;
                typingEl.textContent = currentPhrase.slice(0, charIdx);
                if (charIdx >= currentPhrase.length) {
                    deleting = true;
                    setTimeout(stepTypewriter, 2400);
                    return;
                }
                setTimeout(stepTypewriter, 44);
            }
        }

        setTimeout(stepTypewriter, 2200);
    }

    // ============================================
    // HERO METRICS COUNT-UP
    // ============================================
    document.querySelectorAll('.count-num').forEach((el) => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        const pad = parseInt(el.getAttribute('data-pad') || '0', 10);
        if (prefersReducedMotion || Number.isNaN(target)) {
            el.textContent = String(target).padStart(pad, '0');
            return;
        }
        const start = performance.now();
        const duration = 900;
        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = Math.round(target * eased);
            el.textContent = String(val).padStart(pad, '0');
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    });

    // ============================================
    // 3D TILT PARALLAX ON PORTRAIT PLATE
    // ============================================
    const tiltZone = document.getElementById('portraitTiltZone');
    const tiltCard = document.getElementById('portraitTiltCard');

    if (tiltZone && tiltCard && !prefersReducedMotion) {
        tiltZone.addEventListener('mousemove', (e) => {
            const rect = tiltZone.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            tiltCard.style.transform = `perspective(900px) rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 10).toFixed(2)}deg) scale(1.015)`;
        });

        tiltZone.addEventListener('mouseleave', () => {
            tiltCard.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale(1)';
        });
    }

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    function addRevealClasses() {
        document.querySelectorAll('.section-header').forEach((el) => el.classList.add('reveal'));
        document.querySelectorAll('.about-text').forEach((el) => el.classList.add('reveal-left'));
        document.querySelectorAll('.about-info-cards').forEach((el) => el.classList.add('reveal-right'));

        document.querySelectorAll('.skill-category').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${i * 0.08}s`;
        });

        document.querySelectorAll('.timeline-item').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${i * 0.12}s`;
        });

        document.querySelectorAll('.project-card').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 3) * 0.08}s`;
        });

        document.querySelectorAll('.pub-card').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 3) * 0.08}s`;
        });

        document.querySelectorAll('.cert-card').forEach((el, i) => {
            el.classList.add('reveal');
            el.style.transitionDelay = `${(i % 2) * 0.08}s`;
        });

        document.querySelectorAll('.contact-info').forEach((el) => el.classList.add('reveal-left'));
        document.querySelectorAll('.contact-form').forEach((el) => el.classList.add('reveal-right'));
    }

    addRevealClasses();

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.08,
            rootMargin: '0px 0px -30px 0px'
        });

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
            revealObserver.observe(el);
        });
    } else {
        document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
            el.classList.add('visible');
        });
    }

    // ============================================
    // SKILL BARS ANIMATION
    // ============================================
    function animateSkillCategory(cat) {
        const progressBars = cat.querySelectorAll('.skill-progress');
        progressBars.forEach((bar) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = `${width}%`;
                bar.classList.add('animated');
            }, 160);
        });
    }

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateSkillCategory(entry.target);
                    skillObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.skill-category').forEach((cat) => skillObserver.observe(cat));
    } else {
        document.querySelectorAll('.skill-category').forEach(animateSkillCategory);
    }

    // ============================================
    // PROJECT FILTER
    // ============================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('visible');
                    card.style.animation = prefersReducedMotion ? 'none' : 'fadeInUp 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // CONTACT FORM
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btn = contactForm.querySelector('.btn-primary');
            const originalHTML = btn.innerHTML;

            btn.innerHTML = '<span>Sending...</span>';
            btn.disabled = true;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const data = await response.json();

                if (data.success) {
                    btn.innerHTML = '<span>Message Sent ✓</span>';
                    btn.style.background = '#15803d';
                    btn.style.borderColor = '#15803d';
                    contactForm.reset();
                } else {
                    btn.innerHTML = '<span>Error sending message</span>';
                    btn.style.background = '#b83324';
                    btn.style.borderColor = '#b83324';
                }
            } catch (error) {
                btn.innerHTML = '<span>Error sending message</span>';
                btn.style.background = '#b83324';
                btn.style.borderColor = '#b83324';
            }

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
            }, 4000);
        });
    }

    // ============================================
    // PROFILE IMAGE FALLBACK
    // ============================================
    const heroImage = document.getElementById('heroImage');
    if (heroImage) {
        heroImage.addEventListener('error', () => {
            heroImage.style.display = 'none';
            const frame = heroImage.parentElement;
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                aspect-ratio: 1 / 1;
                border-radius: 4px;
                background: #efede7;
                color: #111113;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 3.5rem;
                font-weight: 700;
                font-family: 'Playfair Display', Georgia, serif;
                border: 1px solid #dcdad2;
            `;
            placeholder.textContent = 'BM';
            frame.insertBefore(placeholder, heroImage);
        });
    }

    // ============================================
    // FADE IN UP KEYFRAMES
    // ============================================
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(18px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
});
