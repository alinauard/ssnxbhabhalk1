// Получаем элементы
const testButton = document.getElementById('test-button');
const progressBar = document.getElementById('progress-bar');
const firstScreen = document.getElementById('first-screen');
const secondScreen = document.getElementById('second-screen');

// Обработчик для кнопки теста
testButton.addEventListener('mousedown', () => {
    // Начинаем заполнять прогресс бар
    progressBar.style.width = '100%';
});

// Когда прогресс-бар заполнился, переходим ко второму экрану
progressBar.addEventListener('transitionend', () => {
    firstScreen.style.display = 'none';
    secondScreen.style.display = 'block';
});
