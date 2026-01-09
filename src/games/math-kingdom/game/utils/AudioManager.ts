import Phaser from "phaser";

const SoundKeys = ["click_sound"] as const;
const MusicKeys = ["game_music"] as const;

export type SoundKeys = (typeof SoundKeys)[number];
export type MusicKeys = (typeof MusicKeys)[number];

export default class AudioManager extends Phaser.GameObjects.Container {
  sfxSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();
  musicSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();
  sourceSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();

  npcSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();
  extraSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();
  characterSounds: Map<string, Phaser.Sound.WebAudioSound> = new Map();

  sfxVolume = 1;
  musicVolume = 1;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.setDepth(9999);
    scene.add.existing(this);

    const sv = localStorage.getItem("MkSoundVolume");
    this.sfxVolume = sv ? parseFloat(sv) : 1;
    const mv = localStorage.getItem("MkMusicVolume");
    this.musicVolume = mv ? parseFloat(mv) : 1;
  }

  create() {
    this.addBGMusic();
    this.addButtonSounds();
    // this.addCharacterSounds();

    this.playMusic("game_music");
  }

  addBGMusic() {
    this.scene.sound.setListenerPosition(0, 0);
    for (const key of MusicKeys) {
      const sound = this.scene.sound.add(`${key}`, {
        loop: true,
        volume: this.musicVolume,
      }) as Phaser.Sound.WebAudioSound;

      this.musicSounds.set(`${key}`, sound);
    }
  }

  addButtonSounds() {
    for (const key of SoundKeys) {
      const sound = this.scene.sound.add(`${key}`, {
        volume: this.sfxVolume,
      }) as Phaser.Sound.WebAudioSound;
      this.sfxSounds.set(`${key}`, sound);
    }
  }

  playSfx(key: SoundKeys, iip = false) {
    if (document.hasFocus()) {
      const music = this.sfxSounds.get(key);
      if (music && (!iip || !music.isPlaying)) {
        music.play();
      }
    }
  }

  playMusic(key: MusicKeys) {
    const music = this.musicSounds.get(key);
    if (music && music.isPlaying) return;
    this.musicSounds.forEach((sound) => {
      if (sound.isPlaying) sound.stop();
    });
    if (music) {
      music.play();
    }
  }

  playSourceSound(
    key: string,
    loop: boolean,
    source: Phaser.Types.Sound.SpatialSoundConfig,
  ) {
    const sound = this.scene.sound.add(key, {
      volume: this.sfxVolume,
    }) as Phaser.Sound.WebAudioSound;
    sound.play({ loop, source });
    const count = this.sourceSounds.size;
    this.sourceSounds.set(`${key}-${count}`, sound);
  }

  updateSfxVolume(value: number) {
    this.sfxVolume = value;
    localStorage.setItem("MkSoundVolume", value.toString());
    this.sfxSounds.forEach((sound) => {
      sound.setVolume(value);
    });

    this.sourceSounds.forEach((sound) => {
      sound.setVolume(value);
    });
  }

  updateMusicVolume(value: number) {
    this.musicVolume = value;
    localStorage.setItem("MkMusicVolume", value.toString());
    this.musicSounds.forEach((sound) => {
      sound.setVolume(value);
    });
  }

  updateFlowingSource(x: number, y: number) {
    this.sfxSounds.forEach((sound) => {
      sound.spatialSource = {
        x: x,
        y: y,
      };
    });
    this.musicSounds.forEach((sound) => {
      sound.spatialSource = {
        x: x,
        y: y,
      };
    });
  }

  stopAllMusics() {
    this.musicSounds.forEach((sound) => {
      sound.stop();
    });
    this.sourceSounds.forEach((sound) => {
      sound.stop();
    });
  }
}
