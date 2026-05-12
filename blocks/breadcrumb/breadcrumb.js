export default function decorate(block) {
  const items = [...block.children];
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Breadcrumb');
  const ol = document.createElement('ol');

  items.forEach((row, i) => {
    const li = document.createElement('li');
    const link = row.querySelector('a');
    const text = row.textContent.trim();

    if (link) {
      li.append(link);
    } else {
      const span = document.createElement('span');
      span.setAttribute('aria-current', 'page');
      span.textContent = text;
      li.append(span);
    }

    if (i < items.length - 1) {
      const separator = document.createElement('span');
      separator.className = 'breadcrumb-separator';
      separator.setAttribute('aria-hidden', 'true');
      separator.textContent = '▸';
      li.append(separator);
    }

    ol.append(li);
  });

  nav.append(ol);
  block.replaceChildren(nav);
}
