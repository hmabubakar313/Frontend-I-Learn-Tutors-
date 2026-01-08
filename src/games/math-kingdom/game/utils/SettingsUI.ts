import Phaser from "phaser";
import AudioManager from "./AudioManager";

export default class UIScene extends Phaser.Scene {
	soundBtn!: Phaser.GameObjects.Image;
	audioManager!: AudioManager;

	constructor() {
		super("UIScene");
	}

	create() {
		this.audioManager = new AudioManager(this, 0, 0);

		const soundFrame = this.audioManager.sfxVolume > 0 ? "sound-on" : "sound-off";

		this.soundBtn = this.add.image(this.scale.width - 10, 20, soundFrame).setInteractive({ tintEffect: true });

		this.soundBtn.on("pointerup", this.toggleSoundVolume, this);
	}

	toggleSoundVolume() {
		if (this.audioManager.sfxVolume > 0) {
			this.audioManager.updateSfxVolume(0);
		} else {
			this.audioManager.updateSfxVolume(1);
		}
		const soundFrame = this.audioManager.sfxVolume > 0 ? "sound-hi" : "sound-off";
		this.soundBtn.setTexture(soundFrame);
	}
}
