import { Scene } from "phaser";
import { SceneKeys } from "../../utils/constants";
import { AssetKeys } from "../../utils/assets";
import type { UiScene } from "./UiScene";
import type AudioManager from "../classes/AudioManager";
import { EQuestionTypes, type IGameLevel, type IGameProfile, type IGameQuestion, type IGameStage } from "../../../types";
import mathKingdomService from "../../services/MathKingdomService";
import { handleApiError } from "../../utils/helpers";
import toast from "react-hot-toast";

type UserData = {
	id: string;
	name: string;
	points: number;
};

export class QuestionScene extends Scene {
	private gameUI!: UiScene;
	private audioManager!: AudioManager;
	private width!: number;
	private height!: number;

	private timeLeft = 0;
	private gameTimer?: Phaser.Time.TimerEvent;

	private imgBg!: Phaser.GameObjects.Image;
	private imgTopBar!: Phaser.GameObjects.Image;
	private imgBtmBar!: Phaser.GameObjects.Image;

	private txtTitle!: Phaser.GameObjects.Text;
	private txtTimer!: Phaser.GameObjects.Text;

	private btnMusic!: Phaser.GameObjects.Image;
	private btnPause!: Phaser.GameObjects.Image;
	private btnHint!: Phaser.GameObjects.Image;
	private btnSubmit!: Phaser.GameObjects.Image;
	private btnNext!: Phaser.GameObjects.Image;
	private btnBack!: Phaser.GameObjects.Image;

	private questionUI!: Phaser.GameObjects.Container;
	private pauseUI!: Phaser.GameObjects.Container;
	private hintUI!: Phaser.GameObjects.Container;
	private resultUI!: Phaser.GameObjects.Container;
	private domAnswer?: Phaser.GameObjects.DOMElement;

	private gameStage!: IGameStage;
	private gameLevel!: IGameLevel;
	private userProfile!: IGameProfile;

	private userAnswer: string = "";
	private questionEnd = false;
	private currentHintIndex = 0;
	private currentQuestionIndex = 0;
	private currentQuestion: IGameQuestion | null = null;

	private isGameLoading = false;

	constructor() {
		super(SceneKeys.QuestionScene);
	}

	create({ stage, level }: { stage: IGameStage; level: IGameLevel }) {
		localStorage.setItem("resumeData", JSON.stringify({ stage_id: stage._id, level_id: level._id }));

		this.isGameLoading = false;
		this.userAnswer = "";
		this.questionEnd = false;
		this.currentHintIndex = 0;
		this.currentQuestionIndex = 0;
		this.currentQuestion = null;

		this.gameStage = stage;
		this.gameLevel = level;
		this.userProfile = this.game.registry.get("userProfile");
		this.gameUI = this.scene.get(SceneKeys.UiScene) as UiScene;
		this.audioManager = this.gameUI.audioManager;

		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);

		this.imgTopBar = this.add.image(0, 0, AssetKeys.rect_purple_top).setOrigin(0, 0);
		this.imgBtmBar = this.add.image(0, this.height, AssetKeys.rect_purple_bottom).setOrigin(0, 1);

		this.txtTitle = this.add
			.text(this.width / 2, this.imgTopBar.height / 2, `${this.gameStage.name} - Level ${this.gameLevel.level}`, { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(0.5, 0.5);
		// this.add.image(this.txtTitle.x - this.txtTitle.width / 2 - 20, this.imgTopBar.height / 2, AssetKeys.icon_brain).setOrigin(1, 0.5);

		const imgTimer = this.add.image(this.width - 60, this.imgTopBar.height / 2, AssetKeys.icon_clock).setOrigin(1, 0.5);
		this.txtTimer = this.add.text(imgTimer.x - imgTimer.width - 20, imgTimer.y, `00s`, { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(1, 0.5);

		this.btnPause = this.add.image(60, this.imgTopBar.height / 2, AssetKeys.btn_pause).setOrigin(0, 0.5);

		this.btnHint = this.add.image(60, this.height - this.imgBtmBar.height / 2, AssetKeys.btn_hint).setOrigin(0, 0.5);

		this.btnNext = this.add.image(this.width / 2, this.height - this.imgBtmBar.height / 2, AssetKeys.btn_next).setVisible(false);
		this.btnBack = this.add.image(this.width / 2, this.height - this.imgBtmBar.height / 2, AssetKeys.btn_back_to_levels).setVisible(false);
		this.btnSubmit = this.add.image(this.width / 2, this.height - this.imgBtmBar.height / 2, AssetKeys.btn_submit).setVisible(false);

		const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
		this.btnMusic = this.add.image(this.width - 60, this.height - this.imgBtmBar.height / 2, soundTexture).setOrigin(1, 0.5);

		this.btnPause.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.openPauseMenu();
			},
			this,
		);

		this.btnHint.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.getQuestionHint();
			},
			this,
		);

		this.btnMusic.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.audioManager.toggleSoundVolume();
				const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_music : AssetKeys.btn_music_off;
				this.btnMusic.setTexture(soundTexture);
			},
			this,
		);

		this.btnSubmit.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.submitAnswer();
			},
			this,
		);

		this.btnNext.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.getQuestion();
			},
			this,
		);

		this.btnBack.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.scene.start(SceneKeys.LevelScene, { stage: this.gameStage });
			},
			this,
		);

		this.btnSubmit.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.submitAnswer();
			},
			this,
		);

		this.createHintMenu();
		this.createPauseMenu();

		this.getQuestion();
	}

	getQuestion() {
		if (this.isGameLoading) return;
		this.gameUI.showLoader();
		mathKingdomService
			.getGameQuestion(this.gameLevel._id, this.currentQuestionIndex)
			.then((question) => {
				this.addQuestion(question);
				this.btnBack.setVisible(false);
				this.btnNext.setVisible(false);
				this.btnSubmit.setVisible(true);
			})
			.catch((err) => {
				console.log(err);
				handleApiError(err);
				this.btnSubmit.setVisible(false);
				this.btnNext.setVisible(false);
				this.btnBack.setVisible(true);
			})
			.finally(() => {
				this.isGameLoading = false;
				this.gameUI.hideLoader();
			});
	}

	addQuestion(question: IGameQuestion) {
		this.currentQuestion = question;
		this.questionEnd = false;

		if (this.questionUI) this.questionUI.destroy();
		this.questionUI = this.add.container(this.width / 2, this.imgTopBar.height + 80);

		const rectQuestion = this.add.image(0, 0, AssetKeys.rect_purple_lg).setOrigin(0.5, 0);
		const txtQuestion = this.add
			.text(rectQuestion.x, rectQuestion.y + rectQuestion.height / 2, question.question, { fontSize: "40px", fontFamily: "Lexend", fontStyle: "bold", align: "center" })
			.setOrigin(0.5, 0.5)
			.setAlign("center")
			.setWordWrapWidth(rectQuestion.width - 60);

		this.questionUI.add([rectQuestion, txtQuestion]);

		if (question.type == EQuestionTypes.writing) {
			const rectAnswer = this.add.image(0, rectQuestion.y + rectQuestion.height + 60, AssetKeys.rect_white_lg).setOrigin(0.5, 0);
			this.domAnswer = this.add.dom(0, rectQuestion.y + rectQuestion.height + 60).setOrigin(0.5, 0);
			this.domAnswer.createFromHTML(
				`<textarea type="text" id="answerField" placeholder="Enter answer here..." class="input-answer" style="width:${rectAnswer.width}px;height:${rectAnswer.height}px;" />`,
			);
			this.questionUI.add([rectAnswer, this.domAnswer]);
		} else {
			const isBigOption = (question.options.find((opt) => opt.length > 75)?.length || 0) > 0;
			const itemWidth = 765;
			const itemHeight = isBigOption ? 220 : 150;
			const itemGap = 30;
			const itemsSpace = 528;
			const spaceCenter = itemsSpace / 2 - (itemHeight + itemGap) + itemGap / 2;
			const posY = rectQuestion.y + rectQuestion.height + spaceCenter;
			const posX = -(itemWidth + itemGap) + itemGap / 2;

			for (let [i, option] of question.options.entries()) {
				const col = i % 2;
				const row = Math.floor(i / 2);
				const itemCont = this.add.container(posX + col * (itemWidth + itemGap), posY + row * (itemHeight + itemGap)).setName(`option_${i}`);
				const imgBg = this.add.nineslice(0, 0, AssetKeys.round_rect_purple, 0, itemWidth, itemHeight, 60, 60, 60, 60).setOrigin(0, 0).setName(`bg_${i}`);
				const imgSelect = this.add
					.image(30, imgBg.y + imgBg.height / 2, AssetKeys.select_default)
					.setOrigin(0, 0.5)
					.setName(`select_${i}`);
				const txtOption = this.add
					.text(imgSelect.x + imgSelect.width + 20, imgBg.y + imgBg.height / 2, option, { fontSize: "36px", fontFamily: "Lexend", fontStyle: "bold", align: "left" })
					.setOrigin(0, 0.5)
					.setWordWrapWidth(imgBg.width - imgSelect.width - 50);
				itemCont.add([imgBg, imgSelect, txtOption]);
				this.questionUI.add(itemCont);

				imgBg.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
					for (let i = 0; i < 4; i++) {
						const itemCont = this.questionUI.getByName(`option_${i}`) as Phaser.GameObjects.Container;
						if (itemCont) {
							const itemSelect = itemCont.getByName(`select_${i}`) as Phaser.GameObjects.Image;
							if (itemSelect) {
								itemSelect.setTexture(AssetKeys.select_default);
							}
						}
					}
					imgSelect.setTexture(AssetKeys.select_correct);
					this.userAnswer = option;
				});
			}
		}

		this.btnHint.setInteractive({ cursor: "pointer", pointerEffect: true });
		this.btnSubmit.setInteractive({ cursor: "pointer", pointerEffect: true });

		this.timeLeft = question.duration;
		this.txtTimer.setText(`${this.timeLeft}s`);
		this.gameTimer = this.time.addEvent({
			loop: true,
			delay: 1000,
			callback: () => {
				this.timeLeft -= 1;
				this.txtTimer.setText(`${this.timeLeft}s`);

				if (this.timeLeft <= 0) {
					// this.gameTimer?.destroy();
					// this.gameTimer = undefined;
					// this.questionEnd = true;
					// this.openResultUI("time_up");
					this.submitAnswer();
				}
			},
			callbackScope: this,
		});
	}

	openResultUI(result: "correct" | "time_up" | "incorrect") {
		this.domAnswer?.setVisible(false);
		this.hintUI?.setVisible(false);
		this.pauseUI?.setVisible(false);

		if (result == "correct") {
			this.audioManager.playSfx("correct_answer");
		} else {
			this.audioManager.playSfx("wrong_answer");
		}

		this.resultUI = this.add.container(this.width / 2, this.height / 2);
		const overlay = this.add.image(0, 0, "gradientOverlay").setAlpha(0).setInteractive();
		const texture =
			result == "correct" ? AssetKeys.correct_state
			: result == "time_up" ? AssetKeys.time_up
			: AssetKeys.incorrect;
		const imgFeedback = this.add.image(0, 0, texture).setAlpha(0);
		this.resultUI.add([overlay, imgFeedback]);

		this.add.tween({
			targets: [overlay, imgFeedback],
			alpha: 1,
			duration: 500,
			ease: Phaser.Math.Easing.Sine.In,
			onComplete: () => {
				this.time.delayedCall(
					3000,
					() => {
						this.add.tween({
							targets: [overlay, imgFeedback],
							alpha: 0,
							duration: 500,
							ease: Phaser.Math.Easing.Sine.Out,
							onComplete: () => {
								this.resultUI.destroy();
							},
							callbackScope: this,
						});
					},
					[],
					this,
				);
			},
			callbackScope: this,
		});
	}

	createHintMenu() {
		this.hintUI = this.add
			.container(this.width / 2, this.height / 2)
			.setDepth(5)
			.setVisible(false);
		const overlay = this.add.image(0, 0, "gradientOverlay").setInteractive();
		const imgBg = this.add.image(0, 0, AssetKeys.menu_popup);
		const txtTitle = this.add.text(0, 28 - imgBg.height / 2, "Hint", { fontSize: "50px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0.5, 0);
		const txtHint = this.add.text(0, 32, "", { fontSize: "36px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0.5).setName("txtHint");
		const btnOk = this.add
			.image(0, imgBg.height / 2, AssetKeys.btn_c_resume)
			.setScale(0.4)
			.setOrigin(0.5);
		this.hintUI.add([overlay, imgBg, txtTitle, txtHint, btnOk]);

		btnOk.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.closeHintMenu();
			},
			this,
		);
	}

	createPauseMenu() {
		this.pauseUI = this.add
			.container(this.width / 2, this.height / 2)
			.setDepth(6)
			.setVisible(false);
		const overlay = this.add.image(0, 0, "gradientOverlay").setInteractive();
		const imgBg = this.add.image(0, 0, AssetKeys.menu_popup);
		const txtTitle = this.add.text(0, 28 - imgBg.height / 2, "Pause", { fontSize: "50px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0.5, 0);
		const btnResume = this.add.image(-390, 50, AssetKeys.btn_c_resume);
		const btnMenu = this.add.image(0, 50, AssetKeys.btn_c_menu);
		const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_c_music : AssetKeys.btn_c_music_off;
		const btnMusic = this.add.image(390, 50, soundTexture);
		this.pauseUI.add([overlay, imgBg, txtTitle, btnResume, btnMenu, btnMusic]);

		btnResume.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.closePauseMenu();
		});

		btnMenu.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
			this.scene.start(SceneKeys.MenuScene);
		});

		btnMusic.setInteractive({ cursor: "pointer", pointerEffect: true }).on(
			"pointerup",
			() => {
				this.audioManager.toggleSoundVolume();
				const soundTexture = this.audioManager.sfxVolume > 0 ? AssetKeys.btn_c_music : AssetKeys.btn_c_music_off;
				btnMusic.setTexture(soundTexture);
			},
			this,
		);
	}

	openHintMenu(hint: string) {
		this.domAnswer?.setVisible(false);
		if (this.gameTimer) this.gameTimer.paused = true;
		const txtHint = this.hintUI.getByName("txtHint") as Phaser.GameObjects.Text;
		txtHint.setText(hint);
		this.hintUI.setVisible(true);
	}

	closeHintMenu() {
		if (!this.questionEnd) {
			if (this.gameTimer) this.gameTimer.paused = false;
			this.domAnswer?.setVisible(true);
		}
		this.hintUI.setVisible(false);
	}

	openPauseMenu() {
		if (this.gameTimer) this.gameTimer.paused = true;
		this.domAnswer?.setVisible(false);
		this.pauseUI.setVisible(true);
	}

	closePauseMenu() {
		if (!this.questionEnd) {
			if (this.gameTimer) this.gameTimer.paused = false;
			this.domAnswer?.setVisible(true);
		}
		this.pauseUI.setVisible(false);
	}

	getQuestionHint() {
		if (this.isGameLoading || !this.currentQuestion) return;
		this.isGameLoading = true;
		if (this.gameTimer) this.gameTimer.paused = true;

		this.gameUI.showLoader();
		mathKingdomService
			.getQuestionHint(this.currentQuestion._id, this.currentHintIndex)
			.then((data) => {
				this.openHintMenu(data.hint);
				this.currentHintIndex += 1;
				this.userProfile.credits = data.credits;
				this.game.registry.set("userProfile", this.userProfile);
			})
			.catch((err) => {
				console.log(err);
				handleApiError(err);
			})
			.finally(() => {
				this.isGameLoading = false;
				this.gameUI.hideLoader();
			});
	}

	submitAnswer() {
		if (this.isGameLoading || !this.currentQuestion) return;
		if (this.currentQuestion.type == EQuestionTypes.choice) {
			// if (!this.userAnswer) {
			// 	toast.error("No option chosen!");
			// 	return;
			// }
			for (let i = 0; i < 4; i++) {
				const itemCont = this.questionUI.getByName(`option_${i}`) as Phaser.GameObjects.Container;
				if (itemCont) {
					const itemBg = itemCont.getByName(`bg_${i}`) as Phaser.GameObjects.Image;
					if (itemBg) itemBg.disableInteractive();
				}
			}
		} else if (this.currentQuestion.type == EQuestionTypes.writing) {
			const answerInput = this.domAnswer?.getChildByID("answerField") as HTMLInputElement;
			if (answerInput) {
				this.userAnswer = answerInput.value.trim();
				// if (!this.userAnswer) {
				// 	toast.error("No answer provided!");
				// 	return;
				// }
				answerInput.disabled = true;
			}
		}

		this.isGameLoading = true;
		this.gameTimer?.destroy();
		this.gameTimer = undefined;
		this.questionEnd = true;
		this.btnHint.disableInteractive();
		this.btnSubmit.disableInteractive();

		this.gameUI.showLoader();
		mathKingdomService
			.checkQuestionAnswer(this.currentQuestion._id, this.userAnswer, this.currentQuestionIndex)
			.then((data) => {
				if (data.correct) {
					this.openResultUI("correct");
					this.userProfile.exp = data.exp;
					this.game.registry.set("userProfile", this.userProfile);
				} else {
					this.openResultUI("incorrect");
				}
				if (data.has_next) {
					this.btnBack.setVisible(false);
					this.btnSubmit.setVisible(false);
					this.btnNext.setVisible(true);

					this.userAnswer = "";
					this.questionEnd = false;
					this.currentHintIndex = 0;
					this.currentQuestionIndex += 1;
					this.currentQuestion = null;
				} else {
					this.btnSubmit.setVisible(false);
					this.btnNext.setVisible(false);
					this.btnBack.setVisible(true);
				}
			})
			.catch((err) => {
				console.log(err);
				handleApiError(err);
			})
			.finally(() => {
				this.isGameLoading = false;
				this.gameUI.hideLoader();
			});
	}
}
