 // Находим все ротаторы на странице
    const rotators = document.querySelectorAll('.rotator');
    
    // Для каждого ротатора запускаем свою логику
    rotators.forEach(rotator => {
        startRotator(rotator);
    });
});

function startRotator(rotator) {
    // Находим все элементы ротатора
    const cases = rotator.querySelectorAll('.rotator__case');
    if (cases.length === 0) return;
    
    // Находим активный элемент
    let activeIndex = 0;
    cases.forEach((caseEl, index) => {
        if (caseEl.classList.contains('rotator__case_active')) {
            activeIndex = index;
        }
    });
    
    // Применяем начальные настройки для первого активного элемента
    const firstActive = cases[activeIndex];
    if (firstActive.dataset.color) {
        firstActive.style.color = firstActive.dataset.color;
    }
    
    // Функция для переключения на следующий слайд
    function rotate() {
        // Получаем текущий активный элемент
        const currentActive = cases[activeIndex];
        
        // Убираем активный класс у текущего элемента
        currentActive.classList.remove('rotator__case_active');
        
        // Сбрасываем цвет текущего элемента (чтобы не мешал следующему)
        currentActive.style.color = '';
        
        // Вычисляем индекс следующего элемента
        activeIndex = (activeIndex + 1) % cases.length;
        
        // Получаем следующий элемент
        const nextActive = cases[activeIndex];
        
        // Добавляем активный класс следующему элементу
        nextActive.classList.add('rotator__case_active');
        
        // Применяем цвет текста, если указан в data-атрибуте
        if (nextActive.dataset.color) {
            nextActive.style.color = nextActive.dataset.color;
        }
        
        // Получаем скорость для следующего слайда
        let speed = 1000; // скорость по умолчанию
        
        if (nextActive.dataset.speed) {
            speed = parseInt(nextActive.dataset.speed);
            // Проверяем, что скорость положительное число
            if (isNaN(speed) || speed <= 0) {
                speed = 1000;
            }
        }
        
        // Запускаем следующий таймер с новой скоростью
        setTimeout(rotate, speed);
    }
    
    // Получаем скорость для первого переключения
    let firstSpeed = 1000;
    if (firstActive.dataset.speed) {
        firstSpeed = parseInt(firstActive.dataset.speed);
        if (isNaN(firstSpeed) || firstSpeed <= 0) {
            firstSpeed = 1000;
        }
    }
    
    // Запускаем первый таймер
    setTimeout(rotate, firstSpeed);
}
