class Game {
  constructor(container) {
    this.container = container;
    this.wordElement = container.querySelector('.word');
    this.winsElement = container.querySelector('.status__wins');
    this.lossElement = container.querySelector('.status__loss');
    this.timerBar = container.querySelector('.timer-bar');
    this.timerValue = container.querySelector('.timer-value');
    this.timerContainer = container.querySelector('.timer-container');
    
    // Мультиязычные слова
    this.words = [
      'hello', 'world', 'javascript', 'programming', 'computer',
      'привет', 'мир', 'программирование', 'компьютер', 'клавиатура',
      'я love javascript', 'code код', 'web веб', 'developer разработчик',
      'software обеспечение', 'netology нетология', 'learning обучение',
      'internet интернет', 'technology технология', 'digital цифровой'
    ];
    
    this.reset();
    this.registerEvents();
  }

  reset() {
    this.setNewWord();
    this.winsElement.textContent = 0;
    this.lossElement.textContent = 0;
    this.clearTimer();
    // Запускаем таймер для первого слова
    this.startTimer(this.currentWordLength);
  }

  registerEvents() {
    document.addEventListener('keydown', (event) => {
      // Игнорируем специальные клавиши (Ctrl, Alt, Shift, CapsLock и т.д.)
      if (event.key.length > 1 && event.key !== ' ') {
        // Разрешаем только пробел из длинных клавиш
        if (event.key !== ' ') {
          return;
        }
      }
      
      // Для предотвращения стандартного поведения (например, скролла пробелом)
      event.preventDefault();
      
      let pressedKey;
      
      // Обработка пробела
      if (event.key === ' ') {
        pressedKey = ' ';
      } else {
        // Получаем нажатую клавишу как есть
        pressedKey = event.key.toLowerCase();
      }
      
      // Проверяем, есть ли текущий символ
      if (!this.currentSymbol) {
        return;
      }
      
      // Получаем текущий символ из игры
      const currentSymbol = this.currentSymbol.textContent.toLowerCase();
      
      // Сравниваем символы
      if (pressedKey === currentSymbol) {
        this.success();
      } else {
        this.fail();
      }
    });
  }

  success() {
    this.currentSymbol.classList.remove('symbol_current');
    this.currentSymbol.classList.add('symbol_correct');
    this.currentSymbol = this.currentSymbol.nextElementSibling;

    if (this.currentSymbol !== null) {
      this.currentSymbol.classList.add('symbol_current');
      return;
    }

    if (++this.winsElement.textContent === 10) {
      this.clearTimer();
      alert('Победа! Вы набрали 10 правильных слов!');
      this.reset();
      return;
    }
    
    this.clearTimer();
    this.setNewWord();
  }

  fail() {
    this.wordElement.classList.add('word_incorrect');
    
    setTimeout(() => {
      this.wordElement.classList.remove('word_incorrect');
    }, 500);

    if (++this.lossElement.textContent === 3) {
      this.clearTimer();
      alert('Вы проиграли! Допущено 3 ошибки.');
      this.reset();
      return;
    }
    
    this.clearTimer();
    this.setNewWord();
  }

  setNewWord() {
    const word = this.getWord();
    this.renderWord(word);
    // Сохраняем длину слова для таймера
    this.currentWordLength = word.length;
    // Запускаем таймер после рендеринга слова
    this.startTimer(word.length);
  }

  getWord() {
    const index = Math.floor(Math.random() * this.words.length);
    return this.words[index];
  }

  renderWord(word) {
    // Очищаем предыдущее слово
    this.wordElement.innerHTML = '';
    
    // Разбиваем строку на массив символов, учитывая суррогатные пары
    const symbols = Array.from(word);
    
    symbols.forEach((symbol, index) => {
      const span = document.createElement('span');
      span.classList.add('symbol');
      
      // Первый символ делаем текущим
      if (index === 0) {
        span.classList.add('symbol_current');
        this.currentSymbol = span;
      }
      
      span.textContent = symbol;
      this.wordElement.appendChild(span);
    });
  }

  startTimer(wordLength) {
    this.clearTimer();
    
    // Время = количество символов в секундах
    this.timeLeft = wordLength;
    this.totalTime = wordLength;
    this.updateTimerDisplay();
    
    // Создаем интервал для обратного отсчета
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();
      
      if (this.timeLeft <= 0) {
        this.timeout();
      }
    }, 1000);
  }

  updateTimerDisplay() {
    if (!this.timerValue || !this.timerBar) {
      return;
    }
    
    // Обновляем текстовое значение
    this.timerValue.textContent = this.timeLeft;
    
    // Обновляем прогресс-бар
    const progress = (this.timeLeft / this.totalTime) * 100;
    this.timerBar.style.width = `${progress}%`;
    
    // Меняем цвет в зависимости от оставшегося времени
    this.timerValue.classList.remove('warning', 'danger');
    
    if (this.timeLeft <= this.totalTime * 0.3) {
      this.timerValue.classList.add('danger');
      this.timerBar.style.backgroundColor = '#f44336';
    } else if (this.timeLeft <= this.totalTime * 0.5) {
      this.timerValue.classList.add('warning');
      this.timerBar.style.backgroundColor = '#ff9800';
    } else {
      this.timerBar.style.backgroundColor = '#4CAF50';
    }
  }

  timeout() {
    this.clearTimer();
    alert(`Время вышло! Вы не успели ввести слово.`);
    this.fail();
  }

  clearTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }
}

// Инициализация игры
document.addEventListener('DOMContentLoaded', () => {
  new Game(document.getElementById('game'));
});