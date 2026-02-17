/**
 * MenuScene — animated title screen for Dr. Haggis.
 */
export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create() {
    const { width, height } = this.scale;

    // ── Background ──────────────────────────────────────────────────────────
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a0a2e);

    // IKEA-ish store ambiance strip
    this.add.rectangle(width / 2, height * 0.72, width, height * 0.56, 0xf5f0e8);

    // Shelf strips
    [0.6, 0.72, 0.84].forEach(yRatio => {
      this.add.rectangle(width / 2, height * yRatio, width, 10, 0x005f9e);
    });

    // Floor
    this.add.rectangle(width / 2, height * 0.9, width, height * 0.2, 0xd4b483);

    // ── Title card (dark blue IKEA-ish box) ──────────────────────────────────
    const cardY = height * 0.22;
    this.add.rectangle(width / 2, cardY, width * 0.88, height * 0.32, 0x005f9e)
      .setStrokeStyle(4, 0xffcc00);

    // Yellow banner inside
    this.add.rectangle(width / 2, cardY + 30, width * 0.8, 36, 0xffcc00);

    // Title text
    this.add.text(width / 2, cardY - 48, 'DR. HAGGIS', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '52px',
      color: '#ffcc00',
      stroke: '#003366',
      strokeThickness: 6,
      align: 'center',
    }).setOrigin(0.5);

    this.add.text(width / 2, cardY + 30, 'SPIKY RESCUE', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '22px',
      color: '#005f9e',
      align: 'center',
    }).setOrigin(0.5);

    this.add.text(width / 2, cardY + 80, 'An Apple A Day…\nKeeps The Doctor Running!', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '16px',
      color: '#ffffff',
      align: 'center',
    }).setOrigin(0.5);

    // ── Dr. Haggis sprite bouncing ───────────────────────────────────────────
    const haggis = this.add.image(width / 2, height * 0.52, 'haggis').setScale(2.5);
    this.tweens.add({
      targets: haggis,
      y: height * 0.52 - 18,
      duration: 700,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });

    // ── Enemy apple (wandering) ──────────────────────────────────────────────
    const apple = this.add.image(width * 0.15, height * 0.66, 'apple').setScale(1.4);
    this.tweens.add({
      targets: apple,
      x: width * 0.85,
      duration: 3000,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });

    // ── Tap / click to start button ──────────────────────────────────────────
    const btn = this.add.rectangle(width / 2, height * 0.82, 280, 64, 0xffcc00)
      .setInteractive({ useHandCursor: true })
      .setStrokeStyle(4, 0xffffff);

    this.add.text(width / 2, height * 0.82, '▶  TAP TO PLAY', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '26px',
      color: '#005f9e',
    }).setOrigin(0.5).setDepth(1);

    // Pulse the button
    this.tweens.add({
      targets: btn,
      scaleX: 1.05,
      scaleY: 1.05,
      duration: 500,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });

    btn.on('pointerdown', () => this._startGame());
    // Also tap anywhere works
    this.input.on('pointerdown', () => this._startGame());
  }

  _startGame() {
    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('Level1');
      this.scene.launch('UI');
    });
  }
}
