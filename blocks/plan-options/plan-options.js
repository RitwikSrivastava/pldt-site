import { moveInstrumentation } from '../../scripts/scripts.js';

const currency = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
  maximumFractionDigits: 2,
});

export default function decorate(block) {
  const rows = [...block.children];
  const offers = rows.map((row) => {
    const cells = [...row.children];
    return {
      row,
      cells,
      speed: Number(cells[0]?.textContent.trim()),
      days: Number(cells[1]?.textContent.trim()),
      price: Number(cells[2]?.textContent.trim()),
      badge: cells[3]?.textContent.trim(),
    };
  });
  if (!offers.length || offers.some(({ speed, days, price }) => !Number.isFinite(speed)
    || !Number.isFinite(days) || !Number.isFinite(price) || speed <= 0
    || !Number.isInteger(days) || days <= 0 || price <= 0)) {
    const error = document.createElement('p');
    error.setAttribute('role', 'alert');
    error.textContent = 'Load options are unavailable. Please check the configured speeds, prices and validity.';
    block.prepend(error);
    // eslint-disable-next-line no-console
    console.error('Invalid authored plan options', block);
    return;
  }

  const speeds = [...new Set(offers.map(({ speed }) => speed))].sort((a, b) => a - b);
  const selection = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = 'Choose your speed';
  selection.append(legend);
  const cards = document.createElement('div');
  cards.className = 'plan-options-cards';
  const status = document.createElement('p');
  status.className = 'plan-options-status';
  status.setAttribute('role', 'status');
  let selected = speeds.includes(100) ? 100 : speeds[0];
  const radioName = `speed-${crypto.randomUUID()}`;

  offers.forEach((offer) => {
    const {
      row, cells, speed, days, price, badge,
    } = offer;
    const card = document.createElement('article');
    card.dataset.speed = speed;
    moveInstrumentation(row, card);
    if (badge) {
      cells[3].className = 'plan-options-badge';
      card.append(cells[3]);
      card.classList.add('featured');
    }
    cells[2].className = 'plan-options-price';
    cells[2].replaceChildren(document.createTextNode(currency.format(price).replace('.00', '')));
    cells[1].className = 'plan-options-validity';
    cells[1].replaceChildren(document.createTextNode(`For ${days} ${days === 1 ? 'day' : 'days'}`));
    cells[0].className = 'plan-options-speed';
    cells[0].replaceChildren(document.createTextNode(`Up to ${speed} Mbps`));
    const daily = document.createElement('p');
    daily.className = 'plan-options-daily';
    daily.textContent = `${currency.format(price / days)} / day`;
    card.append(cells[2], cells[1], cells[0], daily);
    cards.append(card);
  });

  const select = (speed) => {
    selected = speed;
    [...cards.children].forEach((card) => {
      card.hidden = Number(card.dataset.speed) !== selected;
    });
    status.textContent = `Showing ${selected} Mbps load options`;
  };
  speeds.forEach((speed) => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = radioName;
    radio.value = speed;
    radio.checked = speed === selected;
    radio.addEventListener('change', () => select(speed));
    const text = document.createElement('span');
    text.textContent = `${speed} Mbps`;
    label.append(radio, text);
    selection.append(label);
  });
  block.replaceChildren(selection, status, cards);
  select(selected);
}
