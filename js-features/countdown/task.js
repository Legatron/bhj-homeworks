document.addEventListener('DOMContentLoaded', function() {
    const timerElement = document.getElementById('timer');
    let totalSeconds = parseInt(timerElement.textContent);
    
    function formatTime(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    
    function updateTimerDisplay() {
         timerElement.innerHTML = formatTime(totalSeconds);
}
    
    updateTimerDisplay();
    
    const countdown = setInterval(function() {
        totalSeconds--;
        
        if (totalSeconds <= 0) {
            clearInterval(countdown);
            alert('Вы победили в конкурсе!');
            
            // Запуск загрузки файла:
            downloadFile();

        } else {
            updateTimerDisplay();
        }
    }, 1000);
    
    
    
    // Использование window.location (перенаправление)
    function downloadFile() {
        setTimeout(() => {
            // Перенаправляем на URL, который браузер не сможет открыть напрямую
            window.location.href = './img/allOK.bin';
        }, 500);
    }
    
});