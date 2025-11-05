document.addEventListener('DOMContentLoaded', () => {

    /**
     * Инициализация библиотеки AOS (Animate On Scroll) для анимаций
     * элементов при прокрутке страницы.
     */
    const initAOS = () => {
        AOS.init({
            duration: 800,      // Длительность анимации в миллисекундах
            once: true,         // Анимация должна произойти только один раз
            offset: 100         // Отступ от низа экрана для запуска анимации
        });
    };

    /**
     * Установка текущего года в элементе с id="year" в подвале сайта.
     */
    const setCopyrightYear = () => {
        const yearSpan = document.getElementById('year');
        if (yearSpan) {
            yearSpan.textContent = new Date().getFullYear();
        }
    };

    /**
     * Добавление эффекта воспроизведения видео при наведении мыши
     * на элементы в секции "Наши Услуги и Работы".
     */
    const initVideoHover = () => {
        const videoItems = document.querySelectorAll('.video-item');
        videoItems.forEach(item => {
            const video = item.querySelector('video');
            if (!video) return;

            item.addEventListener('mouseenter', () => {
                const playPromise = video.play();
                if (playPromise !== undefined) {
                    playPromise.catch(error => {});
                }
            });

            item.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });
    };

    /**
     * Инициализация слайдера для секции отзывов.
     */
    const initReviewsSlider = () => {
        const sliderWrapper = document.querySelector('.slider-wrapper');
        const slides = document.querySelectorAll('.review-item');
        const prevBtn = document.querySelector('.slider-btn-prev');
        const nextBtn = document.querySelector('.slider-btn-next');

        if (!sliderWrapper || slides.length <= 1 || !prevBtn || !nextBtn) {
            if (prevBtn) prevBtn.style.display = 'none';
            if (nextBtn) nextBtn.style.display = 'none';
            return;
        }

        let currentIndex = 0;
        const totalSlides = slides.length;

        function updateSliderPosition() {
            sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateSliderPosition();
        });

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateSliderPosition();
        });
    };

    /**
     * Логика для мобильного меню (гамбургер-кнопка).
     */
    const initMobileMenu = () => {
        const hamburgerBtn = document.querySelector('.hamburger-btn');
        const navMenu = document.querySelector('.header__menu');
        const body = document.body;

        if (!hamburgerBtn || !navMenu) return;

        hamburgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            body.classList.toggle('nav-open');
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                body.classList.remove('nav-open');
            });
        });
    };

    /**
     * Функция для отправки данных из контактной формы в Telegram.
     */
    const initTelegramForm = () => {
        const form = document.getElementById('contact-form');
        const statusEl = document.getElementById('form-status');
        if (!form) return;

        // --- ВАЖНО: Вставьте сюда ваши данные из Telegram ---
        const BOT_TOKEN = 'ВАШ_БОТ_ТОКЕН'; // Замените на токен вашего бота
        const CHAT_ID = 'ВАШ_CHAT_ID';   // Замените на ID вашего чата или канала
        // ----------------------------------------------------

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitButton = form.querySelector('button[type="submit"]');
            const name = form.querySelector('#name').value;
            const telegramUser = form.querySelector('#telegram').value;
            const phone = form.querySelector('#phone').value;
            const messageText = form.querySelector('#message').value;
            
            if (!name.trim()) {
                statusEl.textContent = 'Пожалуйста, укажите ваше имя.';
                statusEl.className = 'form-status error';
                return;
            }

            let message = `<b>🔥 Новая заявка с сайта!</b>\n\n`;
            message += `<b>Имя:</b> ${name.trim()}\n`;
            if (telegramUser.trim()) message += `<b>Telegram:</b> ${telegramUser.trim()}\n`;
            if (phone.trim()) message += `<b>Телефон:</b> ${phone.trim()}\n`;
            if (messageText.trim()) message += `\n<b>Сообщение:</b>\n${messageText.trim()}`;
            
            const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
            const params = {
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'HTML',
            };
            
            statusEl.textContent = 'Отправка...';
            statusEl.className = 'form-status';
            submitButton.disabled = true;

            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(params),
                });

                const data = await response.json();

                if (data.ok) {
                    statusEl.textContent = 'Спасибо! Ваша заявка успешно отправлена.';
                    statusEl.className = 'form-status success';
                    form.reset();
                } else {
                    throw new Error(data.description);
                }
            } catch (error) {
                console.error('Ошибка отправки в Telegram:', error);
                statusEl.textContent = 'Произошла ошибка. Попробуйте снова или свяжитесь с нами напрямую.';
                statusEl.className = 'form-status error';
            } finally {
                submitButton.disabled = false;
            }
        });
    };

    // Вызываем все функции инициализации после полной загрузки DOM
    initAOS();
    setCopyrightYear();
    initVideoHover();
    initReviewsSlider();
    initMobileMenu();
    initTelegramForm();
});