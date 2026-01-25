// Функция для получения лунки по индексу
function getHole(index) {
    return document.getElementById(`hole${index}`);
}

// Счетчики
let deadCounter = 0;
let lostCounter = 0;

// Элементы для отображения счетчиков
const deadElement = document.getElementById('dead');
const lostElement = document.getElementById('lost');

// Функция для сброса игры
function resetGame(message) {
    if (message) {
        alert(message);
    }
    deadCounter = 0;
    lostCounter = 0;
    deadElement.textContent = deadCounter;
    lostElement.textContent = lostCounter;
}

// Функция обработки клика по лунке
function handleHoleClick(event) {
    const hole = event.target;
    
    // Проверяем, есть ли в лунке крот
    if (hole.classList.contains('hole_has-mole')) {
        // Попадание - убиваем крота
        deadCounter++;
        deadElement.textContent = deadCounter;
        
        // Проверяем победу
        if (deadCounter === 10) {
            resetGame('Поздравляем! Вы победили! Убито 10 кротов!');
            return;
        }
    } else {
        // Промах
        lostCounter++;
        lostElement.textContent = lostCounter;
        
        // Проверяем поражение
        if (lostCounter === 5) {
            resetGame('Игра окончена! У вас 5 промахов!');
            return;
        }
    }
}

// Регистрируем обработчики событий для всех лунок
for (let i = 1; i <= 9; i++) {
    const hole = getHole(i);
    hole.addEventListener('click', handleHoleClick);
}
