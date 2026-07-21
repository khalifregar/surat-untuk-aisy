function createAmbientItem({ emoji, top, left, size, opacity, duration, delay }) {
  const node = document.createElement('span');
  node.className = 'ambient-item';
  node.textContent = emoji;
  node.style.top = `${top}%`;
  node.style.left = `${left}%`;
  node.style.fontSize = `${size}px`;
  node.style.opacity = opacity;
  node.style.animationDuration = `${duration}s`;
  node.style.animationDelay = `${delay}s`;
  return node;
}

function renderAmbientDecor(container, items) {
  container.replaceChildren(...items.map(createAmbientItem));
}
