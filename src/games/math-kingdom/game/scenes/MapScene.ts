import { Scene } from "phaser";
import type AudioManager from "../utils/AudioManager";
import { MAP_LAYERS } from "../utils/constants";
import type UIScene from "./UIScene";

export class MapScene extends Scene {
  private width!: number;
  private height!: number;
  private gameBg!: Phaser.GameObjects.Image;
  private menuContainer!: Phaser.GameObjects.Container;
  private audioManager!: AudioManager;

  constructor() {
    super("MapScene");
  }

  create(): void {
    this.width = this.scale.width;
    this.height = this.scale.height;

    const ui = this.game.scene.getScene("UIScene") as UIScene;
    this.audioManager = ui.audioManager;

    this.cameras.main.fadeIn(500);

    this.optionContainer();

    this.gameBg = this.add.image(this.width / 2, this.height / 2, "kingdom");
    this.gameBg.setDisplaySize(this.width, this.height);
  }

  optionContainer(): void {
    this.menuContainer = this.add.container(0, 0);

    for (const key of Object.keys(MAP_LAYERS)) {
      const img = this.add.image(
        this.width / 2,
        this.height / 2,
        `${key}_layer`,
      );
      img.setDisplaySize(this.width, this.height);
      img.setInteractive({ useHandCursor: true, pixelPerfect: true });

      img.on("pointerup", (ev: any) => {
        this.audioManager.playSfx("click_sound");
        this.onCategoryClick(key);
      });

      this.menuContainer.add(img);
    }
  }

  startAddition(): void {
    const title = "Addition";

    const firstNumber = Math.floor(Math.random() * 10) + 1;
    const secondNumber = Math.floor(Math.random() * 10);
    const summetion = firstNumber + secondNumber;
    const optionsSet = new Set<number>();
    optionsSet.add(summetion);
    while (optionsSet.size < 4) {
      const rand = Math.floor(Math.random() * 20);
      optionsSet.add(rand);
    }
    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(summetion) + 1;

    const addition = {
      title: title,
      question: `What is ${firstNumber} + ${secondNumber}?`,
      options: options,
      answer: correctIndex,
      hints: [
        `If you have ${firstNumber} apples\nand get ${secondNumber} more, how\nmany apples do you\nhave?`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: addition });
  }

  startDivision(): void {
    const title = "Division";
    const divisor = Math.floor(Math.random() * 10) + 1;
    const quotient = Math.floor(Math.random() * 10) + 1;

    const dividend = divisor * quotient;
    const correctAnswer = quotient;

    const optionsSet = new Set<number>();
    optionsSet.add(correctAnswer);

    while (optionsSet.size < 4) {
      const rand = Math.floor(Math.random() * 12) + 1;
      optionsSet.add(rand);
    }

    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(correctAnswer) + 1;

    const addition = {
      title: title,
      question: `What is ${dividend} ÷ ${divisor}?`,
      options: options,
      answer: correctIndex,
      hints: [
        `Division is splitting\ninto equal parts.`,
        `Think: how many times\ndoes ${divisor} fit into \n${dividend}?`,
        `Share ${divisor} candies equally\namong ${dividend} children.\nHow many each?`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: addition });
  }

  startFraction(): void {
    const title = "Fraction";
    let question,
      correctAnswer,
      options = [],
      correctIndex;

    let numerator = Math.floor(Math.random() * 4) + 1;
    const denominator = Math.floor(Math.random() * 4) + 2;
    if (numerator >= denominator) numerator = denominator - 1;

    const number = Math.floor(Math.random() * 10) * denominator;

    question = `What is ${numerator}/${denominator} of ${number}?`;

    correctAnswer = (numerator / denominator) * number;

    const optionsSet = new Set<number>();
    optionsSet.add(correctAnswer);
    while (optionsSet.size < 4) {
      const rand = Math.floor(Math.random() * 20) + 1;
      optionsSet.add(rand);
    }
    options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    correctIndex = options.indexOf(correctAnswer) + 1;

    const fraction = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `${denominator} book costs ${number}.\nHow much do ${numerator}\nbook cost?`,
        `You walk ${number} km in ${denominator}\ndays. How far do you\nwalk in ${numerator} day?`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: fraction });
  }

  startGeometry(): void {
    const geo = [
      {
        title: "Geometry",
        question: "How many sides does\na triangle have?",
        options: [4, 3, 1, 2],
        answer: 2,
        hints: ["A triangle has three sides."],
        bgTexture: "geometry",
      },
      {
        title: "Geometry",
        question: "Which shape has 4\nequal sides?",
        options: ["Rectangle", "Square", "Circle", "Triangle"],
        answer: 2,
        hints: ["A square has all sides equal."],
        bgTexture: "geometry",
      },
      {
        title: "Geometry",
        question: "Which shape is round?",
        options: ["Rectangle", "Triangle", "Circle", "Square"],
        answer: 3,
        hints: ["A circle has no corners."],
        bgTexture: "geometry",
      },
      {
        title: "Geometry",
        question: "How many corners does\na rectangle have?",
        options: [2, 3, 4, 5],
        answer: 3,
        hints: ["A rectangle has four corners."],
        bgTexture: "geometry",
      },
    ];

    const addition = geo[Math.floor(Math.random() * geo.length)];

    this.scene.start("Game", { data: addition });
  }

  startMultiplication(): void {
    const title = "Multiplication";
    const firstNumber = Math.floor(Math.random() * 10) + 1;
    const secondNumber = Math.floor(Math.random() * 10) + 1;

    const product = firstNumber * secondNumber;
    const optionsSet = new Set<number>();
    optionsSet.add(product);

    while (optionsSet.size < 4) {
      const rand = Math.floor(Math.random() * 100) + 1;
      optionsSet.add(rand);
    }

    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(product) + 1;

    const addition = {
      title: title,
      question: `What is ${firstNumber} × ${secondNumber}?`,
      options: options,
      answer: correctIndex,
      hints: [
        `If one box has ${firstNumber}\npencils how many pencils in\n${secondNumber} boxes?`,
        `Think of adding ${firstNumber} to\nitself ${secondNumber} times.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: addition });
  }

  startPercent(): void {
    const title = "Percentage";

    const type = Math.floor(Math.random() * 3);

    let question,
      correctAnswer,
      options = [],
      correctIndex;

    let number = Math.floor(Math.random() * 100) + 10;
    const percent = [5, 10, 15, 20, 25, 50][Math.floor(Math.random() * 6)];

    if (type === 0) {
      while ((number * percent) % 100 !== 0) {
        number = Math.floor(Math.random() * 100) + 10;
      }
      correctAnswer = (number * percent) / 100;
      question = `What is ${percent}% of ${number}?`;
    } else if (type === 1) {
      while ((number * percent) % 100 !== 0) {
        number = Math.floor(Math.random() * 100) + 10;
      }
      correctAnswer = number + (number * percent) / 100;
      question = `Increase ${number} by ${percent}%`;
    } else {
      while ((number * percent) % 100 !== 0) {
        number = Math.floor(Math.random() * 100) + 10;
      }
      correctAnswer = number - (number * percent) / 100;
      question = `Decrease ${number} by ${percent}%`;
    }

    const optionsSet = new Set<number>();
    optionsSet.add(correctAnswer);
    while (optionsSet.size < 4) {
      const rand = Math.floor(correctAnswer - 10 + Math.random() * 21);
      if (rand > 0) optionsSet.add(rand);
    }
    options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    correctIndex = options.indexOf(correctAnswer) + 1;

    const data = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Percent means\n"out of 100".`,
        `Use deviation and\nmultiplication to calculate\nthe percentage.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: data });
  }

  startDecimals(): void {
    console.log("decimals game started");
  }

  startArchipelago(): void {
    console.log("Archipelago game started");
  }

  startStatistics(): void {
    console.log("Statistics game started");
  }

  startAlgebra(): void {
    const title = "Algebra";

    const type = Math.floor(Math.random() * 2);

    let question,
      correctAnswer,
      options = [],
      correctIndex;

    if (type === 0) {
      const a = Math.floor(Math.random() * 5) + 1;
      const b = Math.floor(Math.random() * 10) + 1;
      const x = Math.floor(Math.random() * 10) + 1;

      if (Math.random() < 0.5) {
        const c = x + b;
        question = `Solve: x + ${b} = ${c}`;
      } else {
        const c = a * x;
        question = `Solve: ${a}x = ${c}`;
      }

      correctAnswer = x;

      const optionsSet = new Set<number>();
      optionsSet.add(correctAnswer);
      while (optionsSet.size < 4) {
        const rand = Math.floor(Math.random() * 20) + 1;
        optionsSet.add(rand);
      }
      options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
      correctIndex = options.indexOf(correctAnswer) + 1;
    } else {
      const x = Math.floor(Math.random() * 10) + 1;
      const a = Math.floor(Math.random() * 5) + 1;
      const b = Math.floor(Math.random() * 10) + 1;

      question = `If x = ${x},\nwhat is ${a}x + ${b}?`;

      correctAnswer = a * x + b;

      const optionsSet = new Set<number>();
      optionsSet.add(correctAnswer);
      while (optionsSet.size < 4) {
        const rand = Math.floor(Math.random() * 30) + 1;
        optionsSet.add(rand);
      }
      options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
      correctIndex = options.indexOf(correctAnswer) + 1;
    }

    const algebra = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Move numbers to the other\nside to isolate\nx.`,
        `Perform inverse operations\nto find x.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: algebra });
  }

  startSubtraction(): void {
    const title = "Subtraction";

    const firstNumber = Math.floor(Math.random() * 20) + 1;
    const secondNumber = Math.floor(Math.random() * firstNumber);
    const summetion = firstNumber - secondNumber;

    const optionsSet = new Set<number>();
    optionsSet.add(summetion);

    while (optionsSet.size < 4) {
      const rand = Math.floor(Math.random() * 20);
      optionsSet.add(rand);
    }

    const options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(summetion) + 1;

    const addition = {
      title: title,
      question: `What is ${firstNumber} - ${secondNumber}?`,
      options: options,
      answer: correctIndex,
      hints: [
        `If you have ${firstNumber} sweet\nand eat ${secondNumber}, how\nmany are left?`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: addition });
  }

  startRatio(): void {
    const title = "Ratio";

    const type = Math.floor(Math.random() * 2);
    let question,
      correctAnswer,
      options = [],
      correctIndex;

    if (type === 0) {
      const a = Math.floor(Math.random() * 10) + 2;
      const b = a * (Math.floor(Math.random() * 5) + 2);

      question = `Simplify the ratio ${a} : ${b}`;
      const gcd = (x: number, y: number): number =>
        y === 0 ? x : gcd(y, x % y);
      const divisor = gcd(a, b);
      correctAnswer = `${a / divisor} : ${b / divisor}`;

      const optionsSet = new Set<string>();
      optionsSet.add(correctAnswer);
      while (optionsSet.size < 4) {
        const randA = Math.floor(Math.random() * 10) + 1;
        const randB = Math.floor(Math.random() * 20) + 1;
        optionsSet.add(`${randA} : ${randB}`);
      }
      options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
      correctIndex = options.indexOf(correctAnswer) + 1;
    } else {
      const total = Math.floor(Math.random() * 100) + 20;
      const r1 = Math.floor(Math.random() * 5) + 1;
      const r2 = Math.floor(Math.random() * 5) + 1;
      const sum = r1 + r2;

      question = `Share ${total} in the ratio ${r1} : ${r2}`;
      correctAnswer = `${(total * r1) / sum} : ${(total * r2) / sum}`;

      const optionsSet = new Set<string>();
      optionsSet.add(correctAnswer);
      while (optionsSet.size < 4) {
        const rand1 = Math.floor(Math.random() * total);
        const rand2 = total - rand1;
        optionsSet.add(`${rand1} : ${rand2}`);
      }
      options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
      correctIndex = options.indexOf(correctAnswer) + 1;
    }

    const ratio = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Divide both parts by their greatest common factor.`,
        `Add parts to find total, then split accordingly.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: ratio });
  }

  startGeometrySenior(): void {
    const title = "Geometry";

    const type = Math.floor(Math.random() * 3);
    let question,
      correctAnswer,
      options = [],
      correctIndex;

    if (type === 0) {
      question = `What is the sum of angles in a triangle?`;
      correctAnswer = 180;
      options = [180, 90, 360, 270];
    } else if (type === 1) {
      question = `How many degrees is a right angle?`;
      correctAnswer = 90;
      options = [90, 180, 45, 60];
    } else {
      const side = Math.floor(Math.random() * 10) + 2;
      question = `Find the perimeter of a square with side ${side} cm`;
      correctAnswer = side * 4;
      options = [
        correctAnswer,
        correctAnswer + 2,
        correctAnswer - 2,
        correctAnswer + 5,
      ];
    }

    options.sort(() => Math.random() - 0.5);
    correctIndex = options.indexOf(correctAnswer) + 1;

    const geometry = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Sum of angles in a triangle is always 180°.`,
        `Perimeter = sum of all sides.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: geometry });
  }

  startQuadratic(): void {
    const title = "Quadratic Equations";

    const type = Math.floor(Math.random() * 3);
    let question,
      correctAnswer,
      options = [],
      correctIndex;

    if (type === 0) {
      const n = Math.floor(Math.random() * 10) + 1;
      question = `Solve: x² = ${n * n}`;
      correctAnswer = n;
    } else if (type === 1) {
      const n = Math.floor(Math.random() * 10) + 1;
      question = `Solve: x² - ${n * n} = 0`;
      correctAnswer = n;
    } else {
      const n = Math.floor(Math.random() * 10) + 1;
      question = `Solve: x² + ${n}x = 0`;
      correctAnswer = 0;
    }

    const optionsSet = new Set<number>();
    optionsSet.add(correctAnswer);
    while (optionsSet.size < 4) {
      optionsSet.add(Math.floor(Math.random() * 20));
    }
    options = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    correctIndex = options.indexOf(correctAnswer) + 1;

    const quadratic = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [`Try factoring the equation.`, `Remember x² = n → x = √n.`],
      bgTexture: title,
    };

    this.scene.start("Game", { data: quadratic });
  }

  startSimultaneous(): void {
    const title = "Simultaneous Equations";

    const x = Math.floor(Math.random() * 10) + 1;
    const y = Math.floor(Math.random() * 10) + 1;

    const question = `Solve:\nx + y = ${x + y}\nx - y = ${x - y}`;
    const correctAnswer = `${x} , ${y}`;

    const optionsSet = new Set<string>();
    optionsSet.add(correctAnswer);
    while (optionsSet.size < 4) {
      const randX = Math.floor(Math.random() * 20);
      const randY = Math.floor(Math.random() * 20);
      optionsSet.add(`${randX} , ${randY}`);
    }

    const options = Array.from(optionsSet);
    options.sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(correctAnswer) + 1;

    const simultaneous = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Add or subtract the equations to find x and y.`,
        `Use elimination or substitution method.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: simultaneous });
  }

  startPythagoras(): void {
    const title = "Pythagoras Theorem";

    const type = Math.floor(Math.random() * 2);
    let a, b, c, question, correctAnswer;

    if (type === 0) {
      a = 3;
      b = 4;
      correctAnswer = Math.sqrt(a * a + b * b);
      question = `A triangle has sides ${a} cm and ${b} cm. Find the hypotenuse.`;
    } else {
      c = 13;
      a = 5;
      correctAnswer = Math.sqrt(c * c - a * a);
      question = `The hypotenuse is ${c} cm and one side is ${a} cm. Find the other side.`;
    }

    const optionsSet = new Set<number>();
    optionsSet.add(correctAnswer);
    while (optionsSet.size < 4) {
      optionsSet.add(Math.floor(Math.random() * 20) + 1);
    }

    const options = Array.from(optionsSet);
    options.sort(() => Math.random() - 0.5);
    const correctIndex = options.indexOf(correctAnswer) + 1;

    const pythagoras = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Use a² + b² = c².`,
        `Rearrange formula if hypotenuse or side is missing.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: pythagoras });
  }

  startProbability(): void {
    const title = "Probability";

    const type = Math.floor(Math.random() * 2);
    let question,
      correctAnswer,
      options = [],
      correctIndex;

    if (type === 0) {
      question = `A fair die is rolled. What is the probability of getting a 6?`;
      correctAnswer = "1/6";
      options = ["1/6", "1/2", "1/3", "1/4"];
    } else {
      question = `What is the probability of getting an even number on a die?`;
      correctAnswer = "1/2";
      options = ["1/2", "1/6", "1/3", "2/3"];
    }

    options.sort(() => Math.random() - 0.5);
    correctIndex = options.indexOf(correctAnswer) + 1;

    const probability = {
      title: title,
      question: question,
      options: options,
      answer: correctIndex,
      hints: [
        `Count the favorable outcomes.`,
        `Divide by total number of possible outcomes.`,
      ],
      bgTexture: title,
    };

    this.scene.start("Game", { data: probability });
  }

  onCategoryClick(category: string): void {
    this.cameras.main.fadeOut(300);
    this.time.delayedCall(300, () => {
      if (category === "home") {
        this.scene.start("MenuScene");
      } else {
        this.scene.start("GameScene", { category: category });
      }
    });
  }
}
