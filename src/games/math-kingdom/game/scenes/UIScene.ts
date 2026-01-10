import Phaser from "phaser";
import AudioManager from "../utils/AudioManager";

export default class UIScene extends Phaser.Scene {
  soundBtn!: Phaser.GameObjects.Image;
  audioManager!: AudioManager;

  constructor() {
    super({ key: "UIScene", active: true });
  }

  preload() {
    this.load.setPath("/games/math-kingdom/assets");
    this.load.image("sound-on", "buttons/sound-on.png");
    this.load.image("sound-off", "buttons/sound-off.png");
    // Load audio
    this.load.audio("game_music", "audios/music/harvest-symphony.mp3");
    this.load.audio("click_sound", "audios/sfx/button-click.mp3");
  }

  create() {
    this.audioManager = new AudioManager(this, 0, 0);
    this.audioManager.create();

    const soundTexture =
      this.audioManager.sfxVolume > 0 ? "sound-on" : "sound-off";

    this.soundBtn = this.add
      .image(this.scale.width - 10, 10, soundTexture)
      .setScale(0.3)
      .setOrigin(1, 0)
      .setInteractive({ cursor: "pointer", tintEffect: true });

    this.soundBtn.on("pointerup", this.toggleSoundVolume, this);
  }

  toggleSoundVolume() {
    if (this.audioManager.sfxVolume > 0) {
      this.audioManager.updateSfxVolume(0);
      this.audioManager.updateMusicVolume(0);
    } else {
      this.audioManager.updateSfxVolume(1);
      this.audioManager.updateMusicVolume(1);
      this.audioManager.playSfx("click_sound");
    }
    const soundTexture =
      this.audioManager.sfxVolume > 0 ? "sound-on" : "sound-off";
    this.soundBtn.setTexture(soundTexture);
  }
}
