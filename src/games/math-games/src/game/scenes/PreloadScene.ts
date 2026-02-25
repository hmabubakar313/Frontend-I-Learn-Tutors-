import { Scene } from "phaser";
import { SceneKeys } from "../utils/constants";
import { AssetKeys, assets } from "../utils/assets";
import { UiScene } from "./math_game/UiScene";
import gamesService from "../services/GamesService";
import { handleApiError } from "../utils/helpers";

export class PreloadScene extends Scene {
	private width!: number;
	private height!: number;
	private imgBg!: Phaser.GameObjects.Image;
	private bgLoader!: Phaser.GameObjects.Rectangle;
	private barLoader!: Phaser.GameObjects.Rectangle;

	constructor() {
		super(SceneKeys.PreloadScene);
	}

	init(): void {
		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);
	}

	preload() {
		this.load.setPath("/assets");

		for (const [key, src] of Object.entries(assets.images)) {
			this.load.image(key, src);
		}

		for (const [key, src] of Object.entries(assets.audios)) {
			this.load.audio(key, src);
		}

		this.initLoader();
	}

	initLoader() {
		const x = this.width / 2;
		const y = this.height * 0.8;
		const w = this.width * 0.5;
		const h = 20;

		this.bgLoader = this.add.rectangle(x, y, w + 4, h + 4).setStrokeStyle(1, 0x708fbe);
		this.barLoader = this.add.rectangle(x, y, w, h, 0x708fbe);
		this.load.on("progress", (progress: number) => {
			this.barLoader.width = w * progress;
		});
		this.load.on("complete", () => {
			this.scene.add(SceneKeys.UiScene, new UiScene());

			gamesService
				.getGameProfile()
				.then((userProfile) => {
					this.bgLoader.destroy();
					this.barLoader.destroy();

					this.game.registry.set("userProfile", userProfile);
					this.scene.start(SceneKeys.GamesScene);
				})
				.catch((err) => {
					console.log(err);
					handleApiError(err);
				});
		});
	}
}
