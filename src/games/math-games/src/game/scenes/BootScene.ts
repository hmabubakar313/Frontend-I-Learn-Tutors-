import { Scene } from "phaser";
import { AssetKeys, assets } from "../utils/assets";
import { SceneKeys } from "../utils/constants";

export class BootScene extends Scene {
	constructor() {
		super(SceneKeys.BootScene);
	}

	preload() {
		this.load.setPath("/assets");
		this.load.image(AssetKeys.bg_menu, assets.images.bg_menu);

		this.load.font("Lexend", "fonts/Lexend/LexendVariableFontWght.ttf");
	}

	create() {
		this.addGradientOverlay({
			key: "gradientOverlay",
			end: "#3B3636cc",
			start: "#3B36368c",
		});

		this.scene.start(SceneKeys.PreloadScene);
	}

	addGradientOverlay({ start, end, key = "gradient" }: { start: string; end: string; key: string }) {
		const { width, height } = this.scale;

		const rt = this.textures.createCanvas(key, width, height);
		if (rt) {
			const ctx = rt.getContext();

			const gradient = ctx.createLinearGradient(0, 0, 0, height);
			gradient.addColorStop(0, start);
			gradient.addColorStop(1, end);

			ctx.fillStyle = gradient;
			ctx.fillRect(0, 0, width, height);

			rt.refresh();
		}
	}
}
