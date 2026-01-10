import { Scene } from "phaser";
import type { IGame, IGameProfile, IGameStage } from "@/games/types";
import type AudioManager from "../utils/AudioManager";
import type UIScene from "./UIScene";

export class MenuScene extends Scene {
  private home!: Phaser.GameObjects.Image;
  private playBtn!: Phaser.GameObjects.Image;
  private width!: number;
  private height!: number;
  private loading!: boolean;
  private btnScale!: { x: number; y: number };
  private audioManager!: AudioManager;
  private xp: number = 0;
  private xpText!: Phaser.GameObjects.Text;
  private gameData!: {
    profile: IGameProfile;
    game: IGame;
    stage: IGameStage;
  };

  constructor() {
    super("MenuScene");
  }

  create() {
    this.width = this.scale.width;
    this.height = this.scale.height;
    this.loading = false;
    this.btnScale = { x: 0.6, y: 0.5 };

    const ui = this.game.scene.getScene("UIScene") as UIScene;
    this.audioManager = ui.audioManager;

    this.cameras.main.fadeIn(500);

    this.home = this.add.image(this.width / 2, this.height / 2, "room");
    this.home.setDisplaySize(this.width, this.height);

    this.gameData = this.game.registry.get("gameData") as {
      profile: IGameProfile;
      game: IGame;
      stage: IGameStage;
    };

    this.xp = this.gameData.profile.exp;

    this.xpText = this.add.text(100, 47, `${this.xp}`, {
      fontSize: 30,
      color: "#F09C2F",
      fontStyle: "bold",
    });

    this.playBtn = this.add
      .image(this.width / 2, this.height * 0.85, "playBtn")
      .setScale(this.btnScale.x, this.btnScale.y)
      .setInteractive({ useHandCursor: true });

    this.playBtn.on("pointerdown", () => {
      this.audioManager.playSfx("click_sound");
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
