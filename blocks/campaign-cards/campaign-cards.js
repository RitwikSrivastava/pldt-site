import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  const list = document.createElement(block.closest('.steps') ? 'ol' : 'ul');
  [...block.children].forEach((row) => {
    const item = document.createElement('li');
    moveInstrumentation(row, item);
    [...row.children].forEach((cell) => {
      cell.classList.add(cell.querySelector('picture') ? 'campaign-card-image' : 'campaign-card-text');
      item.append(cell);
    });
    list.append(item);
  });
  block.replaceChildren(list);
}
