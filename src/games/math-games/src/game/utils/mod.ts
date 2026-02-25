import RexUIPlugin from "phaser3-rex-plugins/templates/ui/ui-plugin.js";
import type AudioManager from "../scenes/classes/AudioManager";

declare module "phaser" {
	interface Scene {
		rexUI: RexUIPlugin;
	}
}

declare global {
	interface String {
		capitalize(): string;
	}
}

Object.defineProperty(String.prototype, "capitalize", {
	value: function () {
		return this.charAt(0).toUpperCase() + this.slice(1);
	},
	enumerable: false,
});

const originalSetInteractive = Phaser.GameObjects.GameObject.prototype.setInteractive;

Phaser.GameObjects.GameObject.prototype.setInteractive = function (shape, callback, dropZone) {
	let pointerEffect = null;
	if (typeof shape === "object" && shape.pointerEffect) {
		pointerEffect = typeof shape.pointerEffect === "number" ? shape.pointerEffect : 0xdddddd;
	}
	const result = originalSetInteractive.call(this, shape, callback, dropZone);
	if (pointerEffect && (this instanceof Phaser.GameObjects.Image || this instanceof Phaser.GameObjects.Sprite)) {
		this.on("pointerover", () => (this as any).setTint(pointerEffect));
		this.on("pointerout", () => (this as any).clearTint());
		this.on("pointerup", () => {
			(this as any).clearTint();
			const audioManager = this.scene.game.registry.get("audioManager") as AudioManager;
			if (audioManager) {
				audioManager.playSfx("click_sound");
			}
		});
	}
	return result;
};

export {};
