import { Scene } from "phaser";
import { SceneKeys } from "../../utils/constants";
import { AssetKeys } from "../../utils/assets";
import type AudioManager from "../classes/AudioManager";
import type { UiScene } from "./UiScene";
import { EStageKeys, type IGameProfile, type IGameStage } from "../../../types";
import mathKingdomService from "../../services/MathKingdomService";
import { handleApiError } from "../../utils/helpers";

export class StageScene extends Scene {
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

	private gameStages: IGameStage[] = [];

	constructor() {
		super(SceneKeys.StageScene);
	}

	create() {
		this.userProfile = this.game.registry.get("userProfile");
		this.gameUI = this.scene.get(SceneKeys.UiScene) as UiScene;
		this.audioManager = this.gameUI.audioManager;

		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);

		this.imgTopBar = this.add.image(0, 0, AssetKeys.rect_purple_top).setOrigin(0, 0);
		this.imgBtmBar = this.add.image(0, this.height, AssetKeys.rect_purple_bottom).setOrigin(0, 1);

		this.txtTitle = this.add
			.text(this.width / 2, this.imgTopBar.height / 2, "Choose your stage", { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(0.5, 0.5);
		// this.add.image(titleTxt.x - titleTxt.width / 2 - 20, this.imgTopBar.height / 2, AssetKeys.icon_brain).setOrigin(1, 0.5);

		this.txtUserPoints = this.add
			.text(this.width - 60, this.imgTopBar.height / 2, this.userProfile.credits.toString(), { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(1, 0.5);
		this.add.image(this.txtUserPoints.x - this.txtUserPoints.width - 20, this.txtUserPoints.y, AssetKeys.icon_credit).setOrigin(1, 0.5);

		const stagesCounting = this.add.image(60, this.height - this.imgBtmBar.height / 2, AssetKeys.rect_purple).setOrigin(0, 0.5);
		this.txtStageCounting = this.add
			.text(stagesCounting.x + 20, stagesCounting.y, "0/0 Stages unlocked", { fontSize: "36px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(0, 0.5);

		this.btnBack = this.add.image(60, this.imgTopBar.height / 2, AssetKeys.btn_back).setOrigin(0, 0.5);
		const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
		this.btnMusic = this.add.image(this.width - 60, this.height - this.imgBtmBar.height / 2, soundTexture).setOrigin(1, 0.5);

		this.btnBack.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.scene.start(SceneKeys.MenuScene);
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
			.getGameStages()
			.then((stages) => {
				this.gameStages = stages;
				this.addStageList();
				const totalStages = stages.length;
				const stagesUnlocked = stages.filter((stage) => stage.progress?.is_unlocked).length;
				this.txtStageCounting.setText(`${stagesUnlocked}/${totalStages} Stages unlocked`);
			})
			.catch((err) => {
				console.log(err);
				handleApiError(err);
			})
			.finally(() => {
				this.gameUI.hideLoader();
			});
	}

	addStageList() {
		const itemWidth = 293;
		const itemGap = 200;
		const posY = this.imgTopBar.height + 280;
		const posX = this.width / 2 - (this.gameStages.length / 2) * (itemWidth + itemGap) + (itemWidth + itemGap) / 2;

		for (let [i, stage] of this.gameStages.entries()) {
			const spriteKey = `btn_c_${stage.key}`;
			const totalLevels = stage.total_levels || 0;
			const currentLevel = stage.progress?.level_no || 0;

			const itemCont = this.add.container(posX + i * (itemWidth + itemGap), posY);
			if (i < this.gameStages.length - 1) {
				const itemLines = this.add.image(220, 60, AssetKeys.lines).setOrigin(0.5, 0);
				itemCont.add(itemLines);
			}
			const itemLogo = this.add.image(0, 0, spriteKey).setOrigin(0.5, 0);
			const itemCount = this.add
				.text(itemLogo.x, itemLogo.y - 30, `${currentLevel}/${totalLevels}`, {
					fontSize: "50px",
					fontFamily: "Lexend",
					fontStyle: "bold",
					align: "center",
				})
				.setOrigin(0.5, 1)
				.setWordWrapWidth(itemWidth - 30);
			const itemName = this.add
				.text(itemLogo.x, itemLogo.y + itemLogo.height + 100, stage.name, { fontSize: "50px", fontFamily: "Lexend", fontStyle: "bold", align: "center" })
				.setOrigin(0.5, 1)
				.setWordWrapWidth(itemWidth - 30);
			const itemLock = this.add.image(110, 40, AssetKeys.icon_lock).setOrigin(0.5);
			itemCont.add([itemLogo, itemCount, itemName, itemLock]);

			if (stage.progress?.is_unlocked) {
				itemLock.setVisible(false);
				itemLogo.setInteractive({ cursor: "pointer" }).on("pointerup", () => {
					if (stage.progress?.is_unlocked) {
						this.scene.start(SceneKeys.LevelScene, { stage });
					}
				});
			}
		}
	}
}
