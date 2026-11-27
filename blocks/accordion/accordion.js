import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  [...block.children].forEach((row, index) => {
    const [question, answer] = [...row.children];
    if (!question || !answer) return;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    moveInstrumentation(row, details);
    moveInstrumentation(question, summary);
    summary.append(...question.childNodes);
    answer.classList.add('accordion-answer');
    details.append(summary, answer);
    details.open = index === 0;
    row.replaceWith(details);
  });
}
