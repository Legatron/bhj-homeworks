document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('click', function(event) {
        const dropdown = event.target.closest('.dropdown');
        
        // Если кликнули по значению dropdown
        if (event.target.classList.contains('dropdown__value')) {
            const dropdownList = event.target.closest('.dropdown').querySelector('.dropdown__list');
            dropdownList.classList.toggle('dropdown__list_active');
        }
        
        // Если кликнули по элементу списка
        if (event.target.classList.contains('dropdown__link')) {
            event.preventDefault();
            
            const dropdownValue = event.target.closest('.dropdown').querySelector('.dropdown__value');
            const dropdownList = event.target.closest('.dropdown').querySelector('.dropdown__list');
            
            dropdownValue.textContent = event.target.textContent.trim();
            dropdownList.classList.remove('dropdown__list_active');
        }
        
        // Если кликнули вне dropdown, закрываем все списки
        if (!dropdown && event.target !== document) {
            document.querySelectorAll('.dropdown__list').forEach(list => {
                list.classList.remove('dropdown__list_active');
            });
        }
    });
});