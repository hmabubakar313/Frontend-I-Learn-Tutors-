import { Scene } from "phaser";

export class BootScene extends Scene {
  constructor() {
    super("BootScene");
  }

  preload() {
    this.load.setPath("/games/math-kingdom/assets");
    this.load.image("kingdom", "images/kingdom.png");
  }

  create() {
    this.scene.start("PreloaderScene");
  }
}
