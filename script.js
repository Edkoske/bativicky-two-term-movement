        // Default configuration for editable features
        const defaultConfig = {
            hero_headline: "TUTAM FORCES MOVEMENT",
            hero_subtitle: "Future in Motion, Singapore Express. Uniting Kenya, Empowering Citizens, Building Future Leaders. Join the grassroots political movement founded by Bati Vicky to support President Ruto's vision and build a stronger Kenya.",
            cta_button_text: "Join the Movement",
            about_heading: "Who We Are",
            vision_heading: "Our Vision & Mission",
            footer_slogan: "Uniting Kenya. Empowering Citizens. Building Future Leaders."
        };

        // Mobile menu toggle functionality
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');

        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', String(isOpen));
            mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.setAttribute('aria-label', 'Open navigation menu');
            });
        });

        // Keep scroll work to one update per animation frame.
        const navbar = document.getElementById('navbar');
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
            
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }
        
        let scrollUpdatePending = false;
        window.addEventListener('scroll', () => {
            if (scrollUpdatePending) return;
            scrollUpdatePending = true;
            window.requestAnimationFrame(() => {
                navbar.classList.toggle('scrolled', window.scrollY > 24);
                updateActiveNavLink();
                scrollUpdatePending = false;
            });
        }, { passive: true });
        navbar.classList.toggle('scrolled', window.scrollY > 24);
        updateActiveNavLink();

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries, currentObserver) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        currentObserver.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.fade-in').forEach(element => observer.observe(element));
        } else {
            document.querySelectorAll('.fade-in').forEach(element => element.classList.add('visible'));
        }

        // Support form validation and submission
        const supportForm = document.getElementById('supportForm');
        const supportSuccessMessage = document.getElementById('supportSuccessMessage');

        supportForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('supportName');
            const nameError = document.getElementById('supportNameError');
            if (name.value.trim().length < 3) {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('supportEmail');
            const emailError = document.getElementById('supportEmailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Validate phone
            const phone = document.getElementById('supportPhone');
            const phoneError = document.getElementById('supportPhoneError');
            const phoneRegex = /^[0-9+\-\s()]{10,}$/;
            if (!phoneRegex.test(phone.value)) {
                phoneError.style.display = 'block';
                isValid = false;
            } else {
                phoneError.style.display = 'none';
            }
            
            // Validate area
            const area = document.getElementById('supportArea');
            const areaError = document.getElementById('supportAreaError');
            if (area.value.trim().length < 2) {
                areaError.style.display = 'block';
                isValid = false;
            } else {
                areaError.style.display = 'none';
            }
            
            if (!isValid) return;

            const formData = new FormData(supportForm);
            try {
                const response = await fetch(supportForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    supportSuccessMessage.style.display = 'block';
                    supportSuccessMessage.textContent = 'Thank you for joining our movement! We will keep you updated on campaign activities.';
                    supportForm.reset();
                } else {
                    supportSuccessMessage.style.display = 'block';
                    supportSuccessMessage.textContent = 'Something went wrong. Please try again in a moment.';
                }
            } catch (err) {
                supportSuccessMessage.style.display = 'block';
                supportSuccessMessage.textContent = 'Network error. Please try again when you are online.';
            } finally {
                setTimeout(() => {
                    supportSuccessMessage.style.display = 'none';
                }, 5000);
            }
        });

        // Contact form validation and submission
        const contactForm = document.getElementById('contactForm');
        const contactSuccessMessage = document.getElementById('contactSuccessMessage');

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate name
            const name = document.getElementById('contactName');
            const nameError = document.getElementById('contactNameError');
            if (name.value.trim().length < 2) {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }
            
            // Validate email
            const email = document.getElementById('contactEmail');
            const emailError = document.getElementById('contactEmailError');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            // Validate message
            const message = document.getElementById('contactMessage');
            const messageError = document.getElementById('contactMessageError');
            if (message.value.trim().length < 10) {
                messageError.style.display = 'block';
                isValid = false;
            } else {
                messageError.style.display = 'none';
            }
            
            if (!isValid) return;

            const formData = new FormData(contactForm);
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    contactSuccessMessage.style.display = 'block';
                    contactSuccessMessage.textContent = 'Thank you for your message! We will respond to you shortly.';
                    contactForm.reset();
                } else {
                    contactSuccessMessage.style.display = 'block';
                    contactSuccessMessage.textContent = 'Something went wrong. Please try again in a moment.';
                }
            } catch (err) {
                contactSuccessMessage.style.display = 'block';
                contactSuccessMessage.textContent = 'Network error. Please try again when you are online.';
            } finally {
                setTimeout(() => {
                    contactSuccessMessage.style.display = 'none';
                }, 5000);
            }
        });

        // Set copyright year dynamically
        document.getElementById('copyrightYear').textContent = new Date().getFullYear();

        // Hero slider functionality
        const heroSlides = document.querySelectorAll('.hero-slide');
        let currentSlide = 0;
        let slideTransitionPending = false;

        function loadHeroSlide(index) {
            const image = heroSlides[index].querySelector('img[data-src]');
            if (!image) return Promise.resolve();

            return new Promise(resolve => {
                const finishLoading = () => resolve();
                image.addEventListener('load', finishLoading, { once: true });
                image.addEventListener('error', finishLoading, { once: true });
                image.src = image.dataset.src;
                delete image.dataset.src;
                if (image.complete) finishLoading();
            });
        }

        function nextSlide() {
            if (slideTransitionPending) return;
            slideTransitionPending = true;
            const nextSlideIndex = (currentSlide + 1) % heroSlides.length;
            loadHeroSlide(nextSlideIndex).then(() => {
                heroSlides[currentSlide].classList.remove('active');
                currentSlide = nextSlideIndex;
                heroSlides[currentSlide].classList.add('active');
                slideTransitionPending = false;
                loadHeroSlide((currentSlide + 1) % heroSlides.length);
            });
        }

        // Respect reduced motion and avoid background work in hidden tabs.
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (heroSlides.length > 1 && !prefersReducedMotion.matches) {
            window.addEventListener('load', () => {
                loadHeroSlide((currentSlide + 1) % heroSlides.length);
            }, { once: true });
            let sliderInterval;
            const startSlider = () => {
                if (!sliderInterval) sliderInterval = window.setInterval(nextSlide, 5000);
            };
            const stopSlider = () => {
                window.clearInterval(sliderInterval);
                sliderInterval = undefined;
            };
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) stopSlider();
                else startSlider();
            });
            startSlider();
        }

        // Element SDK configuration
        async function onConfigChange(config) {
            const heroHeadline = document.getElementById('heroHeadline');
            const heroSubtitle = document.getElementById('heroSubtitle');
            const ctaButton = document.getElementById('ctaButton');
            const aboutHeading = document.getElementById('aboutHeading');
            const visionHeading = document.getElementById('visionHeading');
            const footerSlogan = document.getElementById('footerSlogan');

            if (heroHeadline) heroHeadline.textContent = config.hero_headline || defaultConfig.hero_headline;
            if (heroSubtitle) heroSubtitle.textContent = config.hero_subtitle || defaultConfig.hero_subtitle;
            if (ctaButton) ctaButton.textContent = config.cta_button_text || defaultConfig.cta_button_text;
            if (aboutHeading) aboutHeading.textContent = config.about_heading || defaultConfig.about_heading;
            if (visionHeading) visionHeading.textContent = config.vision_heading || defaultConfig.vision_heading;
            if (footerSlogan) footerSlogan.textContent = config.footer_slogan || defaultConfig.footer_slogan;
        }

        function mapToCapabilities(config) {
            return {
                recolorables: [],
                borderables: [],
                fontEditable: undefined,
                fontSizeable: undefined
            };
        }

        function mapToEditPanelValues(config) {
            return new Map([
                ["hero_headline", config.hero_headline || defaultConfig.hero_headline],
                ["hero_subtitle", config.hero_subtitle || defaultConfig.hero_subtitle],
                ["cta_button_text", config.cta_button_text || defaultConfig.cta_button_text],
                ["about_heading", config.about_heading || defaultConfig.about_heading],
                ["vision_heading", config.vision_heading || defaultConfig.vision_heading],
                ["footer_slogan", config.footer_slogan || defaultConfig.footer_slogan]
            ]);
        }

        // Initialize Element SDK
        if (window.elementSdk) {
            window.elementSdk.init({
                defaultConfig,
                onConfigChange,
                mapToCapabilities,
                mapToEditPanelValues
            });
        }

        // Randomize launch images functionality
        const randomizeButton = document.getElementById('randomizeLaunchImages');
        const galleryGrid = document.querySelector('.launch-images .gallery-grid');

        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }

        if (randomizeButton && galleryGrid) {
            randomizeButton.addEventListener('click', () => {
                const items = Array.from(galleryGrid.children);
                const shuffledItems = shuffleArray(items);
                galleryGrid.innerHTML = '';
                shuffledItems.forEach(item => galleryGrid.appendChild(item));
            });
        }
