const cards = [...document.querySelectorAll('.news-card')];
const filters = [...document.querySelectorAll('.filter-chip')];
const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'Todos';
let searchTerm = '';

function updateCards() {
  let visible = 0;
  cards.forEach((card) => {
    const matchesCategory = activeCategory === 'Todos' || card.dataset.category === activeCategory;
    const matchesSearch = `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(searchTerm);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) visible += 1;
  });
  emptyState.hidden = visible > 0;
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    activeCategory = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle('selected', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    updateCards();
  });
});

document.querySelectorAll('[data-nav-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    const filter = filters.find((button) => button.dataset.filter === link.dataset.navFilter);
    if (filter) filter.click();
    document.querySelector('.main-nav').classList.remove('open');
    document.querySelector('#menu-toggle').setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#search-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const opening = searchForm.hidden;
  searchForm.hidden = !opening;
  button.setAttribute('aria-expanded', String(opening));
  if (opening) searchInput.focus();
});

searchForm.addEventListener('submit', (event) => event.preventDefault());
searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  updateCards();
});

document.querySelector('#menu-toggle').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const opening = !document.querySelector('.main-nav').classList.contains('open');
  document.querySelector('.main-nav').classList.toggle('open', opening);
  button.setAttribute('aria-expanded', String(opening));
});

document.querySelector('#newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-note').textContent = 'Obrigado! A subscrição ficará disponível quando o site ligar a um serviço de email.';
  event.currentTarget.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
const yesterdayLabel = yesterday.toLocaleDateString('pt-MZ', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
});
const dateElement = document.querySelector('#yesterday-date');
if (dateElement) dateElement.textContent = `• ${yesterdayLabel}`;
document.querySelectorAll('.card-date').forEach((element) => {
  element.textContent = `Ontem • ${yesterdayLabel}`;
});
