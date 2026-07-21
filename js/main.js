function initLetter() {
  const card = document.querySelector('[data-role="card"]');
  const scenes = new SceneManager(document.querySelectorAll('[data-phase]'));
  const celebration = new Celebration(
    document.querySelector('[data-role="celebration"]'),
    CONFIG.celebration
  );
  const music = new MusicPlayer(
    document.querySelector('[data-role="audio"]'),
    document.querySelector('[data-role="music-toggle"]'),
    CONFIG.music
  );
  const dodgeButton = new DodgeButton({
    card,
    wrapper: document.querySelector('[data-role="choice-no"]'),
    teaseSlot: document.querySelector('[data-role="tease-slot"]'),
    yesWrapper: document.querySelector('[data-role="choice-yes"]'),
    settings: CONFIG.dodge
  });

  renderAmbientDecor(document.querySelector('[data-role="ambient"]'), CONFIG.ambient.items);

  document.querySelector('[data-action="start"]').addEventListener('click', () => {
    scenes.show(PHASES.QUESTION);
    music.play();
  });

  document.querySelector('[data-action="say-yes"]').addEventListener('click', () => {
    celebration.show();
    scenes.show(PHASES.YES);
    music.play();
  });

  document.querySelector('[data-action="replay"]').addEventListener('click', () => {
    dodgeButton.reset();
    celebration.clear();
    scenes.show(PHASES.INTRO);
  });

  const noButton = document.querySelector('[data-action="dodge"]');
  ['mouseenter', 'pointerdown', 'click'].forEach((eventName) => {
    noButton.addEventListener(eventName, (event) => dodgeButton.provoke(event));
  });

  scenes.show(PHASES.INTRO);
}

document.addEventListener('DOMContentLoaded', initLetter);
