import { Scene } from "phaser";
import { MAP_LAYERS } from "../utils/constants";

export class PreloaderScene extends Scene {
  private width!: number;
  private height!: number;
  private video!: Phaser.GameObjects.Video;
  private splashImage!: Phaser.GameObjects.Image;
  private loadingBg!: Phaser.GameObjects.Rectangle;
  private loadingBar!: Phaser.GameObjects.Rectangle;

  constructor() {
    super("PreloaderScene");
  }

  init(): void {
    this.width = this.scale.width;
    this.height = this.scale.height;

    this.splashImage = this.add.image(
      this.width / 2,
      this.height / 2,
      "kingdom",
    );
    this.splashImage.setDisplaySize(this.width, this.height);
  }

  preload(): void {
    this.load.setPath("/games/math-kingdom/assets");

    // Load button images
    this.load.image("backBtn", "buttons/backBtn.png");
    this.load.image("hintBtn", "buttons/hintBtn.png");
    this.load.image("crossBtn", "buttons/crossBtn.png");
    this.load.image("energyIcon", "buttons/energyIcon.png");
    this.load.image("hintFinished", "buttons/hintFinished.png");
    this.load.image("hintIconBlue", "buttons/hintIconBlue.png");
    this.load.image("hintIconGreen1", "buttons/hintIconGreen1.png");
    this.load.image("hintIconGreen2", "buttons/hintIconGreen2.png");
    this.load.image("hintIconRed", "buttons/hintIconRed.png");
    this.load.image("nextBtn", "buttons/nextBtn.png");
    this.load.image("playBtn", "buttons/playBtn.png");
    this.load.image("starIconRed", "buttons/starIconRed.png");
    this.load.image("starIconViolate", "buttons/starIconViolate.png");
    this.load.image("starIconYellow", "buttons/starIconYellow.png");
    this.load.image("submitBtn", "buttons/submitBtn.png");
    this.load.image("xpIcon", "buttons/xpIcon.png");
    this.load.image("optionBg", "buttons/optionBg.png");
    this.load.image("optionBgWrong", "buttons/optionBgWrong.png");
    this.load.image("optionBgCorrect", "buttons/optionBgCorrect.png");
    this.load.image("optionBgHover", "buttons/optionBgHover.png");
    this.load.image("letterBg", "buttons/letterBg.png");
    this.load.image("letterBgAnswer", "buttons/letterBgAnswer.png");

    // Load images
    this.load.image("kingdom", "images/kingdom.png");
    this.load.image("room", "images/room.jpg");
    this.load.image("library", "images/library.jpg");

    this.load.image("addition", "images/addition.jpg");
    this.load.image("subtraction", "images/subtraction.jpg");
    this.load.image("multiplication", "images/multiplication.jpg");
    this.load.image("division", "images/division.jpg");
    this.load.image("percent", "images/percent.jpg");
    this.load.image("fraction", "images/fraction.jpg");
    this.load.image("geometry", "images/geometry.jpg");
    this.load.image("decimals", "images/decimals.jpg");

    // Load layers
    for (const [key, value] of Object.entries(MAP_LAYERS)) {
      this.load.image(`${key}_layer`, `images/layers/${value}.png`);
    }

    // Load video
    this.load.video("splash", "videos/splash.mp4");

    this.initLoader();
  }

  create(): void {
    this.width = this.scale.width;
    this.height = this.scale.height;

    // Play splash video
    this.video = this.add.video(this.width / 2, this.height / 2, "splash");
    this.video.play();
    this.video.setMute(true);
    this.video.on("play", () => {
      this.video.setDisplaySize(this.width, this.height);
    });

    this.video.on("complete", () => {
      this.cameras.main.fadeOut(500);
      this.time.delayedCall(500, () => {
        this.video.destroy();
        this.scene.start("MenuScene");
      });
    });
  }

  initLoader() {
    const x = this.width / 2;
    const y = this.height * 0.8;
    const w = this.width * 0.5;
    const h = 20;

    this.loadingBg = this.add
      .rectangle(x, y, w + 4, h + 4)
      .setStrokeStyle(1, 0x708fbe);
    this.loadingBar = this.add.rectangle(x, y, w, h, 0x708fbe);
    this.load.on("progress", (progress: number) => {
      this.loadingBar.width = w * progress;
    });
    this.load.on("complete", () => {
      this.loadingBg.destroy();
      this.loadingBar.destroy();
    });
  }
}
