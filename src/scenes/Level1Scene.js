import DrHaggis from '../entities/DrHaggis.js';
import Apple from '../entities/Apple.js';

/**
 * Level1Scene — "Trapped in IKEA"
 *
 * Layout (world is 480×2400, viewport is 480×854):
 *   • Warehouse-style background (walls, shelves, directional arrows)
 *   • Tilemapped platforms built from static groups
 *   • Apple enemies patrol platforms
 *   • Scrolling camera follows Dr. Haggis vertically (player climbs up)
 *   • Goal: reach the EXIT sign at the top
 */
export default class Level1Scene extends Phaser.Scene {
  constructor() {
    super('Level1');
  }

  // ── create ─────────────────────────────────────────────────────────────────
  create() {
    const W = 480;
    const H = 2400; // tall scrolling world

    this.worldWidth  = W;
    this.worldHeight = H;

    this.physics.world.setBounds(0, 0, W, H);

    // ── Background ──────────────────────────────────────────────────────────
    this._buildBackground(W, H);

    // ── Platforms ───────────────────────────────────────────────────────────
    this.platforms = this.physics.add.staticGroup();
    this._buildLevel(W, H);

    // ── Player ──────────────────────────────────────────────────────────────
    this.player = new DrHaggis(this, W / 2, H - 80);
    this.player.setDepth(10);

    // ── Enemies ─────────────────────────────────────────────────────────────
    this.apples = this.physics.add.group();
    this._spawnApples();

    // ── Colliders ───────────────────────────────────────────────────────────
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.apples, this.platforms);

    // Player vs Apple
    this.physics.add.overlap(
      this.player,
      this.apples,
      this._handleAppleCollision,
      null,
      this
    );

    // ── Camera ──────────────────────────────────────────────────────────────
    this.cameras.main.setBounds(0, 0, W, H);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setDeadzone(W * 0.6, 120);
    this.cameras.main.fadeIn(500);

    // ── Virtual D-pad (mobile) ───────────────────────────────────────────────
    this._buildVirtualPad();

    // ── Events ──────────────────────────────────────────────────────────────
    this.events.once('playerDied', this._onPlayerDied, this);

    // ── UI channel ──────────────────────────────────────────────────────────
    // Emit initial stats so UIScene can render them
    this.time.delayedCall(100, () => {
      this._emitStats();
    });
  }

  // ── update ────────────────────────────────────────────────────────────────
  update() {
    this.player.update();
    this.apples.getChildren().forEach(a => a.update());

    // Fall off world → die
    if (this.player.y > this.worldHeight + 100) {
      this.player.die();
    }

    // Reached the top → win
    if (this.player.y < 160) {
      this._onLevelComplete();
    }

    this._emitStats();
  }

  // ── Level layout ──────────────────────────────────────────────────────────
  _buildLevel(W, H) {
    const addPlatform = (x, y, cols, type = 'tile_ground') => {
      for (let i = 0; i < cols; i++) {
        const tile = this.platforms.create(x + i * 64, y, type);
        tile.setScale(1);
        tile.refreshBody();
      }
    };

    const addShelf = (x, y, cols) => addPlatform(x, y, cols, 'tile_shelf');

    // ── Floor ───────────────────────────────────────────────────────────────
    for (let x = 0; x < W; x += 64) addPlatform(x, H - 32, 1);

    // ── Platforms bottom → top (y decreases going up) ───────────────────────
    // Section 1 — ground level shelves
    addShelf(0,   H - 160, 3);
    addShelf(224, H - 160, 3);

    addShelf(80,  H - 300, 4);
    addShelf(288, H - 300, 2);

    addPlatform(0,   H - 440, 3);
    addPlatform(192, H - 440, 3);

    addShelf(96,  H - 580, 4);
    addShelf(288, H - 580, 2);

    addPlatform(0,   H - 720, 2);
    addPlatform(192, H - 720, 4);

    // Section 2 — mid store
    addShelf(32,  H - 880, 3);
    addShelf(256, H - 880, 3);

    addPlatform(128, H - 1020, 3);
    addPlatform(0,   H - 1020, 2);

    addShelf(64,  H - 1160, 4);
    addShelf(288, H - 1160, 2);

    addPlatform(0,   H - 1300, 3);
    addPlatform(224, H - 1300, 3);

    addShelf(96,  H - 1440, 5);

    addPlatform(0,   H - 1580, 3);
    addPlatform(256, H - 1580, 3);

    // Section 3 — upper store
    addShelf(32,  H - 1720, 4);
    addShelf(256, H - 1720, 3);

    addPlatform(128, H - 1860, 3);

    addShelf(0,   H - 2000, 3);
    addShelf(224, H - 2000, 3);

    addPlatform(64,  H - 2140, 5);

    addShelf(0,   H - 2280, 3);
    addShelf(256, H - 2280, 3);

    // ── EXIT platform at the top ─────────────────────────────────────────────
    addPlatform(96, 160, 5, 'tile_shelf');
  }

  // ── Apple spawn points ────────────────────────────────────────────────────
  _spawnApples() {
    const H = this.worldHeight;
    const spawnPoints = [
      [80,  H - 200],  [320, H - 200],
      [120, H - 340],  [300, H - 340],
      [50,  H - 470],  [240, H - 470],
      [100, H - 615],  [320, H - 615],
      [200, H - 755],  [80,  H - 755],
      [140, H - 915],  [300, H - 915],
      [80,  H - 1055], [220, H - 1055],
      [100, H - 1195], [320, H - 1195],
      [160, H - 1335],
      [120, H - 1475], [300, H - 1475],
      [80,  H - 1615], [280, H - 1615],
      [160, H - 1755], [320, H - 1755],
      [100, H - 1895],
      [80,  H - 2035], [300, H - 2035],
      [160, H - 2175],
      [80,  H - 2315], [280, H - 2315],
    ];

    spawnPoints.forEach(([x, y]) => {
      const apple = new Apple(this, x, y);
      this.apples.add(apple, true);
    });
  }

  // ── Background ────────────────────────────────────────────────────────────
  _buildBackground(W, H) {
    const bg = this.add.graphics().setDepth(-10);

    // Wall base colour
    bg.fillStyle(0xf5f0e8);
    bg.fillRect(0, 0, W, H);

    // Horizontal warehouse stripe every 160px
    for (let y = 0; y < H; y += 160) {
      bg.fillStyle(0xeeeae0, 0.5);
      bg.fillRect(0, y, W, 80);
    }

    // Vertical rack lines
    bg.lineStyle(2, 0xc8c0b0, 0.4);
    for (let x = 64; x < W; x += 64) {
      bg.beginPath(); bg.moveTo(x, 0); bg.lineTo(x, H); bg.strokePath();
    }

    // IKEA-blue stripe on sides
    bg.fillStyle(0x005f9e, 0.18);
    bg.fillRect(0, 0, 8, H);
    bg.fillRect(W - 8, 0, 8, H);

    // Decorative boxes on bg every 400px (non-collidable)
    for (let y = 200; y < H - 200; y += 400) {
      const box = this.add.image(20, y, 'bg_box').setOrigin(0, 0.5).setDepth(-9).setAlpha(0.6);
      const box2 = this.add.image(W - 20, y, 'bg_box').setOrigin(1, 0.5).setDepth(-9).setAlpha(0.6);
    }

    // IKEA-style direction arrows along walls
    for (let y = 300; y < H - 300; y += 600) {
      this.add.image(W / 2, y, 'bg_arrow').setDepth(-8).setAlpha(0.25);
    }

    // EXIT sign at the very top
    const exitBg = this.add.rectangle(W / 2, 80, 200, 50, 0x009f0f).setDepth(5);
    this.add.text(W / 2, 80, '🚪  EXIT', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '28px',
      color: '#ffffff',
    }).setOrigin(0.5).setDepth(6);
    this.tweens.add({
      targets: exitBg,
      alpha: 0.5,
      duration: 600,
      yoyo: true,
      repeat: -1,
    });

    // Level title banner
    const titleBg = this.add.rectangle(W / 2, H - 50, W, 40, 0x005f9e).setDepth(5);
    this.add.text(W / 2, H - 50, 'LEVEL 1  —  IKEA ESCAPE', {
      fontFamily: 'Arial Black, Arial',
      fontSize: '16px',
      color: '#ffcc00',
    }).setOrigin(0.5).setDepth(6);
  }

  // ── Virtual D-pad ─────────────────────────────────────────────────────────
  _buildVirtualPad() {
    const cam = this.cameras.main;
    const padAlpha = 0.55;
    const BIG = 70;
    const JUMP_SIZE = 80;

    // We need controls fixed to camera — use setScrollFactor(0) trick
    const depth = 20;

    // Left arrow
    const btnLeft = this._makeButton(50, 780, BIG, 0x222244, '◀', depth);
    // Right arrow
    const btnRight = this._makeButton(140, 780, BIG, 0x222244, '▶', depth);
    // Jump button (right side)
    const btnJump = this._makeButton(400, 760, JUMP_SIZE, 0x005f9e, '▲\nJUMP', depth);

    [btnLeft, btnRight, btnJump].forEach(b => {
      b.bg.setAlpha(padAlpha).setScrollFactor(0);
      b.label.setScrollFactor(0);
    });

    // Input handlers
    btnLeft.bg.on('pointerdown',  () => { this.player.padLeft = true; });
    btnLeft.bg.on('pointerup',    () => { this.player.padLeft = false; });
    btnLeft.bg.on('pointerout',   () => { this.player.padLeft = false; });

    btnRight.bg.on('pointerdown', () => { this.player.padRight = true; });
    btnRight.bg.on('pointerup',   () => { this.player.padRight = false; });
    btnRight.bg.on('pointerout',  () => { this.player.padRight = false; });

    btnJump.bg.on('pointerdown',  () => { this.player.padJump = true; });
    btnJump.bg.on('pointerup',    () => { this.player.padJump = false; });
    btnJump.bg.on('pointerout',   () => { this.player.padJump = false; });
  }

  _makeButton(x, y, size, color, label, depth) {
    const bg = this.add.circle(x, y, size / 2, color)
      .setInteractive({ useHandCursor: true })
      .setDepth(depth)
      .setStrokeStyle(2, 0xffffff, 0.6);

    const lbl = this.add.text(x, y, label, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '20px',
      color: '#ffffff',
      align: 'center',
    }).setOrigin(0.5).setDepth(depth + 1);

    return { bg, label: lbl };
  }

  // ── Collision handlers ────────────────────────────────────────────────────
  _handleAppleCollision(player, apple) {
    // Stomping: player falling AND top of player above midpoint of apple
    const stomping = player.body.velocity.y > 0 &&
                     player.body.bottom < apple.body.center.y + 8;

    if (stomping) {
      apple.defeat();
      player.stomp();
      this._emitStats();
    } else {
      if (player.hit()) {
        this._emitStats();
        if (player.lives <= 0) {
          player.die();
        }
      }
    }
  }

  // ── Level complete ────────────────────────────────────────────────────────
  _onLevelComplete() {
    if (this._levelDone) return;
    this._levelDone = true;

    this.cameras.main.fadeOut(600, 255, 255, 255);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.stop('UI');
      this.scene.start('Menu'); // placeholder — go back to menu with score
    });
  }

  // ── Player died ───────────────────────────────────────────────────────────
  _onPlayerDied() {
    this.time.delayedCall(1200, () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.stop('UI');
        this.scene.restart();
      });
    });
  }

  // ── Broadcast stats to UIScene ────────────────────────────────────────────
  _emitStats() {
    this.game.events.emit('statsUpdate', {
      lives: this.player.lives,
      score: this.player.score,
    });
  }
}
