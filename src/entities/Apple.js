/**
 * Apple — the enemy.
 * Patrols its platform back and forth, bouncing off walls/edges.
 * Can be defeated by Dr. Haggis stomping from above.
 */
export default class Apple extends Phaser.Physics.Arcade.Sprite {
  /** @param {Phaser.Scene} scene @param {number} x @param {number} y */
  constructor(scene, x, y) {
    super(scene, x, y, 'apple');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setScale(1.4);
    this.body.setSize(28, 32);
    this.body.setOffset(6, 6);

    this._speed = Phaser.Math.Between(80, 130);
    this._alive = true;

    this.setVelocityX(this._speed);
    this._bobTween = this._startBob(scene);
  }

  _startBob(scene) {
    return scene.tweens.add({
      targets: this,
      y: this.y - 6,
      duration: 500,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });
  }

  update() {
    if (!this._alive) return;

    // Reverse on hitting a wall
    if (this.body.blocked.right) {
      this.setVelocityX(-this._speed);
      this.setFlipX(true);
    } else if (this.body.blocked.left) {
      this.setVelocityX(this._speed);
      this.setFlipX(false);
    }
  }

  /** Called when Dr. Haggis stomps this apple from above. */
  defeat() {
    if (!this._alive) return;
    this._alive = false;
    this._bobTween.stop();

    // Squash animation then destroy
    this.scene.tweens.add({
      targets: this,
      scaleY: 0.15,
      scaleX: 2.0,
      alpha: 0,
      duration: 350,
      ease: 'Cubic.In',
      onComplete: () => {
        this._spawnStars();
        this.destroy();
      },
    });
  }

  _spawnStars() {
    const emitter = this.scene.add.particles(this.x, this.y, 'particle_star', {
      speed: { min: 80, max: 200 },
      angle: { min: 0, max: 360 },
      scale: { start: 1, end: 0 },
      lifespan: 500,
      quantity: 8,
    });
    this.scene.time.delayedCall(600, () => emitter.destroy());
  }
}
