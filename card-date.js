const dates = document.querySelectorAll('time.card-date');
const timeZone = 'Asia/Dubai';
const displayDate = new Intl.DateTimeFormat('en-GB', {
  timeZone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
});
const isoDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});
let shownDate;

function updateCardDates() {
  const now = new Date();
  const machineDate = isoDate.format(now);
  if (machineDate === shownDate) return;
  shownDate = machineDate;
  const label = displayDate.format(now);
  for (const date of dates) {
    date.dateTime = machineDate;
    date.textContent = label;
    date.hidden = false;
  }
}

updateCardDates();
window.addEventListener('pageshow', updateCardDates);
window.setInterval(updateCardDates, 30_000);
