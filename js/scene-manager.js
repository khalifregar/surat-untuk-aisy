class SceneManager {
  constructor(scenes) {
    this.scenes = Array.from(scenes);
  }

  show(phase) {
    this.scenes.forEach((scene) => {
      scene.hidden = scene.dataset.phase !== phase;
    });
  }
}
