// Получаем ссылки на DOM элементы
const cookie = document.getElementById('cookie');
const clickCounter = document.getElementById('clicker__counter');

// Создаем элемент для отображения скорости кликов
const speedContainer = document.createElement('div');
speedContainer.classList.add('clicker__speed');
speedContainer.innerHTML = 'Скорость клика: <span id="clicker__speed-value">0</span> кликов/сек';
document.querySelector('.clicker__status').appendChild(speedContainer);

const speedValue = document.getElementById('clicker__speed-value');

// Переменные для расчета скорости кликов
let lastClickTime = null;
let currentSpeed = 0;
let clickHistory = []; // Массив для хранения времени последних кликов
const maxHistorySize = 10; // Максимальное количество сохраненных значений для усреднения

// Функция для расчета средней скорости кликов
function calculateAverageSpeed() {
    const now = new Date();
    
    if (clickHistory.length > 0) {
        // Вычисляем среднюю скорость на основе последних кликов
        const recentClicks = clickHistory.slice(-maxHistorySize);
        const totalTime = now - clickHistory[0];
        
        if (totalTime > 0 && recentClicks.length > 1) {
            // Средняя скорость = количество кликов / общее время в секундах
            currentSpeed = (recentClicks.length - 1) / (totalTime / 1000);
        } else if (lastClickTime) {
            // Если у нас только один клик в истории, используем простой расчет
            const timeDiff = (now - lastClickTime) / 1000;
            if (timeDiff > 0) {
                currentSpeed = 1 / timeDiff;
            }
        }
    }
    
    // Сохраняем время текущего клика в историю
    clickHistory.push(now);
    
    // Ограничиваем размер истории
    if (clickHistory.length > maxHistorySize) {
        clickHistory.shift(); // Удаляем самый старый элемент
    }
    
    // Обновляем время последнего клика
    lastClickTime = now;
    
    // Возвращаем скорость, округленную до 2 знаков после запятой
    return currentSpeed.toFixed(2);
}

// Обработчик клика по печеньке
cookie.onclick = function() {
    // Увеличиваем счетчик кликов
    let clicks = parseInt(clickCounter.textContent);
    clicks++;
    clickCounter.textContent = clicks;
    
    // Рассчитываем и обновляем скорость кликов
    const speed = calculateAverageSpeed();
    speedValue.textContent = speed;
    
    // Анимация изменения размера печеньки
    cookie.style.transition = 'all 0.1s ease';
    
    // Чередуем размер печеньки
    if (cookie.style.width !== '180px' && !cookie.classList.contains('small')) {
        // Уменьшаем печеньку
        cookie.style.width = '180px';
        cookie.style.height = '180px';
        cookie.classList.add('small');
    } else {
        // Возвращаем исходный размер
        cookie.style.width = '200px';
        cookie.style.height = '200px';
        cookie.classList.remove('small');
    }
    
    // Добавляем эффект "пульсации" при клике
    cookie.style.transform = 'scale(1.1)';
    setTimeout(() => {
        cookie.style.transform = 'scale(1)';
    }, 100);
};

// Инициализация начального состояния
cookie.style.width = '200px';
cookie.style.height = '200px';
