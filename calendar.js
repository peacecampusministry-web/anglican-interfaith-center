const events = [
  { year: 2026, month: 10, day: 14, id: 'thanksgiving', title: 'Thanksgiving Dialogue Gathering' },
  { year: 2026, month: 11, day: 12, id: 'christmas-dinner', title: 'Anglican Interfaith Christmas Dinner' },
  { year: 2027, month: 0, day: 9, id: 'coffee', title: 'Coffee With Christians' },
  { year: 2027, month: 1, day: 6, id: 'marriage-family', title: 'Marriage & Family Across Faiths' },
  { year: 2027, month: 3, day: 3, id: 'spring-observances', title: 'World Religion Holidays: Spring Observances Forum' },
  { year: 2027, month: 4, day: 1, id: 'pentecost', title: 'International Gathering for Pentecost' }
];
function selectedEvent() {
  return events.find(event => '#' + event.id === location.hash);
}
const today = new Date();
today.setHours(0, 0, 0, 0);
const initial = selectedEvent() || events.find(e => new Date(e.year, e.month, e.day) >= today);
let month = initial ? new Date(initial.year, initial.month, 1) : new Date(today.getFullYear(), today.getMonth(), 1);
const grid = document.querySelector('#calendar-grid');
const title = document.querySelector('#month');
const monthStatus = document.querySelector('#month-status');

function render() {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const monthEvents = events.filter(event => event.year === year && event.month === monthIndex);
  const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  title.textContent = monthLabel;
  const firstWeekday = month.getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const body = grid.tBodies[0];
  body.replaceChildren();

  for (let offset = 0; offset < firstWeekday + days; offset += 7) {
    const row = body.insertRow();
    for (let weekday = 0; weekday < 7; weekday += 1) {
      const cell = row.insertCell();
      const day = offset + weekday - firstWeekday + 1;
      if (day < 1 || day > days) continue;
      const event = monthEvents.find(item => item.day === day);
      if (event) {
        const link = document.createElement('a');
        link.href = '#' + event.id;
        link.className = 'calendar-event-day';
        link.textContent = String(day);
        link.setAttribute('aria-label', `${monthLabel}, day ${day}: ${event.title}`);
        cell.append(link);
      } else {
        cell.textContent = String(day);
      }
    }
  }
  monthStatus.textContent = monthEvents.length ? 'One scheduled event this month.' : 'No events are listed for this month.';
}

for (const [id, step] of [['previous', -1], ['next', 1]]) {
  document.getElementById(id).addEventListener('click', () => {
    month = new Date(month.getFullYear(), month.getMonth() + step, 1);
    render();
  });
}
render();
grid.hidden = false;
document.querySelector('#month-controls').hidden = false;

window.addEventListener('hashchange', () => {
  const target = selectedEvent();
  if (target) {
    month = new Date(target.year, target.month, 1);
    render();
  }
});
