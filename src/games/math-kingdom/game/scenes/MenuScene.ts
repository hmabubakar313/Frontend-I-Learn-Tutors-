import { Scene } from "phaser";

export class MenuScene extends Scene {
  home: Phaser.GameObjects.Image;
  playBtn: Phaser.GameObjects.Image;
  width: number;
  height: number;
  loading: boolean;
  btnScale: { x: number; y: number };

  constructor() {
    super("MenuScene");
  }

  create() {
    this.width = this.scale.width;
    this.height = this.scale.height;
    this.loading = false;
    this.btnScale = { x: 0.6, y: 0.5 };

    this.cameras.main.fadeIn(500);

    this.home = this.add.image(this.width / 2, this.height / 2, "room");
    this.home.setDisplaySize(this.width, this.height);

    this.playBtn = this.add
      .image(this.width / 2, this.height * 0.85, "playBtn")
      .setScale(this.btnScale.x, this.btnScale.y)
      .setInteractive({ useHandCursor: true });

    this.playBtn.on("pointerdown", () => {
      this.tweens.add({
        targets: this.playBtn,
        scaleX: this.btnScale.x * 0.9,
        scaleY: this.btnScale.y * 0.9,
        y: this.playBtn.y + 5,
        duration: 100,
        ease: "Power1",
      });
    });

    this.playBtn.on("pointerout", () => {
      this.tweens.add({
        targets: this.playBtn,
        scaleX: this.btnScale.x,
        scaleY: this.btnScale.y,
        y: this.playBtn.y - 5,
        duration: 120,
        ease: "Back.Out",
      });
    });

    this.playBtn.on("pointerup", () => {
      if (this.loading) return;
      this.loading = true;

      this.tweens.add({
        targets: this.playBtn,
        scaleX: this.btnScale.x,
        scaleY: this.btnScale.y,
        y: this.playBtn.y - 5,
        duration: 120,
        ease: "Back.Out",
        onComplete: () => {
          this.cameras.main.fadeOut(200);
          this.time.delayedCall(200, () => {
            this.scene.start("MapScene");
          });
        },
      });
    });
  }
}
