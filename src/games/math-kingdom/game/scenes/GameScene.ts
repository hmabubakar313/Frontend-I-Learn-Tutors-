import { Scene } from "phaser";
import { apiClient } from "@/services/api";
import {
  type IGame,
  type IGameProfile,
  type IGameQuestion,
  type IGameStage,
  type QuestionCategory,
  QuestionDifficulty,
  QuestionType,
} from "../../../types";
import type AudioManager from "../utils/AudioManager";
import type UIScene from "./UIScene";

const BACKGROUND_TEXTURES = [
  "division",
  "multiplication",
  "subtraction",
  "addition",
  "decimals",
  "geometry",
  "fraction",
  "percent",
];

export class GameScene extends Scene {
  private mainBg!: Phaser.GameObjects.Image;
  private gameBg!: Phaser.GameObjects.Image;

  private xpIcon!: Phaser.GameObjects.Image;
  private backBtn!: Phaser.GameObjects.Image;
  private hintBtn!: Phaser.GameObjects.Image;
  private submitBtn!: Phaser.GameObjects.Image;

  private xpText!: Phaser.GameObjects.Text;
  private timerText!: Phaser.GameObjects.Text;

  private titleText!: Phaser.GameObjects.Text;
  private resultText!: Phaser.GameObjects.Text;
  private loadingText!: Phaser.GameObjects.Text;
  private questionText!: Phaser.GameObjects.Text;

  private hintUI!: Phaser.GameObjects.Container;
  private hintBg!: Phaser.GameObjects.Graphics;
  private hintText!: Phaser.GameObjects.Text;
  private nextBtn!: Phaser.GameObjects.Image;
  private crossBtn!: Phaser.GameObjects.Image;
  private timerEvent!: Phaser.Time.TimerEvent;
  private optionsUI: Phaser.GameObjects.Container[] = [];

  private bgTexture: string = "division";
  private width!: number;
  private height!: number;
  private title!: string;
  private xp: number = 0;
  private gameTime: number = 60;

  private paused: boolean = false;
  private submitted: boolean = false;
  private hintIndex: number = 0;

  private questions: IGameQuestion[] = [];
  private question: IGameQuestion | undefined;

  private quizIndex: number = 0;
  private selectedAnswer?: string;
  private letterColors: number[] = [0x000000, 0xffffff];
  private optionColors: number[] = [0x000000, 0xffffff];
  private optionBgTextures: string[] = [
    "optionBg",
    "optionBgHover",
    "correctOptionBg",
    "wrongOptionBg",
  ];
  private gameData!: {
    profile: IGameProfile;
    game: IGame;
    stage: IGameStage;
  };

  private textInput?: Phaser.GameObjects.DOMElement;
  private audioManager!: AudioManager;

  constructor() {
    super("GameScene");
  }

  create(data: { category: QuestionCategory }): void {
    this.width = this.scale.width;
    this.height = this.scale.height;

    const ui = this.game.scene.getScene("UIScene") as UIScene;
    this.audioManager = ui.audioManager;

    this.cameras.main.fadeIn(300);

    this.quizIndex = 0;
    this.xp = 0;
    this.title = this.capitalizeFirstLetter(data.category);

    this.mainBg = this.add.image(this.width / 2, this.height / 2, "library");
    this.mainBg.setDisplaySize(this.width, this.height).setAlpha(0.3);
    this.add.rectangle(
      this.width / 2,
      this.height / 2,
      this.width,
      this.height,
      0x000000,
      0.2,
    );
    this.gameBg = this.add.image(
      this.width / 2,
      this.height / 2,
      this.bgTexture,
    );
    this.gameBg.setScale(this.height / this.gameBg.height).setAlpha(1);
    this.add.rectangle(
      this.width / 2,
      this.height / 2,
      this.width,
      this.height,
      0x000000,
      0.5,
    );

    this.loadingText = this.add
      .text(this.width / 2, 180, `Loading...`, {
        fontSize: "36px",
        fontStyle: "bold",
        align: "center",
        color: "#ffffffff",
        fixedWidth: this.gameBg.displayWidth * 0.8,
      })
      .setOrigin(0.5, 0);

    this.gameData = this.game.registry.get("gameData") as {
      profile: IGameProfile;
      game: IGame;
      stage: IGameStage;
    };

    this.xp = this.gameData.profile.exp;

    this.resultText = this.add
      .text(this.width / 2, this.height / 2 + 30, "Correct!", {
        fontFamily: "heavyItalic",
        fontSize: "40px",
        color: "#00ff00",
        padding: { x: 20, y: 10 },
      })
      .setDepth(2)
      .setOrigin(0.5)
      .setAlpha(0);

    this.addUi();

    this.fetchGameQuestions(this.gameData.stage._id, data.category);
  }

  addUi(): void {
    const gameWidth = this.gameBg.displayWidth;

    this.titleText = this.add
      .text(this.width / 2, 100, `${this.title}`, {
        fontFamily: "heavyItalic",
        fontSize: " 40px",
        color: "#afcdffff",
        fontStyle: "bold",
      })
      .setOrigin(0.5);

    this.timerText = this.add
      .text(this.width / 2, 35, "", {
        fontSize: "38px",
        fontStyle: "bold",
        color: "#ffffff",
      })
      .setOrigin(0.5, 0.5);

    this.backBtn = this.add
      .image(this.width / 2 - gameWidth / 2 + 10, 10, "backBtn")
      .setOrigin(0, 0)
      .setScale(0.3)
      .setInteractive({ useHandCursor: true });
    this.backBtn.on("pointerup", () => {
      this.audioManager.playSfx("click_sound");
      this.scene.start("MapScene");
    });

    this.xpIcon = this.add
      .image(this.width / 2 + gameWidth / 2 - 10, 10, "xpIcon")
      .setScale(0.25)
      .setOrigin(1, 0);
    this.xpText = this.add
      .text(this.width / 2 + gameWidth / 2 - 60, 16, `${this.xp}`, {
        color: "white",
        align: "right",
        fontSize: "38px",
        fontStyle: "bold",
      })
      .setOrigin(1, 0);

    this.hintBtn = this.add
      .image(this.width / 2 - gameWidth / 2 + 10, this.height - 10, "hintBtn")
      .setOrigin(0, 1)
      .setScale(0.3)
      .setInteractive({ useHandCursor: true });
    this.hintBtn.on("pointerup", () => {
      this.audioManager.playSfx("click_sound");
      if (!this.paused && this.hintIndex < (this.question?.hints.length || 0)) {
        this.showHint();
      }
    });

    this.submitBtn = this.add
      .image(this.width / 2 + gameWidth / 2 - 10, this.height - 10, "submitBtn")
      .setAlpha(0.9)
      .setScale(0.3)
      .setOrigin(1, 1)
      .setInteractive({ useHandCursor: true });
    this.submitBtn.on("pointerup", () => {
      this.audioManager.playSfx("click_sound");
      if (!this.submitted && !this.paused && this.selectedAnswer) {
        this.checkAnswer(this.selectedAnswer);
      }
    });

    this.nextBtn = this.add
      .image(this.width / 2 + gameWidth / 2 - 10, this.height - 10, "nextBtn")
      .setScale(0.3)
      .setOrigin(1, 1)
      .setVisible(false)
      .setInteractive({ useHandCursor: true });
    this.nextBtn.on("pointerup", () => {
      this.audioManager.playSfx("click_sound");
      if (this.submitted) {
        this.quizIndex += 1;
        if (this.quizIndex < this.questions.length) {
          this.nextQuiz(this.quizIndex);
          return;
        } else {
          alert("No more questions");
        }
      }
    });
  }

  nextQuiz(index: number): void {
    this.paused = false;
    this.hintIndex = 0;
    this.submitted = false;

    this.nextBtn.setVisible(false);
    this.submitBtn.setAlpha(0.9).setVisible(true);

    this.questionText?.destroy();
    this.optionsUI.forEach((ui) => ui.destroy());
    this.optionsUI = [];
    this.textInput = undefined;
    this.selectedAnswer = undefined;

    this.question = this.questions[index];
    this.addTimer();
    this.createQuiz();
  }

  addTimer() {
    if (!this.question) return;
    this.gameTime = this.question.duration;

    const formatTime = (seconds: number): string => {
      const minutes = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${minutes}:${secs.toString().padStart(2, "0")}`;
    };

    this.timerText.setText(formatTime(this.gameTime));

    this.timerEvent?.destroy();
    this.timerEvent = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (!this.paused) {
          this.gameTime--;
          this.timerText.setText(formatTime(this.gameTime));
          if (this.gameTime <= 0) {
            this.timerEvent.destroy();
            this.onTimeUp();
          }
        }
      },
    });
  }

  createQuiz() {
    if (!this.question) return;

    this.letterColors = [0x000000, 0xffffff];
    this.optionColors = [0x000000, 0xffffff];
    this.optionBgTextures = [
      "optionBg",
      "optionBgHover",
      "optionBgCorrect",
      "optionBgWrong",
    ];

    this.questionText = this.add
      .text(this.width / 2, 180, `${this.question.question}`, {
        fontSize: "36px",
        fontStyle: "bold",
        align: "center",
        color: "#ffffffff",
        lineSpacing: 5,
        fixedWidth: this.gameBg.displayWidth * 0.8,
      })
      .setOrigin(0.5, 0);

    const letters = ["A", "B", "C", "D", "E", "F"];
    const startY = this.questionText.y + this.questionText.height + 60;
    const gap = 85;

    if (this.question.type == QuestionType.choice) {
      for (const [i, option] of this.question.options.entries()) {
        const letter = letters[i];
        const optionUI = this.add.container(
          this.width / 2,
          startY + i * gap + 10,
        );
        const optionBg = this.add
          .image(0, 0, this.optionBgTextures[1])
          .setScale(0.7)
          .setName("optionBg");
        const letterBg = this.add
          .image(-(optionBg.displayWidth / 2) + 10, 0, "letterBg")
          .setOrigin(0, 0.5)
          .setName("letterBg");
        const letterText = this.add
          .text(letterBg.x + letterBg.displayWidth / 2, 0, letter, {
            color: Phaser.Display.Color.IntegerToColor(this.letterColors[1])
              .rgba,
            fontSize: "24px",
            fontStyle: "bold",
          })
          .setOrigin(0.5, 0.5)
          .setName("letterText");
        const optionText = this.add
          .text(letterBg.x + letterBg.displayWidth + 10, 0, option, {
            color: Phaser.Display.Color.IntegerToColor(this.optionColors[0])
              .rgba,
            fontSize: "36px",
            fontStyle: "bold",
          })
          .setOrigin(0, 0.5)
          .setName("optionText");

        optionBg
          .setInteractive({ useHandCursor: true })
          .on("pointerover", () => {
            if (!this.paused) {
              optionBg.setTexture(this.optionBgTextures[0]);
            }
          })
          .on("pointerout", () => {
            if (!this.paused && this.selectedAnswer !== option) {
              optionBg.setTexture(this.optionBgTextures[1]);
            }
          })
          .on("pointerup", () => {
            this.audioManager.playSfx("click_sound");
            if (!this.paused) {
              this.optionsUI.forEach((ui) => {
                const optionBg = ui.getByName(
                  "optionBg",
                ) as Phaser.GameObjects.Image;
                optionBg.setTexture(this.optionBgTextures[1]);
              });

              optionBg.setTexture(this.optionBgTextures[0]);

              this.submitBtn.setAlpha(1);
              this.selectedAnswer = option;

              this.tweens.add({
                targets: optionBg,
                scale: { from: 0.7, to: 0.65 },
                duration: 100,
                yoyo: true,
                ease: "Sine.easeInOut",
                onComplete: () => {},
              });
            }
          });

        optionUI.add([optionBg, letterBg, letterText, optionText]);
        this.optionsUI.push(optionUI);
      }
    } else if (this.question.type == QuestionType.writing) {
      const optionUI = this.add.container(this.width / 2, startY + gap / 2);
      const optionBg = this.add
        .image(0, 0, this.optionBgTextures[1])
        .setScale(0.7);
      this.textInput = this.add
        .dom(0, 0)
        .createFromHTML(
          '<input type="text" id="answerInput" name="answerInput" maxlength="10" style="width: 300px; height: 40px; font-size: 24px; padding: 5px; border: none; border-radius: 8px; text-align: center;" placeholder="Type your answer here"/>',
        );
      this.textInput.addListener("input");
      this.textInput.on("input", (event: any) => {
        const inputText = event.target.value;
        this.selectedAnswer = inputText;
      });
      optionUI.add([optionBg, this.textInput]);
      this.optionsUI.push(optionUI);
    }
  }

  async checkAnswer(selectedAnswer: string) {
    if (!this.question) return;
    this.paused = true;
    this.submitted = true;
    const result = await this.checkQuestionAnswer(
      this.question._id,
      selectedAnswer.trim().toLowerCase(),
    );
    if (result) {
      if (this.question.type == QuestionType.choice) {
        const selectedIndex = this.question.options.indexOf(selectedAnswer);
        const correctIndex = this.question.options.indexOf(result.answer);

        const optionBg = this.optionsUI[selectedIndex].getByName(
          "optionBg",
        ) as Phaser.GameObjects.Image;
        const letterBg = this.optionsUI[selectedIndex].getByName(
          "letterBg",
        ) as Phaser.GameObjects.Image;
        const letterText = this.optionsUI[selectedIndex].getByName(
          "letterText",
        ) as Phaser.GameObjects.Text;
        const optionText = this.optionsUI[selectedIndex].getByName(
          "optionText",
        ) as Phaser.GameObjects.Text;

        if (result.correct) {
          if (result.exp) {
            this.xp = result.exp;
          }
          this.xpText.setText(this.xp.toString());
          optionBg.setTexture(this.optionBgTextures[2]);
          letterBg.setTexture("letterBgAnswer");
          letterText.setColor(
            Phaser.Display.Color.IntegerToColor(this.letterColors[0]).rgba,
          );
          optionText.setColor(
            Phaser.Display.Color.IntegerToColor(this.optionColors[1]).rgba,
          );

          this.showResult(true);
        } else {
          optionBg.setTexture(this.optionBgTextures[3]);
          letterBg.setTexture("letterBgAnswer");
          letterText.setColor(
            Phaser.Display.Color.IntegerToColor(this.letterColors[0]).rgba,
          );
          optionText.setColor(
            Phaser.Display.Color.IntegerToColor(this.optionColors[1]).rgba,
          );

          const optionBgCorrect = this.optionsUI[correctIndex].getByName(
            "optionBg",
          ) as Phaser.GameObjects.Image;
          const letterBgCorrect = this.optionsUI[correctIndex].getByName(
            "letterBg",
          ) as Phaser.GameObjects.Image;
          const letterTextCorrect = this.optionsUI[correctIndex].getByName(
            "letterText",
          ) as Phaser.GameObjects.Text;
          const optionTextCorrect = this.optionsUI[correctIndex].getByName(
            "optionText",
          ) as Phaser.GameObjects.Text;

          optionBgCorrect.setTexture(this.optionBgTextures[2]);
          letterBgCorrect.setTexture("letterBgAnswer");
          letterTextCorrect.setColor(
            Phaser.Display.Color.IntegerToColor(this.letterColors[0]).rgba,
          );
          optionTextCorrect.setColor(
            Phaser.Display.Color.IntegerToColor(this.optionColors[1]).rgba,
          );

          this.showResult(false);
        }
      } else if (this.question.type === QuestionType.writing) {
        if (result.correct) {
          if (result.exp) {
            this.xp = result.exp;
          }
          this.xpText.setText(this.xp.toString());
          this.showResult(true);
        } else {
          this.showResult(false);
        }
      }
    } else {
    }
  }

  showResult(isCorrect: boolean) {
    if (isCorrect) {
      this.resultText.setText("Correct!");
      this.resultText.setStyle({
        color: "#00ff00",
      });
    } else {
      this.resultText.setText("Wrong!");
      this.resultText.setStyle({
        color: "#ff0000",
      });
    }

    this.tweens.add({
      targets: this.resultText,
      alpha: { from: 0, to: 1 },
      duration: 1000,
      ease: "Sine.easeInOut",
      onStart: () => {
        this.resultText.setAlpha(1).setVisible(true);
      },
      onComplete: () => {
        this.time.delayedCall(1000, () => {
          this.tweens.add({
            targets: this.resultText,
            alpha: { from: 1, to: 0 },
            duration: 1000,
            ease: "Sine.easeInOut",
            onComplete: () => {
              this.resultText.setAlpha(0).setVisible(false);
              this.nextBtn.setVisible(true);
              this.submitBtn.setVisible(false);
            },
          });
        });
      },
    });
  }

  onTimeUp() {
    if (!this.question) return;
    this.paused = true;
    if (this.question.type === QuestionType.choice) {
      const correctIndex = this.question.options.indexOf(this.question.answer);
      const optionBgCorrect = this.optionsUI[correctIndex].getByName(
        "optionBg",
      ) as Phaser.GameObjects.Image;
      const letterBgCorrect = this.optionsUI[correctIndex].getByName(
        "letterBg",
      ) as Phaser.GameObjects.Image;
      const letterTextCorrect = this.optionsUI[correctIndex].getByName(
        "letterText",
      ) as Phaser.GameObjects.Text;
      const optionTextCorrect = this.optionsUI[correctIndex].getByName(
        "optionText",
      ) as Phaser.GameObjects.Text;
      optionBgCorrect.setTexture(this.optionBgTextures[2]);
      letterBgCorrect.setTexture("letterBgAnswer");
      letterTextCorrect.setColor(
        Phaser.Display.Color.IntegerToColor(this.letterColors[0]).rgba,
      );
      optionTextCorrect.setColor(
        Phaser.Display.Color.IntegerToColor(this.optionColors[1]).rgba,
      );
      this.time.delayedCall(
        1000,
        () => {
          this.nextBtn.setVisible(true);
          this.submitBtn.setVisible(false);
        },
        [],
        this,
      );
    } else if (this.question.type === QuestionType.writing) {
      this.time.delayedCall(
        1000,
        () => {
          this.nextBtn.setVisible(true);
          this.submitBtn.setVisible(false);
        },
        [],
        this,
      );
    }
  }

  async showHint() {
    if (!this.question) return;
    this.paused = true;
    const result = await this.getQuestionHint(
      this.question._id,
      this.hintIndex,
    );
    if (result) {
      this.textInput?.setVisible(false);

      this.hintIndex += 1;

      this.xp = result.exp;
      this.xpText.setText(this.xp.toString());

      const gameWidth = this.gameBg.displayWidth;

      this.hintBg = this.createRoundedRect(
        this.width / 2,
        this.height / 2,
        gameWidth * 0.9,
        this.height * 0.55,
        20,
        0xbcd9e1,
        1,
      );
      this.hintText = this.add
        .text(this.width / 2, this.height / 2, `${result.hint}`, {
          fontFamily: "heavyItalic",
          fontSize: "30px",
          color: "#414141ff",
          align: "center",
          fixedWidth: gameWidth * 0.8,
        })
        .setOrigin(0.5);

      this.crossBtn = this.add
        .image(
          this.width / 2 + (gameWidth * 0.9) / 2,
          this.height / 2 - (this.height * 0.55) / 2,
          "crossBtn",
        )
        .setOrigin(1, 0)
        .setScale(0.6)
        .setInteractive({ useHandCursor: true });
      this.crossBtn.on("pointerup", () => {
        this.audioManager.playSfx("click_sound");
        this.paused = false;
        this.hintBg.destroy();
        this.hintText.destroy();
        this.crossBtn.destroy();
        this.textInput?.setVisible(true);
      });
    } else {
      this.paused = false;
    }
  }

  createRoundedRect(
    x: number,
    y: number,
    width: number,
    height: number,
    radius = 20,
    color = 0xffffff,
    alpha = 1,
  ) {
    const rect = this.add.graphics();
    rect.fillStyle(color, alpha);
    rect.fillRoundedRect(x - width / 2, y - height / 2, width, height, radius);
    return rect;
  }

  capitalizeFirstLetter(title: string) {
    const parts = title.split("_");
    for (const [i, part] of parts.entries()) {
      const first = part.charAt(0).toUpperCase();
      parts[i] = first + part.slice(1);
    }
    return parts.join(" ");
  }

  fetchGameQuestions = async (stageId: string, category: QuestionCategory) => {
    try {
      const res = await apiClient.get<{ questions: IGameQuestion[] }>(
        `/gamification/stages/${stageId}/questions?category=${category}`,
      );
      const { questions } = res.data;
      this.questions = questions;
      if (questions.length <= 0) {
        this.loadingText.setText("No more questions!");
        return;
      }
      this.loadingText.setVisible(false);
      this.nextQuiz(this.quizIndex);
    } catch (err) {
      console.error(err);
      this.loadingText.setText("Error loading questions!");
    }
  };

  getQuestionHint = async (questionId: string, hintIndex: number) => {
    try {
      const res = await apiClient.post<{ hint: string; exp: number }>(
        `/gamification/questions/${questionId}/get_hint?index=${hintIndex}`,
      );
      return res.data;
    } catch (err) {
      console.error(err);
      this.resultText.setText("Error getting hint!");
    }
  };

  checkQuestionAnswer = async (questionId: string, selectedAnswer: string) => {
    try {
      const res = await apiClient.post<{
        correct: boolean;
        exp?: number;
        answer: string;
        message: string;
      }>(
        `/gamification/questions/${questionId}/check_result?answer=${selectedAnswer}`,
      );
      return res.data;
    } catch (err) {
      console.error(err);
      this.resultText.setText("Error checking result!");
    }
  };
}
