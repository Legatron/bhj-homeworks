document.addEventListener('DOMContentLoaded', function() {
    // Используем делегирование событий для всей страницы
    document.addEventListener('click', function(event) {
        // Проверяем, был ли клик по элементу с классом tab
        if (event.target.classList.contains('tab')) {
            const clickedTab = event.target;
            const tabNavigation = clickedTab.closest('.tab__navigation');
            const container = tabNavigation.closest('.tabs');
            
            // Если не нашли контейнер, выходим
            if (!container) return;
            
            // Находим все вкладки и содержимое в пределах этого контейнера
            const tabs = tabNavigation.querySelectorAll('.tab');
            const tabContents = container.querySelectorAll('.tab__content');
            
            // Находим индекс кликнутой вкладки
            const tabsArray = Array.from(tabs);
            const tabIndex = tabsArray.indexOf(clickedTab);
            
            // Если вкладка уже активна, ничего не делаем
            if (clickedTab.classList.contains('tab_active')) return;
            
            // Удаляем активный класс со всех вкладок и содержимого
            tabs.forEach(tab => tab.classList.remove('tab_active'));
            tabContents.forEach(content => content.classList.remove('tab__content_active'));
            
            // Добавляем активный класс кликнутой вкладке и соответствующему содержимому
            clickedTab.classList.add('tab_active');
            if (tabContents[tabIndex]) {
                tabContents[tabIndex].classList.add('tab__content_active');
            }
        }
    });
});