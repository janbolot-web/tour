function initApp() {
    console.log('app: initApp running');
    // Carousel functionality
    const carousel = {
        currentSlide: 0,
        slides: document.querySelectorAll('.carousel-slide'),
        dots: document.querySelectorAll('.dot'),
        prevBtn: document.querySelector('.carousel-btn.prev'),
        nextBtn: document.querySelector('.carousel-btn.next'),
        autoPlayInterval: null,

        init() {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
            this.nextBtn.addEventListener('click', () => this.nextSlide());
            
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });

            // Start autoplay
            this.startAutoPlay();

            // Pause autoplay on hover
            document.querySelector('.carousel').addEventListener('mouseenter', () => this.stopAutoPlay());
            document.querySelector('.carousel').addEventListener('mouseleave', () => this.startAutoPlay());
        },

        goToSlide(n) {
            this.slides[this.currentSlide].classList.remove('active');
            this.dots[this.currentSlide].classList.remove('active');
            
            this.currentSlide = (n + this.slides.length) % this.slides.length;
            
            this.slides[this.currentSlide].classList.add('active');
            this.dots[this.currentSlide].classList.add('active');
        },

        nextSlide() {
            this.goToSlide(this.currentSlide + 1);
        },

        prevSlide() {
            this.goToSlide(this.currentSlide - 1);
        },

        startAutoPlay() {
            this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
        },

        stopAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }
    };

    // Initialize carousel
    carousel.init();

    // Hero mousemove parallax for active slide image
    try {
        const heroEl = document.querySelector('.hero');
        const heroImg = document.querySelector('.carousel-slide.active img');
        if (heroEl && heroImg) {
            heroEl.addEventListener('mousemove', (e) => {
                const rect = heroEl.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5; // [-0.5,0.5]
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                // subtle transform
                heroImg.style.transform = `translate3d(${x * 10}px, ${y * 6}px, 0) scale(1.02)`;
            });

            heroEl.addEventListener('mouseleave', () => {
                if (heroImg) heroImg.style.transform = '';
            });
        }
    } catch (e) { console.warn('hero parallax failed', e); }

    // Tour card carousels
    class TourCarousel {
        constructor(element) {
            this.carousel = element;
            this.slides = element.querySelectorAll('.tour-slide');
            this.dots = element.querySelectorAll('.tour-dot');
            this.currentSlide = 0;
            this.autoPlayInterval = null;
            this.init();
        }

        init() {
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });

            this.startAutoPlay();

            this.carousel.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.carousel.addEventListener('mouseleave', () => this.startAutoPlay());

            // Add touch support
            let touchStartX = 0;
            this.carousel.addEventListener('touchstart', (e) => {
                touchStartX = e.touches[0].clientX;
            });

            this.carousel.addEventListener('touchend', (e) => {
                const touchEndX = e.changedTouches[0].clientX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > 30) { // Minimum swipe distance
                    if (diff > 0) {
                        this.nextSlide();
                    } else {
                        this.prevSlide();
                    }
                }
            });
        }

        goToSlide(n) {
            this.slides[this.currentSlide].classList.remove('active');
            this.dots[this.currentSlide].classList.remove('active');
            
            this.currentSlide = (n + this.slides.length) % this.slides.length;
            
            this.slides[this.currentSlide].classList.add('active');
            this.dots[this.currentSlide].classList.add('active');
        }

        nextSlide() {
            this.goToSlide(this.currentSlide + 1);
        }

        prevSlide() {
            this.goToSlide(this.currentSlide - 1);
        }

        startAutoPlay() {
            this.autoPlayInterval = setInterval(() => this.nextSlide(), 4000);
        }

        stopAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }
    }

    // Initialize all tour carousels
    document.querySelectorAll('.tour-carousel').forEach(carousel => {
        new TourCarousel(carousel);
    });

    // Данные для блога
    const blogPosts = [
        {
            title: 'Григоровское ущелье',
            description: 'В сорока километрах от Бишкека расположилось ущелье Аламедин - великолепное место для расслабленного отдыха.',
            image: 'images/blog1.jpg'
        },
        {
            title: 'Аламединское ущелье',
            description: 'В сорока километрах от Бишкека расположилось ущелье Аламедин - великолепное место для расслабленного отдыха.',
            image: 'images/blog2.jpg'
        },
        {
            title: 'Жизнь в горах',
            description: 'В сорока километрах от Бишкека расположилось ущелье Аламедин - великолепное место для расслабленного отдыха.',
            image: 'images/blog3.jpg'
        }
    ];

    // Данные для автомобилей
    const cars = [
        {
            name: 'TOYOTA 4RUNNER 2012',
            type: 'Внедорожник',
            transmission: 'Автомат',
            seats: 5,
            deposit: '15 000 c - $190',
            price: '2000 c - $27',
            image: 'images/car1.jpg'
        },
        {
            name: 'HYUNDAI SONATA 2020',
            type: 'Седан',
            transmission: 'Автомат',
            seats: 5,
            deposit: '15 000 c - $190',
            price: '2000 c - $27',
            image: 'images/car2.jpg'
        },
        {
            name: 'KIA K5 2024',
            type: 'Внедорожник',
            transmission: 'Автомат',
            seats: 5,
            deposit: '15 000 c - $190',
            price: '2000 c - $27',
            image: 'images/car3.jpg'
        }
    ];

    // Рендеринг блог постов (только если контейнер присутствует)
    const blogPostsContainer = document.querySelector('.blog-posts');
    if (blogPostsContainer) {
        blogPosts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'blog-post';
            postElement.innerHTML = `
                <img src="${post.image}" alt="${post.title}">
                <h3>${post.title}</h3>
                <p>${post.description}</p>
            `;
            blogPostsContainer.appendChild(postElement);
        });
    } else {
        console.warn('blog: .blog-posts container not found, skipping blog rendering');
    }

    // Car image switcher
    document.querySelectorAll('.car-card').forEach(card => {
        const img = card.querySelector('.car-image img');
        const dots = card.querySelectorAll('.car-dot');
        
        // For demonstration, we'll use the same image pattern for all cars
        // In production, this would come from the server or data-attributes
        const baseImage = img.src.replace(/1\.jpg$/, '');
        const images = [
            baseImage + '1.jpg',
            baseImage + '2.jpg',
            baseImage + '3.jpg'
        ];

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                // Fade out current image
                img.style.opacity = '0';
                
                // After fade out, change source and fade in
                setTimeout(() => {
                    img.src = images[index];
                    img.style.opacity = '1';
                    
                    // Update active dot
                    dots.forEach(d => d.classList.remove('active'));
                    dot.classList.add('active');
                }, 300);
            });
        });
    });

    // Contact form handler
    try {
        const contactForm = document.querySelector('.contacts-form');
        if (contactForm) {
            const statusEl = contactForm.querySelector('.form-status');
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const name = (form.querySelector('input[name="name"]') || {}).value || '';
                const email = (form.querySelector('input[name="email"]') || {}).value || '';
                const phone = (form.querySelector('input[name="phone"]') || {}).value || '';
                const message = (form.querySelector('textarea[name="message"]') || {}).value || '';

                // simple validation
                if (!email.trim() || !message.trim()) {
                    const txt = translations[saved] && translations[saved]['contacts.form.invalid'] || 'Please fill required fields.';
                    if (statusEl) statusEl.textContent = txt;
                    return;
                }

                const subject = encodeURIComponent('Contact from site: ' + (name || email));
                let body = '';
                if (name) body += 'Name: ' + name + '\n';
                if (phone) body += 'Phone: ' + phone + '\n';
                if (email) body += 'Email: ' + email + '\n\n';
                body += message;

                const mailto = 'mailto:info@easyjet.example?subject=' + subject + '&body=' + encodeURIComponent(body);
                // open user's mail client
                window.location.href = mailto;

                const sentTxt = translations[saved] && translations[saved]['contacts.form.sent'] || 'Mail client opened.';
                if (statusEl) statusEl.textContent = sentTxt;
            });
        }
    } catch (err) { console.warn('contact form init failed', err); }

    // Testimonials dot handlers
    document.querySelectorAll('.testimonial-card').forEach((card, cardIndex) => {
        const img = card.querySelector('.testimonial-image img');
        const dots = Array.from(card.querySelectorAll('.t-dot'));

        if (!img || !dots.length) return;

        // choose base depending on card index (use existing images)
        const baseSets = [
            ['alamedin1.jpg','alamedin2.jpg','alamedin3.jpg'],
            ['ala-archa1.jpg','ala-archa2.jpg','ala-archa3.jpg'],
            ['karavshin1.jpg','karavshin2.jpg','karavshin3.jpg']
        ];

        const images = (baseSets[cardIndex] || baseSets[0]).map(n => 'images/' + n);

        dots.forEach((d, i) => {
            d.addEventListener('click', () => {
                // fade
                img.style.opacity = '0';
                setTimeout(() => {
                    img.src = images[i];
                    img.style.opacity = '1';
                }, 300);

                dots.forEach(x => x.classList.remove('active'));
                d.classList.add('active');
            });
        });
    });

    // Ripple feedback for dots (any dot types)
    document.querySelectorAll('.dot, .tour-dot, .car-dot, .blog-dot, .t-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            try {
                dot.style.transform = 'scale(0.88)';
                setTimeout(() => dot.style.transform = '', 160);
            } catch (err) { /* ignore */ }
        });
    });

    // Обработчики событий для кнопок фильтров
    const filterButtons = document.querySelectorAll('.direction-filters button, .blog-categories button');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const parent = this.parentElement;
            parent.querySelector('.active').classList.remove('active');
            this.classList.add('active');
        });
    });

    // Плавная прокрутка для навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Blog card image switcher (three-dot control per card)
    document.querySelectorAll('.blog-card').forEach(card => {
        const img = card.querySelector('.blog-image img');
        const dots = Array.from(card.querySelectorAll('.blog-dot'));
        const raw = card.getAttribute('data-images') || '';
        const images = raw.split(',').map(s => s.trim()).filter(Boolean);

        if (!img || !dots.length || !images.length) {
            return; // nothing to do for this card
        }

        // set initial image from data-images if different
        if (images[0] && img.src.indexOf(images[0]) === -1) {
            img.src = images[0];
        }

        // initialize dots with cross-fade
        dots.forEach((d, i) => {
            d.classList.remove('active');
            d.addEventListener('click', () => {
                if (!images[i]) return;

                // if same image, do nothing
                if (img.src && img.src.indexOf(images[i]) !== -1) {
                    dots.forEach(x => x.classList.remove('active'));
                    d.classList.add('active');
                    return;
                }

                // fade out
                img.classList.add('faded');

                // after transition, change src and fade in
                setTimeout(() => {
                    img.src = images[i];
                    // ensure new image is loaded before fade-in (basic)
                    img.onload = () => {
                        img.classList.remove('faded');
                    };
                }, 480);

                dots.forEach(x => x.classList.remove('active'));
                d.classList.add('active');
            });
        });

        // mark first dot active by default
        dots[0].classList.add('active');
    });

    /* ---------- Simple i18n ---------- */
    const translations = {
        en: {
            'nav.home': 'Home',
            'nav.tours': 'Tours',
            'nav.private': 'Private Tours',
            'nav.blog': 'Blog',
            'nav.rent': 'Car Rental',
            'nav.about': 'About Us',
            'btn.login': 'Login',
            'btn.contact': 'Contact',
            'hero.title': 'Kyrgyzstan: Where Ancient Traditions Come Alive with Every Step and Hospitality Warms the Soul',
            'hero.subtitle': 'Feel the spirit of nomadic freedom and breathe in the pure mountain air in Kyrgyzstan. Here, ancient customs come to life, and untouched nature brings peace and wonder. Welcome to the heart of Central Asia!',
            'popular.title': 'Popular Destinations',
            'private.title': 'Private Tours',
            'private.subtitle': 'You can also create your own tour',
            'blog.title': 'Blog about Kyrgyzstan',
            'rent.title': 'Car Rental',
            'rent.all': 'All Cars',
            'btn.details': 'Details',
            'dir.active': 'Active Recreation',
            'dir.business': 'Business Tourism',
            'dir.cultural': 'Cultural Tourism',
            'dir.extreme': 'Extreme',
            'dir.sports': 'Sports',
            'filter.location': 'Location',
            'filter.duration': 'Duration',
            'filter.price': 'By Price',
            'label.tour_type': 'Tour Type:',
            'label.company': 'Company:',
            'label.duration': 'Duration:',
            'btn.create': 'Create Tour',
            'btn.read': 'Read more',
            'btn.book': 'Book Now',
            'testimonials.title': 'Testimonials',
            'testimonial.reviewer': 'Marina Ivanovna',
            'testimonial.quote': '“We have been working in tourism for many years and know how to organize the trip of your dreams.”'
            ,
            'contacts.title': 'Contact Us',
            'contacts.subtitle': 'Write to us or follow on social media',
            'contacts.socials': 'Social'
        },
        ru: {
            'nav.home': 'Главная',
            'nav.tours': 'Туры',
            'nav.private': 'Частные туры',
            'nav.blog': 'Блог',
            'nav.rent': 'Аренда авто',
            'nav.about': 'О нас',
            'btn.login': 'Войти',
            'btn.contact': 'Написать',
            'hero.title': 'Кыргызстан: где древние традиции оживают на каждом шагу, а гостеприимство согревает душу',
            'hero.subtitle': 'Почувствуйте дух кочевой свободы и вдохните чистый горный воздух Кыргызстана. Здесь древние обычаи оживают, а нетронутая природа приносит умиротворение и восхищение.',
            'popular.title': 'Популярные направления',
            'private.title': 'Частные туры',
            'private.subtitle': 'Вы также можете создать свой собственный тур',
            'blog.title': 'Блог о Кыргызстане',
            'rent.title': 'Аренда автомобилей',
            'rent.all': 'Все автомобили',
            'btn.details': 'Подробнее',
            'dir.active': 'Активный отдых',
            'dir.business': 'Деловой туризм',
            'dir.cultural': 'Культурный туризм',
            'dir.extreme': 'Экстрим',
            'dir.sports': 'Спорт',
            'filter.location': 'Местоположение',
            'filter.duration': 'Длительность',
            'filter.price': 'По цене',
            'label.tour_type': 'Тип тура:',
            'label.company': 'Компания:',
            'label.duration': 'Длительность:',
            'btn.create': 'Создать тур',
            'btn.read': 'Читать далее',
            'btn.book': 'Забронировать',
            'testimonials.title': 'Отзывы',
            'testimonial.reviewer': 'Марина Ивановна',
            'testimonial.quote': '«Мы работаем в сфере туризма многие годы и знаем, как организовать путешествие вашей мечты.»'
            ,
            'contacts.title': 'Контакты',
            'contacts.subtitle': 'Напишите нам или следите в соцсетях',
            'contacts.socials': 'Соцсети'
        }
    };

    // footer / other small keys
    translations.en['footer.links'] = 'Quick Links';
    translations.en['footer.contact'] = 'Contact';
    translations.en['footer.news'] = 'Newsletter';
    translations.en['footer.news_desc'] = 'Subscribe to get updates and offers.';

    translations.ru['footer.links'] = 'Быстрые ссылки';
    translations.ru['footer.contact'] = 'Контакты';
    translations.ru['footer.news'] = 'Рассылка';
    translations.ru['footer.news_desc'] = 'Подпишитесь, чтобы получать обновления и предложения.';

    // add newsletter placeholders
    translations.en['newsletter.placeholder'] = 'Your email';
    translations.en['newsletter.subscribe'] = 'Subscribe';
    translations.ru['newsletter.placeholder'] = 'Ваш email';
    translations.ru['newsletter.subscribe'] = 'Подписаться';

    // contact form translations
    translations.en['contacts.form.name'] = 'Your name';
    translations.en['contacts.form.email'] = 'Your email';
    translations.en['contacts.form.phone'] = 'Phone number';
    translations.en['contacts.form.message'] = 'Your message';
    translations.en['contacts.form.submit'] = 'Send';
    translations.en['contacts.form.sent'] = 'Mail client opened. Complete send in your email app.';
    translations.en['contacts.form.invalid'] = 'Please fill required fields.';

    translations.ru['contacts.form.name'] = 'Ваше имя';
    translations.ru['contacts.form.email'] = 'Ваш email';
    translations.ru['contacts.form.phone'] = 'Номер телефона';
    translations.ru['contacts.form.message'] = 'Сообщение';
    translations.ru['contacts.form.submit'] = 'Отправить';
    translations.ru['contacts.form.sent'] = 'Открылся почтовый клиент. Завершите отправку в Вашем почтовом приложении.';
    translations.ru['contacts.form.invalid'] = 'Пожалуйста, заполните обязательные поля.';

    // extra contact labels
    translations.en['contacts.intro'] = 'We will contact you — write to us';
    translations.en['contacts.email_label'] = 'Email';
    translations.en['contacts.phone_label'] = 'Phone';

    translations.ru['contacts.email_label'] = 'Email';
    translations.ru['contacts.phone_label'] = 'Телефон';

    function translateAll(lang) {
        try {
            console.log('i18n: translateAll ->', lang);
            let translated = 0;
            const missing = [];

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                const text = translations[lang] && translations[lang][key];

                if (typeof text !== 'undefined' && text !== null && String(text).length) {
                    // if element is form control use placeholder, otherwise set textContent
                    const tag = el.tagName.toUpperCase();
                    if (tag === 'INPUT' || tag === 'TEXTAREA') {
                        el.placeholder = text;
                    } else {
                        el.textContent = text;
                    }
                    translated++;
                } else {
                    missing.push(key);
                }
            });

            // translate newsletter placeholder/button if present (kept for compatibility)
            const newsletterInput = document.querySelector('.newsletter-form input[type="email"]');
            const newsletterBtn = document.querySelector('.newsletter-form button');
            if (newsletterInput) {
                const ph = translations[lang] && translations[lang]['newsletter.placeholder'];
                if (ph) newsletterInput.placeholder = ph;
            }
            if (newsletterBtn) {
                const txt = translations[lang] && translations[lang]['newsletter.subscribe'];
                if (txt) newsletterBtn.textContent = txt;
            }

            // no visual badge: use the language select as the single control

            if (missing.length) {
                // show a short list of missing keys in console for debugging
                const uniq = Array.from(new Set(missing));
                console.warn('i18n: missing translation keys for', lang, uniq.slice(0, 20));
            }

            console.log(`i18n: translated ${translated} elements`);
        } catch (err) {
            console.error('i18n: translateAll error', err);
        }
    }

    // language selector
    const saved = localStorage.getItem('site_lang') || 'en';
    console.log('i18n: init, saved lang=', saved);

    // Robust binder: try to locate the .language-select for a short time in case
    // it is injected or moved after DOMContentLoaded (retry up to ~3 seconds).
    (function bindLangSelect(retries = 0) {
        const langSelect = document.querySelector('.language-select');
        if (langSelect) {
            console.log('i18n: language-select found, binding...');

            // ensure saved value exists among options
            const opt = Array.from(langSelect.options).find(o => o.value === saved);
            if (opt) {
                langSelect.value = saved;
            } else if (langSelect.options.length) {
                langSelect.value = langSelect.options[0].value;
            }

            // initial translate
            translateAll(langSelect.value);

            // update on change and persist
            langSelect.addEventListener('change', () => {
                const val = langSelect.value;
                console.log('i18n: lang changed to', val);
                translateAll(val);
                try { localStorage.setItem('site_lang', val); } catch (e) { console.warn('i18n: could not save site_lang', e); }
            });
        } else if (retries < 10) {
            // retry after a short delay
            setTimeout(() => bindLangSelect(retries + 1), 300);
        } else {
            console.warn('i18n: language-select not found after retries; translating using saved lang', saved);
            translateAll(saved);
        }
    })(0);

    // Mobile nav (hamburger) toggle
    try {
        const nav = document.querySelector('.nav');
        const hamburger = document.querySelector('.hamburger');
        const menuLinks = document.querySelectorAll('.nav .menu a');
        if (hamburger && nav) {
            hamburger.addEventListener('click', () => {
                const open = nav.classList.toggle('open');
                hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
            });

            menuLinks.forEach(a => a.addEventListener('click', () => {
                // close menu after clicking a link (mobile)
                if (nav.classList.contains('open')) {
                    nav.classList.remove('open');
                    hamburger.setAttribute('aria-expanded','false');
                }
            }));

            // close menu when resizing to desktop
            window.addEventListener('resize', () => {
                if (window.innerWidth > 900 && nav.classList.contains('open')) {
                    nav.classList.remove('open');
                    hamburger.setAttribute('aria-expanded','false');
                }
            });
        }
    } catch (err) { console.warn('mobile nav init failed', err); }
}

// Run initApp immediately if DOM is already loaded, otherwise wait for DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Scroll reveal setup (runs after init)
(function setupReveal(){
    try {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    if (entry.target.dataset.revealOnce !== 'false') {
                        revealObserver.unobserve(entry.target);
                    }
                }
            });
        }, { threshold: 0.12 });

        // default elements to reveal
        const revealEls = document.querySelectorAll('section, .tour-card, .car-card, .testimonial-card, .blog-card, .hero-content');
        revealEls.forEach((el, i) => {
            if (!el.classList.contains('reveal')) el.classList.add('reveal');
            el.style.setProperty('--reveal-delay', (i * 60) + 'ms');
            revealObserver.observe(el);
        });

        // images specifically
        const imgEls = document.querySelectorAll('.carousel-slide img, .blog-image img, .car-image img, .testimonial-image img');
        imgEls.forEach((img, i) => {
            if (!img.classList.contains('reveal-img')) img.classList.add('reveal-img');
            img.style.setProperty('--reveal-delay', (i * 30) + 'ms');
            revealObserver.observe(img);
        });
    } catch (e) {
        console.warn('reveal: setup failed', e);
    }
})();