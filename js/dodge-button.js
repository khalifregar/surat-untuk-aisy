class DodgeButton {
  constructor({ card, wrapper, teaseSlot, yesWrapper, settings }) {
    this.card = card;
    this.wrapper = wrapper;
    this.teaseSlot = teaseSlot;
    this.yesWrapper = yesWrapper;
    this.settings = settings;
    this.dodges = 0;
  }

  provoke(event) {
    event.preventDefault();
    event.stopPropagation();

    this.dodges += 1;
    this.showTease();
    this.moveAway();
    this.growYesButton();
  }

  reset() {
    this.dodges = 0;
    this.teaseSlot.replaceChildren();
    this.wrapper.classList.remove('choice-no--loose');
    this.wrapper.removeAttribute('style');
    this.yesWrapper.style.transform = 'scale(1)';
  }

  showTease() {
    const { teases, hooMinLength, hooMaxLength } = this.settings;
    const length = Math.min(hooMinLength + this.dodges, hooMaxLength);
    const bubble = document.createElement('div');
    bubble.className = 'tease-bubble';
    bubble.textContent = `Hu${'u'.repeat(length)}! ${teases[this.dodges % teases.length]}`;
    this.teaseSlot.replaceChildren(bubble);
  }

  moveAway() {
    const { buttonWidth, buttonHeight, padding } = this.settings;
    const bounds = this.card.getBoundingClientRect();
    const maxLeft = Math.max(padding, bounds.width - buttonWidth - padding);
    const maxTop = Math.max(padding, bounds.height - buttonHeight - padding);

    this.wrapper.classList.add('choice-no--loose');
    this.wrapper.style.left = `${padding + Math.random() * (maxLeft - padding)}px`;
    this.wrapper.style.top = `${padding + Math.random() * (maxTop - padding)}px`;
    this.applyDodgeStyle();
  }

  applyDodgeStyle() {
    const { style, shrinkStep, shrinkMin, fadeStep, fadeUnclickableBelow } = this.settings;

    if (style === DODGE_STYLES.SHRINK) {
      this.wrapper.style.transform = `scale(${Math.max(shrinkMin, 1 - this.dodges * shrinkStep)})`;
      return;
    }

    if (style === DODGE_STYLES.FADE) {
      const opacity = Math.max(0, 1 - this.dodges * fadeStep);
      this.wrapper.style.opacity = opacity;
      this.wrapper.style.pointerEvents = opacity <= fadeUnclickableBelow ? 'none' : '';
    }
  }

  growYesButton() {
    const { yesScaleStep, yesScaleMax } = this.settings;
    const scale = Math.min(1 + this.dodges * yesScaleStep, yesScaleMax);
    this.yesWrapper.style.transform = `scale(${scale})`;
  }
}
