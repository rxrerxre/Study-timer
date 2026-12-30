// 1. GRAB HTML ELEMENTS
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeButtons = document.querySelectorAll('.mode-btn');
const customTimeInput = document.getElementById('custom-time');
const setCustomTimeBtn = document.getElementById('set-custom-time');

// 2. TIMER STATE VARIABLES
let selectedMinutes = 20; 
let timeLeft = selectedMinutes * 60; 
let timerInterval = null; 

// 3. UPDATE THE SCREEN DISPLAY
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  timerDisplay.textContent = formattedTime;
  document.title = `${formattedTime} - Study Timer`;
}

// 4. CORE TIMER CONTROLS
function startTimer() {
  if (timerInterval !== null) return;

  // <--- ADDED: Ask for notification permission on click
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }

  timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      pauseTimer();
      triggerNotification(); // <--- ADDED: Replaced alert() with notification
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

// <--- ADDED: Notification helper function
function triggerNotification() {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification('Study Timer', {
      body: 'Time is up! Take a break or start your next session.'
    });
  } else {
    alert('Time is up!'); 
  }
}

// 5. BUTTON EVENT LISTENERS
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// <--- ADDED: Custom time button listener
setCustomTimeBtn.addEventListener('click', () => {
  const customMinutes = Number(customTimeInput.value);

  if (customMinutes > 0) {
    modeButtons.forEach((btn) => btn.classList.remove('active'));
    selectedMinutes = customMinutes;
    resetTimer();
    customTimeInput.value = '';
  }
});

// 6. MODE SWITCHING
modeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    modeButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    selectedMinutes = Number(button.dataset.minutes);
    resetTimer();
  });
});

// 7. INITIALIZE ON PAGE LOAD
updateDisplay();
