class MusicPlayer {
  constructor(audio, button, settings) {
    this.audio = audio;
    this.button = button;
    this.settings = settings;

    this.audio.src = settings.src;
    this.audio.loop = true;
    this.audio.volume = settings.volume;

    this.audio.addEventListener('play', () => this.syncIcon());
    this.audio.addEventListener('pause', () => this.syncIcon());
    this.button.addEventListener('click', () => this.toggle());
    this.syncIcon();
  }

  play() {
    this.audio.play().catch(() => {});
  }

  toggle() {
    if (this.audio.paused) {
      this.play();
    } else {
      this.audio.pause();
    }
  }

  syncIcon() {
    this.button.textContent = this.audio.paused
      ? this.settings.iconPaused
      : this.settings.iconPlaying;
  }
}
