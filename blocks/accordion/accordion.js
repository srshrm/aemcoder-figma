export default function decorate(block) {
  const items = [...block.children];
  items.forEach((row) => {
    const label = row.children[0];
    const body = row.children[1];

    row.className = 'accordion-item';

    const button = document.createElement('button');
    button.className = 'accordion-trigger';
    button.setAttribute('aria-expanded', 'false');
    button.innerHTML = `<span class="accordion-title">${label.innerHTML}</span><span class="accordion-icon" aria-hidden="true"></span>`;

    const content = document.createElement('div');
    content.className = 'accordion-content';
    content.setAttribute('aria-hidden', 'true');
    if (body) {
      content.innerHTML = body.innerHTML;
    }

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      content.setAttribute('aria-hidden', String(expanded));
      row.classList.toggle('accordion-item-active');
    });

    row.replaceChildren(button, content);
  });
}
