function getCurrentTimeFormatted() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}
const auth = JSON.parse(localStorage.getItem('gg_store_auth')) || {
  isLoggedIn: false,
  username: '',
  loginCount: 0,
  loginHistory: []
};
if (auth.loginCount > 0) {
  document.getElementById('prevStatsBox').innerHTML =
    `Өмнө нь нийт <strong>${auth.loginCount} удаа</strong> нэвтэрсэн.<br>Сүүлийн цаг, минут: <strong>${auth.loginHistory[0]}</strong>`;
  if (auth.username) {
    document.getElementById('loginUsername').value = auth.username;
  }
}
document.getElementById('standaloneLoginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('loginUsername').value.trim();
  if (!username) return;
  const nowTime = getCurrentTimeFormatted();
  const updatedAuth = {
    isLoggedIn: true,
    username: username,
    loginCount: auth.loginCount + 1,
    loginHistory: [nowTime, ...auth.loginHistory]
  };
  localStorage.setItem('gg_store_auth', JSON.stringify(updatedAuth));
  window.location.href = 'index.html';
});