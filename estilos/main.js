// main.js
const darkModeButton = document.querySelector('.change-theme-button');
let isDarkMode = false;

darkModeButton.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  changeTheme();
});

function changeTheme() {
  return (isDarkMode) ? turnOnDarkMode() : turnOffDarkMode();
}

const turnOnDarkMode = () => {
  document.documentElement.style.setProperty('--background', 'var(--background-dark)');
  document.documentElement.style.setProperty('--background-card', 'var(--card-dark)');
  document.documentElement.style.setProperty('--background-items', 'var(--dark-items)');
  document.documentElement.style.setProperty('--text', 'var(--text-light)');
  document.documentElement.style.setProperty('--title', 'var(--title-light)');
  document.body.style.backgroundColor = "var(--background-dark)";
}

const turnOffDarkMode = () => {
  document.documentElement.style.setProperty('--background', '#fff');
  document.documentElement.style.setProperty('--background-card', '#fff');
  document.documentElement.style.setProperty('--background-items', '#d7d2d2');
  document.documentElement.style.setProperty('--text', '#424242');
  document.documentElement.style.setProperty('--title', '#2d2d2d');
  document.body.style.backgroundColor = "#8B786D";
}
