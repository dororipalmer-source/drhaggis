/**
 * DrHaggis — the player character.
 *
 * Controls:
 *   Mobile : virtual D-pad + jump button (injected by Level1Scene)
 *   Desktop: Arrow keys / WASD + Space / Up
 */
export default class DrHaggis extends Phaser.Physics.Arcade.Sprite {
  /** @param {Phaser.Scene} scene @param {number} x @param {number} y */
  constructor(scene, x, y) {
    super(scene, x, y, 'haggis');
    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setScale(1.8);
    this.setCollideWorldBounds(true);

    // Tighter physics body
    this.body.setSize(24, 28);
    this.body.setOffset(12, 16);

    // State
    this.lives = 3;
    this.score = 0;
    this.isInvincible = false;
    this._jumpCount = 0;        // double-jump support
    this._maxJumps = 2;
    this._jumpVelocity = -680;
    this._moveSpeed = 240;
    this._isAlive = true;

    // Virtual pad input flags (set by Level1Scene)
    this.padLeft = false;
    this.padRight = false;
    this.padJump = false;
    this._jumpWasDown = false;

    // Keyboard
    this._keys = scene.input.keyboard.createCursorKeys();
    this._wasd = scene.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.W,
    });

    this._buildAnimations(scene);
  }

  _buildAnimations(scene) {
    // Idle — slight bob using a tween, no spritesheet needed
    scene.tweens.add({
      targets: this,
      scaleY: 1.75,
      scaleX: 1.85,
      duration: 400,
      ease: 'Sine.InOut',
      yoyo: true,
      repeat: -1,
    });
  }

  /** Called every frame from Level1Scene.update() */
  update() {
    if (!this._isAlive) return;

    const keys = this._keys;
    const wasd = this._wasd;
    const onGround = this.body.blocked.down;

    if (onGround) this._jumpCount = 0;

    // ── Horizontal movement ─────────────────────────────────────────────────
    const goLeft  = keys.left.isDown  || wasd.left.isDown  || this.padLeft;
    const goRight = keys.right.isDown || wasd.right.isDown || this.padRight;

    if (goLeft) {
      this.setVelocityX(-this._moveSpeed);
      this.setFlipX(true);
    } else if (goRight) {
      this.setVelocityX(this._moveSpeed);
      this.setFlipX(false);
    } else {
      this.setVelocityX(0);
    }

    // ── Jump ────────────────────────────────────────────────────────────────
    const jumpDown = keys.up.isDown || keys.space.isDown || wasd.up.isDown || this.padJump;
    const jumpPressed = jumpDown && !this._jumpWasDown;
    this._jumpWasDown = jumpDown;

    if (jumpPressed && this._jumpCount < this._maxJumps) {
      this.setVelocityY(this._jumpVelocity);
      this._jumpCount++;
      this._playJumpFeedback();
    }

    // ── Visual tilt while airborne ──────────────────────────────────────────
    if (!onGround) {
      this.setAngle(this.body.velocity.y < 0 ? -8 : 8);
    } else {
      this.setAngle(0);
    }
  }

  _playJumpFeedback() {
    // Quick squish on jump
    this.scene.tweens.add({
      targets: this,
      scaleX: 1.4,
      scaleY: 2.1,
      duration: 80,
      yoyo: true,
      ease: 'Bounce.Out',
    });
  }

  /** Hit by an apple — flash and lose a life */
  hit() {
    if (this.isInvincible || !this._isAlive) return false;

    this.lives--;
    this.isInvincible = true;

    // Flash effect
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      duration: 100,
      yoyo: true,
      repeat: 6,
      onComplete: () => {
        this.alpha = 1;
        this.isInvincible = false;
      },
    });

    return true; // hit was registered
  }

  /** Stomp on an apple from above — bounce Dr. Haggis */
  stomp() {
    this.setVelocityY(-500);
    this.score += 100;
    this._jumpCount = 0;
  }

  die() {
    if (!this._isAlive) return;
    this._isAlive = false;
    this.setTint(0xff4444);
    this.scene.tweens.add({
      targets: this,
      y: this.y - 40,
      alpha: 0,
      duration: 600,
      ease: 'Cubic.Out',
      onComplete: () => this.scene.events.emit('playerDied'),
    });
  }
}
