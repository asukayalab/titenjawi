export function cardHtml(innerHtml, modifier = '') {
  const className = modifier ? `card card--${modifier}` : 'card';
  return `<div class="${className}">${innerHtml}</div>`;
}
