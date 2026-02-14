function changeFontSize() {
  const book = document.getElementById('book');
  const fontSizeControls = document.querySelector('.book__control_font-size');
  
  if (!fontSizeControls) return;
  
  fontSizeControls.addEventListener('click', function(event) {
    event.preventDefault();
    
    const clickedElement = event.target.closest('.font-size');
    if (!clickedElement) return;
    
    // Убираем активный класс у всех элементов управления размером
    const allFontSizes = this.querySelectorAll('.font-size');
    allFontSizes.forEach(item => item.classList.remove('font-size_active'));
    
    // Добавляем активный класс нажатому элементу
    clickedElement.classList.add('font-size_active');
    
    // Удаляем все классы размера шрифта у книги
    book.classList.remove('book_fs-small', 'book_fs-big');
    
    // Добавляем соответствующий класс в зависимости от data-size
    const size = clickedElement.dataset.size;
    if (size === 'small') {
      book.classList.add('book_fs-small');
    } else if (size === 'big') {
      book.classList.add('book_fs-big');
    }
    // Если data-size нет (средний размер), классы не добавляются
  });
}

function changeTextColor() {
  const book = document.getElementById('book');
  const colorControls = document.querySelector('.book__control_color');
  
  if (!colorControls) return;
  
  colorControls.addEventListener('click', function(event) {
    event.preventDefault();
    
    const clickedElement = event.target.closest('.color');
    if (!clickedElement) return;
    
    // Убираем активный класс у всех элементов управления цветом текста
    const allColorElements = this.querySelectorAll('.color');
    allColorElements.forEach(item => item.classList.remove('color_active'));
    
    // Добавляем активный класс нажатому элементу
    clickedElement.classList.add('color_active');
    
    // Удаляем все классы цвета текста у книги
    book.classList.remove('book_color-gray', 'book_color-whitesmoke', 'book_color-black');
    
    // Добавляем соответствующий класс в зависимости от data-text-color
    const textColor = clickedElement.dataset.textColor;
    if (textColor) {
      book.classList.add(`book_color-${textColor}`);
    }
  });
}

function changeBgColor() {
  const book = document.getElementById('book');
  const bgControls = document.querySelector('.book__control_background');
  
  if (!bgControls) return;
  
  bgControls.addEventListener('click', function(event) {
    event.preventDefault();
    
    const clickedElement = event.target.closest('.color');
    if (!clickedElement) return;
    
    // Убираем активный класс у всех элементов управления фоном
    const allBgElements = this.querySelectorAll('.color');
    allBgElements.forEach(item => item.classList.remove('color_active'));
    
    // Добавляем активный класс нажатому элементу
    clickedElement.classList.add('color_active');
    
    // Удаляем все классы фона у книги
    book.classList.remove('book_bg-gray', 'book_bg-black', 'book_bg-white');
    
    // Добавляем соответствующий класс в зависимости от data-bg-color
    const bgColor = clickedElement.dataset.bgColor;
    if (bgColor) {
      book.classList.add(`book_bg-${bgColor}`);
    }
  });
}

// Инициализация всех функций
document.addEventListener('DOMContentLoaded', function() {
  changeFontSize();
  changeTextColor();
  changeBgColor();
});
