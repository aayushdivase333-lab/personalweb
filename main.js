/**
 * Aayush Divase – Personal Website
 * Lando Norris-Inspired Scroll Animations & Interactions
 */

(function () {
    'use strict';

    // ==========================================================================
    // Loading Screen
    // ==========================================================================

    function initLoader() {
        const loader = document.getElementById('loader');
        const body = document.body;

        body.classList.add('loading');

        // Simulate loading and reveal
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('hidden');
                body.classList.remove('loading');

                // Trigger header visibility after load
                setTimeout(() => {
                    initHeaderVisibility();
                }, 500);
            }, 800);
        });
    }

    // ==========================================================================
    // Floating Header
    // ==========================================================================

    function initHeaderVisibility() {
        const header = document.getElementById('header');
        let lastScrollY = 0;
        let ticking = false;

        // Show header after scrolling past hero
        function updateHeader() {
            const scrollY = window.scrollY;
            const heroHeight = window.innerHeight * 0.8;

            if (scrollY > heroHeight) {
                header.classList.add('visible');
            } else {
                header.classList.remove('visible');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    }

    // ==========================================================================
    // Scroll Progress Indicator
    // ==========================================================================

    function initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');

        function updateProgress() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;

            progressBar.style.width = `${progress}%`;
        }

        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }

    // ==========================================================================
    // Scroll Animations (Intersection Observer)
    // ==========================================================================

    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '-5% 0px -5% 0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Optional: unobserve after animation to save resources
                    // observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all scene content elements
        const sceneContents = document.querySelectorAll('.scene-content');
        sceneContents.forEach(content => {
            observer.observe(content);
        });
    }

    // ==========================================================================
    // Parallax Effects
    // ==========================================================================

    function initParallax() {
        const hero = document.querySelector('.scene-name');
        const nameTitle = document.querySelector('.name-title');
        const bgPattern = document.querySelector('.scene-bg-pattern');
        const scrollIndicator = document.querySelector('.scroll-indicator');

        if (!hero || !nameTitle) return;

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const heroHeight = hero.offsetHeight;

                    if (scrollY < heroHeight) {
                        const progress = scrollY / heroHeight;

                        // Fade and scale name
                        const opacity = 1 - (progress * 1.2);
                        const scale = 1 - (progress * 0.15);
                        const translateY = scrollY * 0.4;

                        nameTitle.style.opacity = Math.max(0, opacity);
                        nameTitle.style.transform = `translateY(${translateY}px) scale(${Math.max(0.85, scale)})`;

                        // Parallax background
                        if (bgPattern) {
                            bgPattern.style.transform = `translateY(${scrollY * 0.2}px) scale(${1 + progress * 0.05})`;
                        }

                        // Fade scroll indicator faster
                        if (scrollIndicator) {
                            scrollIndicator.style.opacity = Math.max(0, 1 - (progress * 3));
                        }
                    }

                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // ==========================================================================
    // Smooth Scroll Navigation
    // ==========================================================================

    function initSmoothScroll() {
        const navLinks = document.querySelectorAll('a[href^="#"]');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ==========================================================================
    // Scroll Indicator Click
    // ==========================================================================

    function initScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (!scrollIndicator) return;

        scrollIndicator.style.cursor = 'pointer';
        scrollIndicator.addEventListener('click', () => {
            const nextScene = document.querySelector('#scene-identity');
            if (nextScene) {
                nextScene.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ==========================================================================
    // Interest Items Hover Effects
    // ==========================================================================

    function initInterestHovers() {
        const interestItems = document.querySelectorAll('.interest-item');

        interestItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Dim other items
                interestItems.forEach(other => {
                    if (other !== item) {
                        other.style.opacity = '0.4';
                    }
                });
            });

            item.addEventListener('mouseleave', () => {
                interestItems.forEach(other => {
                    other.style.opacity = '';
                });
            });
        });
    }

    // ==========================================================================
    // Proof Items Blur Effect
    // ==========================================================================

    function initProofBlur() {
        const proofItems = document.querySelectorAll('.proof-item');

        proofItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.filter = 'blur(4px)';
            });

            item.addEventListener('mouseleave', () => {
                item.style.filter = '';
            });
        });
    }

    // ==========================================================================
    // Keyboard Navigation
    // ==========================================================================

    function initKeyboardNav() {
        const scenes = document.querySelectorAll('.scene');
        let currentIndex = 0;

        // Update current index on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(scenes).indexOf(entry.target);
                    if (index !== -1) currentIndex = index;
                }
            });
        }, { threshold: 0.5 });

        scenes.forEach(scene => observer.observe(scene));

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            // Ignore if user is typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
                e.preventDefault();
                currentIndex = Math.min(currentIndex + 1, scenes.length - 1);
                scenes[currentIndex].scrollIntoView({ behavior: 'smooth' });
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
                e.preventDefault();
                currentIndex = Math.max(currentIndex - 1, 0);
                scenes[currentIndex].scrollIntoView({ behavior: 'smooth' });
            } else if (e.key === 'Home') {
                e.preventDefault();
                currentIndex = 0;
                scenes[0].scrollIntoView({ behavior: 'smooth' });
            } else if (e.key === 'End') {
                e.preventDefault();
                currentIndex = scenes.length - 1;
                scenes[scenes.length - 1].scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ==========================================================================
    // Magnetic Buttons (Lando-style hover effect)
    // ==========================================================================

    function initMagneticButtons() {
        const buttons = document.querySelectorAll('.nav-cta, .contact-icon');

        buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = '';
            });
        });
    }

    // ==========================================================================
    // Philosophy Background Text Parallax
    // ==========================================================================

    function initPhilosophyParallax() {
        const philosophySection = document.querySelector('.scene-philosophy');
        const bgText = document.querySelector('.philosophy-bg-text');

        if (!philosophySection || !bgText) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    window.addEventListener('scroll', moveText);
                } else {
                    window.removeEventListener('scroll', moveText);
                }
            });
        }, { threshold: 0 });

        function moveText() {
            const rect = philosophySection.getBoundingClientRect();
            const progress = -rect.top / rect.height;
            bgText.style.transform = `translate(-50%, -50%) translateX(${progress * 50}px)`;
        }

        observer.observe(philosophySection);
    }

    // ==========================================================================
    // Initialize Everything
    // ==========================================================================

    function init() {
        initLoader();
        initScrollProgress();
        initScrollAnimations();
        initParallax();
        initSmoothScroll();
        initScrollIndicator();
        initInterestHovers();
        initProofBlur();
        initKeyboardNav();
        initMagneticButtons();
        initPhilosophyParallax();
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
