// Рабочий скрипт

let isAlertShowing = false;

// Кастомное уведомление вместо alert
function showCustomAlert(message) {
    if (isAlertShowing) return;
    
    isAlertShowing = true;
    
    // Оверлей
    const overlay = document.createElement('div');
    overlay.className = 'alert-overlay';
    
    // Уведомление
    const alert = document.createElement('div');
    alert.className = 'custom-alert';
    alert.innerHTML = `🧠 ${message}`;
    
    // Добавляем в body
    document.body.appendChild(overlay);
    document.body.appendChild(alert);
    
    // Закрытие при клике на оверлей или уведомление
    function closeAlert() {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
        if (overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
        }
        isAlertShowing = false;
    }
    
    overlay.addEventListener('click', closeAlert);
    alert.addEventListener('click', closeAlert);
    
    // Автозакрытие через 3 секунды
    setTimeout(closeAlert, 3000);
}

// Счетчик клиентов
function updateCounter() {
    const clientCount = document.getElementById('clientCount');
    const todayCount = document.getElementById('todayCount');
    
    if (clientCount && todayCount) {
        setInterval(() => {
            let currentClients = parseInt(clientCount.textContent) || 9999;
            let currentToday = parseInt(todayCount.textContent) || 42;
            
            clientCount.textContent = currentClients + Math.floor(Math.random() * 3);
            todayCount.textContent = currentToday + Math.floor(Math.random() * 2);
        }, 5000);
    }
}

// Случайное мерцание элементов
function randomBlink() {
    const elements = document.querySelectorAll('.service-card, .review');
    if (elements.length > 0) {
        setInterval(() => {
            const randomElement = elements[Math.floor(Math.random() * elements.length)];
            randomElement.style.opacity = '0.7';
            setTimeout(() => {
                randomElement.style.opacity = '1';
            }, 300);
        }, 2000);
    }
}

// Функция тряски - элемент для тряски
function randomShake() {
    // Контейнер для всего контента
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'content-wrapper';
    contentWrapper.style.position = 'relative';
    contentWrapper.style.width = '100%';
    contentWrapper.style.minHeight = '100vh';
    
    // Перемещаем все дочерние элементы body в wrapper
    while (document.body.firstChild) {
        contentWrapper.appendChild(document.body.firstChild);
    }
    
    // Добавляем wrapper обратно в body
    document.body.appendChild(contentWrapper);
    
    // Трясем wrapper
    setInterval(() => {
        if (Math.random() > 0.8) {
            contentWrapper.style.transform = 'translateX(3px)';
            setTimeout(() => {
                contentWrapper.style.transform = 'translateX(-3px)';
                setTimeout(() => {
                    contentWrapper.style.transform = 'translateX(0)';
                }, 100);
            }, 100);
        }
    }, 4000);
}

// Эффекты при наведении на кнопки
function addHoverEffects() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(2deg)';
            this.style.background = getRandomColor();
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            setTimeout(() => {
                this.style.background = '';
            }, 500);
        });
        
        // Для мобильных устройств
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(1.05)';
            this.style.background = getRandomColor();
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
            setTimeout(() => {
                this.style.background = '';
            }, 500);
        });
    });
}

// Случайный цвет
function getRandomColor() {
    const colors = ['#ff00ff', '#00ff00', '#0000ff', '#ffff00', '#ff0000'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Попап при клике на кнопки (точно работает)
function setupButtonPopups() {
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Блокируем кнопку на время показа уведомления
            if (isAlertShowing) return;
            
            const messages = [
                "Отлично! Скоро наши специалисты свяжутся с вашим мозгом!",
                "Прекрасный выбор! Готовьте почки!",
                "Обнуление активировано! Не двигайтесь!",
                "Ваша заявка принята! Бежите от себя?",
                "Спасибо! Ваши мысли будут удалены в течение 24 часов!",
                "Поздравляем! Вы сделали первый шаг к безмыслию!",
                "Принято! Наш курьер уже выехал за вашими почками!"
            ];
            
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            showCustomAlert(randomMessage);
        });
    });
}

// Двигающийся текст 
function setupMovingText() {
    // Добавляем классы анимации к элементам
    const titles = document.querySelectorAll('h1, h2, h3');
    titles.forEach(title => {
        title.classList.add('pulse-text');
    });
}

// Случайные анимации для текста
function randomTextAnimations() {
    const animations = ['shake-text', 'float-text', 'pulse-text'];
    const textElements = document.querySelectorAll('h1, h2, h3, p, .service-card, .review');
    
    if (textElements.length > 0) {
        setInterval(() => {
            textElements.forEach(element => {
                if (Math.random() > 0.9) { // 10% шанс
                    // Удаляем предыдущие анимации
                    element.classList.remove(...animations);
                    
                    // Добавляем случайную анимацию
                    const randomAnim = animations[Math.floor(Math.random() * animations.length)];
                    element.classList.add(randomAnim);
                    
                    // Убираем анимацию через 2 секунды
                    setTimeout(() => {
                        element.classList.remove(randomAnim);
                    }, 2000);
                }
            });
        }, 3000);
    }
}

// Оптимизация для мобильных устройств
function optimizeForMobile() {
    // Предотвращаем масштабирование при двойном тапе
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Производительность на мобильных
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
}

// ГЛАВНАЯ ФУНКЦИЯ - запуск когда страница загружена
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Скрипт запущен! Начинаем безумие...');
    
    // Запускаем все функции
    updateCounter();
    randomBlink();
    randomShake(); 
    addHoverEffects();
    setupButtonPopups();
    setupMovingText();
    randomTextAnimations();
    optimizeForMobile();
    
    console.log('✅ Все функции успешно запущены!');
});

// Резервный запуск если DOMContentLoaded не сработал
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function init() {
    updateCounter();
    randomBlink();
    addHoverEffects();
    setupButtonPopups();
}