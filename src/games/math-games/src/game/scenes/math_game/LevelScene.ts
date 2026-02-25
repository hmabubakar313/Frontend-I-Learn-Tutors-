import { Scene } from "phaser";
import { SceneKeys } from "../../utils/constants";
import { AssetKeys } from "../../utils/assets";
import type AudioManager from "../classes/AudioManager";
import type { UiScene } from "./UiScene";
import type { IGameLevel, IGameProfile, IGameStage } from "../../../types";
import mathKingdomService from "../../services/MathKingdomService";
import { handleApiError } from "../../utils/helpers";

export class LevelScene extends Scene {
	private gameUI!: UiScene;
	private audioManager!: AudioManager;
	private width!: number;
	private height!: number;
	private imgBg!: Phaser.GameObjects.Image;
	private imgTopBar!: Phaser.GameObjects.Image;
	private imgBtmBar!: Phaser.GameObjects.Image;

	private txtTitle!: Phaser.GameObjects.Text;
	private txtUserPoints!: Phaser.GameObjects.Text;
	private txtStageCounting!: Phaser.GameObjects.Text;

	private btnBack!: Phaser.GameObjects.Image;
	private btnMusic!: Phaser.GameObjects.Image;

	private btnAddition!: Phaser.GameObjects.Image;
	private btnSubtraction!: Phaser.GameObjects.Image;
	private btnMultiplication!: Phaser.GameObjects.Image;
	private btnFractions!: Phaser.GameObjects.Image;
	private btnDecimals!: Phaser.GameObjects.Image;

	private userProfile!: IGameProfile;

	private gameStage!: IGameStage;
	private gameLevels: IGameLevel[] = [];

	constructor() {
		super(SceneKeys.LevelScene);
	}

	create({ stage }: { stage: IGameStage }) {
		this.gameStage = stage;
		this.userProfile = this.game.registry.get("userProfile");
		this.gameUI = this.scene.get(SceneKeys.UiScene) as UiScene;
		this.audioManager = this.gameUI.audioManager;

		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);

		this.imgTopBar = this.add.image(0, 0, AssetKeys.rect_purple_top).setOrigin(0, 0);
		this.imgBtmBar = this.add.image(0, this.height, AssetKeys.rect_purple_bottom).setOrigin(0, 1);

		this.txtTitle = this.add
			.text(this.width / 2, this.imgTopBar.height / 2, `${stage.name} - Levels`, { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(0.5, 0.5);
		// this.add.image(titleTxt.x - titleTxt.width / 2 - 20, this.imgTopBar.height / 2, AssetKeys.icon_brain).setOrigin(1, 0.5);

		this.txtUserPoints = this.add
			.text(this.width - 60, this.imgTopBar.height / 2, this.userProfile.credits.toString(), { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(1, 0.5);
		this.add.image(this.txtUserPoints.x - this.txtUserPoints.width - 20, this.txtUserPoints.y, AssetKeys.icon_credit).setOrigin(1, 0.5);

		const totalLevels = this.gameStage.total_levels;
		const currentLevel = this.gameStage.progress?.level_no || 0;
		const stagesCounting = this.add.image(60, this.height - this.imgBtmBar.height / 2, AssetKeys.rect_purple).setOrigin(0, 0.5);
		this.txtStageCounting = this.add
			.text(stagesCounting.x + 20, stagesCounting.y, `${currentLevel}/${totalLevels} Levels unlocked`, { fontSize: "36px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(0, 0.5);

		this.btnBack = this.add.image(60, this.imgTopBar.height / 2, AssetKeys.btn_back).setOrigin(0, 0.5);
		const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
		this.btnMusic = this.add.image(this.width - 60, this.height - this.imgBtmBar.height / 2, soundTexture).setOrigin(1, 0.5);

		this.btnBack.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.scene.start(SceneKeys.StageScene);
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

		this.gameUI.showLoader();
		mathKingdomService
			.getGameLevels(this.gameStage._id)
			.then((levels) => {
				this.gameLevels = levels;
				this.addLevelList();
			})
			.catch((err) => {
				console.log(err);
				handleApiError(err);
			})
			.finally(() => {
				this.gameUI.hideLoader();
			});
	}

	addLevelList() {
		const totalCols = 7;
		const itemWidth = 242;
		const itemGap = 20;
		const posY = this.imgTopBar.height + 280;
		const posX = this.width / 2 - (totalCols / 2) * (itemWidth + itemGap) + (itemWidth + itemGap) / 2;

		for (let [i, level] of this.gameLevels.entries()) {
			const col = i % totalCols;
			const row = Math.floor(i / totalCols);
			const itemCont = this.add.container(posX + col * (itemWidth + itemGap), posY + row * (itemWidth + itemGap));
			const itemLogo = this.add.image(0, 0, AssetKeys.btn_answer).setOrigin(0.5);
			const itemCount = this.add
				.text(itemLogo.x, itemLogo.y - 10, `${level.level}`, {
					fontSize: "50px",
					fontFamily: "Lexend",
					fontStyle: "bold",
					align: "center",
				})
				.setOrigin(0.5);
			const itemLock = this.add.image(100, -100, AssetKeys.icon_lock).setOrigin(0.5);
			itemCont.add([itemLogo, itemCount, itemLock]);
			const isUnlocked = this.gameStage.progress && this.gameStage.progress.is_unlocked && this.gameStage.progress.level_no >= level.level;
			if (isUnlocked) {
				itemLock.setVisible(false);
				itemLogo.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
					this.scene.start(SceneKeys.QuestionScene, { stage: this.gameStage, level });
				});
			}
		}
	}
}
