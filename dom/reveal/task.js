// Функция для проверки, виден ли элемент в окне браузера
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    // Элемент считается видимым, если его верхняя граница находится выше или на уровне нижней границы окна,
    // а нижняя граница - ниже или на уровне верхней границы окна.
    return rect.top <= window.innerHeight && rect.bottom >= 0;
}

// Функция, которая будет вызываться при прокрутке
function handleScroll() {
    // Находим все элементы с классом 'reveal'
    const reveals = document.querySelectorAll('.reveal');

    // Перебираем каждый найденный элемент
    for (let reveal of reveals) {
        // Проверяем, находится ли элемент в видимой области
        if (isElementInViewport(reveal)) {
            // Если да, добавляем класс 'reveal_active'
            reveal.classList.add('reveal_active');
        } else {
            // Если нет, удаляем класс 'reveal_active' (чтобы элемент снова исчезал, когда выходит из области видимости)
            reveal.classList.remove('reveal_active');
        }
    }
}

// Вешаем обработчик события прокрутки на окно браузера
window.addEventListener('scroll', handleScroll);

// Также желательно вызвать обработчик один раз сразу после загрузки страницы,
// чтобы элементы, которые уже видны, отобразились без необходимости прокручивать.
handleScroll();
