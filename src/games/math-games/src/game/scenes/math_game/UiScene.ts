import Phaser from "phaser";
import AudioManager from "../classes/AudioManager";
import { SceneKeys } from "../../utils/constants";
import { AssetKeys } from "../../utils/assets";

export class UiScene extends Phaser.Scene {
	private width!: number;
	private height!: number;
	audioManager!: AudioManager;
	private imgLoader!: Phaser.GameObjects.Image;
	private loaderTimer!: Phaser.Time.TimerEvent;

	constructor() {
		super({ key: SceneKeys.UiScene, active: true });
	}

	create() {
		this.width = this.scale.width;
		this.height = this.scale.height;

		this.audioManager = new AudioManager(this, 0, 0);
		this.audioManager.create();
		this.game.registry.set("audioManager", this.audioManager);

		this.imgLoader = this.add.image(this.width / 2, this.height / 2, AssetKeys.loading).setVisible(false);
	}

	showLoader() {
		const totalAngle = 360;
		let angle = 0;
		this.imgLoader.setAngle(angle).setVisible(true);
		this.loaderTimer = this.time.addEvent({
			delay: 200,
			loop: true,
			callback: () => {
				angle += totalAngle / 10;
				this.imgLoader.setAngle(angle);
			},
			callbackScope: this,
		});
	}

	hideLoader() {
		this.imgLoader.setVisible(false);
		this.loaderTimer?.destroy();
	}
}
