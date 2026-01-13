// Инициализация Telegram Web App
const WebApp = window.Telegram.WebApp;
WebApp.ready();

// Переменные игры
let score = 0;
let timeLeft = 30;
let secretNumber = Math.floor(Math.random() * 10) + 1;

// Элементы DOM
const scoreElement = document.getElementById('score');
const timerElement = document.getElementById('timer');
const guessInput = document.getElementById('guess');
const checkBtn = document.getElementById('checkBtn');
const messageElement = document.getElementById('message');

// Функция запуска таймера
function startTimer() {
  const interval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(interval);
      checkBtn.disabled = true;
      guessInput.disabled = true;
      messageElement.textContent = 'Время вышло! Игра окончена.';
      WebApp.sendData(JSON.stringify({ score: score, status: 'game_over' }));
    }
  }, 1000);
}

// Проверка ввода
function checkGuess() {
  const userGuess = parseInt(guessInput.value);

  if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
    messageElement.textContent = 'Введите число от 1 до 10!';
    return;
  }

  if (userGuess === secretNumber) {
    score++;
    scoreElement.textContent = score;
    messageElement.textContent = 'Правильно! Вы угадали!';
    secretNumber = Math.floor(Math.random() * 10) + 1; // Новое число
    guessInput.value = '';
  } else if (userGuess < secretNumber) {
    messageElement.textContent = 'Слишком мало! Попробуйте ещё.';
  } else {
    messageElement.textContent = 'Слишком много! Попробуйте ещё.';
  }

  // Запуск таймера при первом клике
  if (timeLeft === 30) {
    startTimer();
  }
}

// Обработчик клика
checkBtn.addEventListener('click', checkGuess);

// Сохранение счёта в localStorage (опционально)
window.addEventListener('beforeunload', () => {
  localStorage.setItem('score', score);
});

// Восстановление счёта при загрузке
window.addEventListener('load', () => {
  if (localStorage.getItem('score')) {
    score = parseInt(localStorage.getItem('score'));
    scoreElement.textContent = score;
  }
});
