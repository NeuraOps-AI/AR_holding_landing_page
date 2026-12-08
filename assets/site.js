const themeButton = document.querySelector('.theme-switch');
const preference = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'ar-edition-theme';

function readTheme() {
  try { return localStorage.getItem(themeKey); } catch { return null; }
}

function setTheme(choice) {
  const theme = choice === 'light' || choice === 'dark' ? choice : (preference.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  const next = theme === 'dark' ? 'Light' : 'Dark';
  themeButton.querySelector('.theme-name').textContent = next;
  themeButton.querySelector('.theme-icon').textContent = theme === 'dark' ? '☼' : '◐';
  themeButton.setAttribute('aria-label', 'Switch to ' + next.toLowerCase() + ' theme');
}

setTheme(readTheme());
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  const choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(choice);
  try { localStorage.setItem(themeKey, choice); } catch {}
});
preference.addEventListener('change', () => setTheme(readTheme()));
window.addEventListener('storage', event => {
  if (!event.key || event.key === themeKey) setTheme(readTheme());
});

const menu = document.querySelector('.small-nav');
const menuButton = menu.querySelector('summary');
menu.addEventListener('toggle', () => menuButton.setAttribute('aria-label', menu.open ? 'Close navigation' : 'Open navigation'));
document.addEventListener('click', event => {
  if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menuButton.focus();
  }
});
