/**
 * UIScene — HUD that runs in parallel with Level1Scene.
 * Displays lives (heart icons) and score.
 */
export default class UIScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UI', active: false });
  }

  create() {
    const { width } = this.scale;

    // Semi-transparent top bar
    this.add.rectangle(width / 2, 28, width, 56, 0x000000, 0.45);

    // Lives
    this._hearts = [];
    for (let i = 0; i < 3; i++) {
      const heart = this.add.image(26 + i * 34, 28, 'icon_heart').setScale(1);
      this._hearts.push(heart);
    }

    // Score
    this._scoreTxt = this.add.text(width - 16, 14, 'SCORE  0', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '20px',
      color: '#ffcc00',
    }).setOrigin(1, 0);

    // Level label
    this.add.text(width / 2, 14, 'LEVEL 1', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      color: '#ffffff',
      alpha: 0.7,
    }).setOrigin(0.5, 0);

    // Listen to game-level events
    this.game.events.on('statsUpdate', this._onStats, this);
  }

  _onStats({ lives, score }) {
    // Update hearts
    this._hearts.forEach((h, i) => {
      h.setAlpha(i < lives ? 1 : 0.2);
      h.setTint(i < lives ? 0xffffff : 0x666666);
    });

    // Update score (animate on change)
    const newText = `SCORE  ${score}`;
    if (this._scoreTxt.text !== newText) {
      this._scoreTxt.setText(newText);
      this.tweens.add({
        targets: this._scoreTxt,
        scaleX: 1.25,
        scaleY: 1.25,
        duration: 100,
        yoyo: true,
        ease: 'Back.Out',
      });
    }
  }

  shutdown() {
    this.game.events.off('statsUpdate', this._onStats, this);
  }
}
