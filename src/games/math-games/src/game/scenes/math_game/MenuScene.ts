import { Scene } from "phaser";
import { UiScene } from "./UiScene";
import { SceneKeys } from "../../utils/constants";
import { AssetKeys } from "../../utils/assets";
import type AudioManager from "../classes/AudioManager";
import type { IGameProfile } from "../../../types";
import mathKingdomService from "../../services/MathKingdomService";
import { handleApiError } from "../../utils/helpers";
import toast from "react-hot-toast";

export class MenuScene extends Scene {
	private audioManager!: AudioManager;
	private width!: number;
	private height!: number;

	private imgBg!: Phaser.GameObjects.Image;
	private imgTopBar!: Phaser.GameObjects.Image;
	private imgBtmBar!: Phaser.GameObjects.Image;

	private btnBack!: Phaser.GameObjects.Image;
	private btnMusic!: Phaser.GameObjects.Image;
	private btnPlay!: Phaser.GameObjects.Image;
	private btnResume!: Phaser.GameObjects.Image;
	private btnAddCredits!: Phaser.GameObjects.Image;

	private txtTitle!: Phaser.GameObjects.Text;
	private txtUserPoints!: Phaser.GameObjects.Text;
	private txtStageCounting!: Phaser.GameObjects.Text;

	private userProfile!: IGameProfile;
	private resumeData: { stage_id: string; level_id: string } | null = null;

	constructor() {
		super(SceneKeys.MenuScene);
	}

	create() {
		this.userProfile = this.game.registry.get("userProfile");
		const gameUI = this.scene.get(SceneKeys.UiScene) as UiScene;
		this.audioManager = gameUI.audioManager;

		try {
			const resumeData = localStorage.getItem("resumeData");
			if (resumeData) {
				const parsedData = JSON.parse(resumeData);
				if (parsedData.stage_id && parsedData.level_id) {
					this.resumeData = parsedData;
				}
			}
			console.log(this.resumeData);
		} catch (err) {
			console.log(err);
		}

		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);

		this.imgTopBar = this.add.image(0, 0, AssetKeys.rect_purple_top).setOrigin(0, 0);
		this.imgBtmBar = this.add.image(0, this.height, AssetKeys.rect_purple_bottom).setOrigin(0, 1);

		this.txtTitle = this.add.text(this.width / 2, this.imgTopBar.height / 2, "Math Kingdom", { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0.5, 0.5);
		this.add.image(this.txtTitle.x - this.txtTitle.width / 2 - 20, this.imgTopBar.height / 2, AssetKeys.icon_brain).setOrigin(1, 0.5);

		// const stagesCounting = this.add.image(60, this.height - this.imgBtmBar.height / 2, AssetKeys.rect_purple).setOrigin(0, 0.5);
		// this.txtStageCounting = this.add
		// 	.text(stagesCounting.x + 20, stagesCounting.y, "13/15 Stages unlocked", { fontSize: "36px", fontFamily: "Lexend", fontStyle: "bold" })
		// 	.setOrigin(0, 0.5);

		this.txtUserPoints = this.add
			.text(this.width - 60, this.imgTopBar.height / 2, this.userProfile.credits.toString(), { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(1, 0.5);
		this.add.image(this.txtUserPoints.x - this.txtUserPoints.width - 20, this.txtUserPoints.y, AssetKeys.icon_credit).setOrigin(1, 0.5);

		this.btnBack = this.add.image(60, this.imgTopBar.height / 2, AssetKeys.btn_back).setOrigin(0, 0.5);

		const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
		this.btnMusic = this.add.image(this.width - 60, this.height - this.imgBtmBar.height / 2, soundTexture).setOrigin(1, 0.5);

		const btnPosY = this.imgBtmBar.height + 240;
		const btnGapY = 225 + 50;
		this.btnPlay = this.add.image(this.width / 2, btnPosY, AssetKeys.btn_w_play);
		this.btnResume = this.add.image(this.width / 2, btnPosY + btnGapY, AssetKeys.btn_w_resume);
		this.btnAddCredits = this.add.image(this.width / 2, btnPosY + btnGapY * 2, AssetKeys.btn_w_add_credits);

		this.audioManager.playMusic("game_music");

		this.btnPlay.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.scene.start(SceneKeys.StageScene);
		});

		if (this.resumeData) {
			this.btnResume.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
				this.loadResumeGame();
			});
		}

		this.btnAddCredits.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {});

		this.btnBack.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.audioManager.stopAllMusics();
			this.scene.start(SceneKeys.GamesScene);
		});

		this.btnMusic.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.audioManager.toggleSoundVolume();
				const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
				this.btnMusic.setTexture(soundTexture);
			},
			this,
		);
	}

	loadResumeGame() {
		if (!this.resumeData) return;

		mathKingdomService
			.getGameStages()
			.then((stages) => {
				const stage = stages.find((st) => st._id == this.resumeData?.stage_id);
				if (stage) {
					mathKingdomService
						.getGameLevels(stage._id)
						.then((levels) => {
							const level = levels.find((lv) => lv._id == this.resumeData?.level_id);
							if (level) {
								this.scene.start(SceneKeys.QuestionScene, { stage, level });
							} else {
								toast.error("Level not found! Start over!");
								this.resumeData = null;
								this.btnResume.disableInteractive();
							}
						})
						.catch((err) => {
							handleApiError(err);
						});
				} else {
					toast.error("Stage not found! Start over!");
					this.resumeData = null;
					this.btnResume.disableInteractive();
				}
			})
			.catch((err) => {
				handleApiError(err);
			});
	}
}
