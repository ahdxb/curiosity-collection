const controls = document.querySelector('.controls');
const query = document.querySelector('#search');
const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.card-grid > li')];
const count = document.querySelector('#count');
const empty = document.querySelector('#empty');

function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

const index = cards.map((card) => [card, normalize(card.dataset.search)]);
let group = 'all';

function update() {
  const input = normalize(query.value).trim();
  const terms = input.split(/\s+/).filter(Boolean);
  const number = /^\d{1,3}$/.test(input) ? input.padStart(2, '0') : null;
  let visible = 0;
  for (const [card, searchable] of index) {
    const matchesGroup = group === 'all' || card.dataset.group === group
      || (group === 'draft' && card.dataset.draft === 'true');
    const matchesQuery = number ? card.dataset.number === number : terms.every((term) => searchable.includes(term));
    card.hidden = !(matchesGroup && matchesQuery);
    if (!card.hidden) visible++;
  }
  count.textContent = visible === cards.length ? `${cards.length} cards` : `${visible} of ${cards.length} cards`;
  empty.hidden = visible > 0;
}

for (const button of filters) {
  button.addEventListener('click', () => {
    group = button.dataset.filter;
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    update();
  });
}
query.addEventListener('input', update);
document.querySelector('.review-link a')?.addEventListener('click', () => {
  query.value = '';
  filters.find(button => button.dataset.filter === 'draft').click();
});
controls.hidden = false;
