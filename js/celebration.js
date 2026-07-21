class Celebration {
  constructor(container, settings) {
    this.container = container;
    this.settings = settings;
  }

  show() {
    this.container.replaceChildren(
      ...times(this.settings.petals.count, () => this.createPetal()),
      ...times(this.settings.confetti.count, () => this.createConfetti()),
      ...times(this.settings.hearts.count, () => this.createHeart())
    );
  }

  clear() {
    this.container.replaceChildren();
  }

  createPetal() {
    const { emojis, left, size, duration, delay, sway } = this.settings.petals;
    const node = document.createElement('div');
    node.className = 'petal';
    node.textContent = randomFrom(emojis);
    node.style.left = `${randomInRange(left)}%`;
    node.style.fontSize = `${randomInRange(size)}px`;
    node.style.setProperty('--sway', `${randomInRange(sway)}px`);
    node.style.animationDuration = `${randomInRange(duration)}s`;
    node.style.animationDelay = `${randomInRange(delay)}s`;
    return node;
  }

  createConfetti() {
    const { colors, left, size, heightRatio, duration, delay, rotation } = this.settings.confetti;
    const width = randomInRange(size);
    const node = document.createElement('div');
    node.className = 'confetti';
    node.style.left = `${randomInRange(left)}%`;
    node.style.width = `${width}px`;
    node.style.height = `${width * heightRatio}px`;
    node.style.background = randomFrom(colors);
    node.style.transform = `rotate(${randomInRange(rotation)}deg)`;
    node.style.animationDuration = `${randomInRange(duration)}s`;
    node.style.animationDelay = `${randomInRange(delay)}s`;
    return node;
  }

  createHeart() {
    const { emojis, left, size, duration, delay } = this.settings.hearts;
    const node = document.createElement('div');
    node.className = 'heart';
    node.textContent = randomFrom(emojis);
    node.style.left = `${randomInRange(left)}%`;
    node.style.fontSize = `${randomInRange(size)}px`;
    node.style.animationDuration = `${randomInRange(duration)}s`;
    node.style.animationDelay = `${randomInRange(delay)}s`;
    return node;
  }
}
