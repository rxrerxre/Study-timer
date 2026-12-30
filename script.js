
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeButtons = document.querySelectorAll('.mode-btn');
const customTimeInput = document.getElementById('custom-time');
const setCustomTimeBtn = document.getElementById('set-custom-time');

let selectedMinutes = 20; 
let timeLeft = selectedMinutes * 60; 
let timerInterval = null; 


function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  timerDisplay.textContent = formattedTime;
  document.title = `${formattedTime} - Study Timer`;
}

function startTimer() {
  if (timerInterval !== null) return;

  
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      pauseTimer();
      triggerNotification(); 
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  timeLeft = selectedMinutes * 60;
  updateDisplay();
}


function triggerNotification() {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Study Timer', {
      body: 'Time is up! Take a break or start your next session.'
    });
  } else {
    alert('Time is up!'); 
  }
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);


setCustomTimeBtn.addEventListener('click', () => {
  const customMinutes = Number(customTimeInput.value);

  if (customMinutes > 0) {
    modeButtons.forEach((btn) => btn.classList.remove('active'));
    selectedMinutes = customMinutes;
    resetTimer();
    customTimeInput.value = '';
  }
});


modeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    modeButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    selectedMinutes = Number(button.dataset.minutes);
    resetTimer();
  });
});


updateDisplay();
