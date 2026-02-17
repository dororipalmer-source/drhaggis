/**
 * BootScene — generates all game textures procedurally using Phaser Graphics.
 * No external image assets required.
 */
export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    this._generateTextures();
    this.scene.start('Menu');
  }

  _generateTextures() {
    // ── Dr. Haggis (plushie hedgehog) ─────────────────────────────────────
    this._drawHaggis();

    // ── Apple enemy ────────────────────────────────────────────────────────
    this._drawApple();

    // ── Tiles & platforms ──────────────────────────────────────────────────
    this._drawTiles();

    // ── HUD icons ──────────────────────────────────────────────────────────
    this._drawHUD();

    // ── Background elements ────────────────────────────────────────────────
    this._drawBgElements();

    // ── Particles ─────────────────────────────────────────────────────────
    this._drawParticles();
  }

  // ── Dr. Haggis sprite (48×48) ─────────────────────────────────────────────
  _drawHaggis() {
    const SIZE = 48;
    const rt = this.add.renderTexture(0, 0, SIZE, SIZE).setVisible(false);
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // Body (plushie beige/brown)
    g.fillStyle(0xc8956c);
    g.fillEllipse(24, 28, 36, 30);

    // Spines (dark grey rows)
    g.fillStyle(0x333333);
    for (let i = 0; i < 6; i++) {
      g.fillTriangle(
        8 + i * 6, 20,
        11 + i * 6, 4,
        14 + i * 6, 20
      );
    }

    // Face
    g.fillStyle(0xe8c49a);
    g.fillEllipse(24, 30, 22, 18);

    // Snout
    g.fillStyle(0xf5dab8);
    g.fillEllipse(24, 34, 14, 10);

    // Nose
    g.fillStyle(0x1a1a1a);
    g.fillEllipse(24, 31, 5, 4);

    // Eyes
    g.fillStyle(0x111111);
    g.fillCircle(18, 27, 3);
    g.fillCircle(30, 27, 3);
    // Eye shine
    g.fillStyle(0xffffff);
    g.fillCircle(19, 26, 1);
    g.fillCircle(31, 26, 1);

    // Doctor's tiny white coat lapels
    g.fillStyle(0xffffff);
    g.fillTriangle(20, 32, 24, 38, 17, 42);
    g.fillTriangle(28, 32, 24, 38, 31, 42);

    // Red cross on coat
    g.fillStyle(0xcc2222);
    g.fillRect(22, 34, 4, 10);
    g.fillRect(19, 37, 10, 4);

    // Feet
    g.fillStyle(0xa06040);
    g.fillEllipse(17, 44, 12, 8);
    g.fillEllipse(31, 44, 12, 8);

    rt.draw(g, 0, 0);
    rt.saveTexture('haggis');
    g.destroy();
    rt.destroy();
  }

  // ── Apple enemy sprite (40×44) ────────────────────────────────────────────
  _drawApple() {
    const rt = this.add.renderTexture(0, 0, 40, 44).setVisible(false);
    const g = this.make.graphics({ x: 0, y: 0, add: false });

    // Body
    g.fillStyle(0xd92b2b);
    g.fillEllipse(20, 24, 36, 34);

    // Shine
    g.fillStyle(0xff6666, 0.6);
    g.fillEllipse(14, 14, 10, 8);

    // Stalk
    g.fillStyle(0x5a3010);
    g.fillRect(19, 3, 3, 9);

    // Leaf
    g.fillStyle(0x3a9c2f);
    g.fillEllipse(26, 7, 14, 8);

    // Angry eyes
    g.fillStyle(0xffffff);
    g.fillEllipse(13, 22, 9, 7);
    g.fillEllipse(27, 22, 9, 7);
    g.fillStyle(0x111111);
    g.fillEllipse(13, 23, 5, 5);
    g.fillEllipse(27, 23, 5, 5);
    // Angry eyebrows
    g.lineStyle(2, 0x111111);
    g.beginPath();
    g.moveTo(9, 18); g.lineTo(17, 20);
    g.moveTo(23, 20); g.lineTo(31, 18);
    g.strokePath();

    // Frown mouth
    g.lineStyle(2, 0x880000);
    g.beginPath();
    g.moveTo(13, 32); g.quadraticBezierTo(20, 28, 27, 32);
    g.strokePath();

    rt.draw(g, 0, 0);
    rt.saveTexture('apple');
    g.destroy();
    rt.destroy();
  }

  // ── Tiles ─────────────────────────────────────────────────────────────────
  _drawTiles() {
    // Ground tile (64×32) — IKEA-style beige laminate
    this._makeTile('tile_ground', 64, 32, (g) => {
      g.fillStyle(0xd4b483); g.fillRect(0, 0, 64, 32);
      g.lineStyle(1, 0xb89060);
      g.strokeRect(0, 0, 64, 32);
      // wood grain lines
      g.lineStyle(1, 0xc8a870, 0.5);
      for (let i = 4; i < 32; i += 8) {
        g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.strokePath();
      }
    });

    // Shelf tile (64×16) — IKEA-blue shelf
    this._makeTile('tile_shelf', 64, 16, (g) => {
      g.fillStyle(0x005f9e); g.fillRect(0, 0, 64, 16);
      g.fillStyle(0x0078c8); g.fillRect(2, 2, 60, 6);
      g.lineStyle(1, 0x003f6e); g.strokeRect(0, 0, 64, 16);
    });

    // Wall tile (64×64) — IKEA warehouse wall
    this._makeTile('tile_wall', 64, 64, (g) => {
      g.fillStyle(0xf5f0e8); g.fillRect(0, 0, 64, 64);
      g.lineStyle(1, 0xddd8d0);
      for (let y = 0; y < 64; y += 16) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(64, y); g.strokePath();
      }
      for (let x = 0; x < 64; x += 32) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 64); g.strokePath();
      }
    });
  }

  _makeTile(key, w, h, drawFn) {
    const rt = this.add.renderTexture(0, 0, w, h).setVisible(false);
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    drawFn(g);
    rt.draw(g, 0, 0);
    rt.saveTexture(key);
    g.destroy();
    rt.destroy();
  }

  // ── HUD icons ─────────────────────────────────────────────────────────────
  _drawHUD() {
    // Heart (life icon 24×24)
    this._makeTile('icon_heart', 24, 24, (g) => {
      g.fillStyle(0xff2244);
      g.fillCircle(8, 9, 7);
      g.fillCircle(16, 9, 7);
      g.fillTriangle(2, 12, 22, 12, 12, 22);
    });

    // Mini apple (20×20) for score icon
    this._makeTile('icon_apple', 20, 20, (g) => {
      g.fillStyle(0xd92b2b); g.fillEllipse(10, 12, 16, 14);
      g.fillStyle(0x5a3010); g.fillRect(9, 2, 2, 5);
      g.fillStyle(0x3a9c2f); g.fillEllipse(13, 5, 8, 5);
    });
  }

  // ── Background decoration elements ────────────────────────────────────────
  _drawBgElements() {
    // IKEA product box (80×60)
    this._makeTile('bg_box', 80, 60, (g) => {
      g.fillStyle(0xf5e8c0); g.fillRect(0, 0, 80, 60);
      g.lineStyle(2, 0xc8b080); g.strokeRect(0, 0, 80, 60);
      // IKEA-ish logo area
      g.fillStyle(0x005f9e); g.fillRect(5, 5, 70, 20);
      g.fillStyle(0xffcc00); g.fillRect(5, 5, 70, 20);
      // Product name placeholder lines
      g.fillStyle(0x888888);
      g.fillRect(10, 32, 60, 4);
      g.fillRect(20, 40, 40, 4);
      g.fillRect(15, 48, 50, 4);
    });

    // Trolley / shopping cart silhouette (60×50)
    this._makeTile('bg_trolley', 60, 50, (g) => {
      g.fillStyle(0xaaaaaa);
      // basket
      g.fillRect(10, 5, 40, 28);
      g.fillStyle(0x888888);
      g.strokeRect(10, 5, 40, 28);
      // handle
      g.lineStyle(4, 0x999999);
      g.beginPath(); g.moveTo(5, 5); g.lineTo(10, 5); g.strokePath();
      // wheels
      g.fillStyle(0x333333);
      g.fillCircle(18, 44, 6);
      g.fillCircle(42, 44, 6);
    });

    // Arrow sign (IKEA direction arrow) 120×40
    this._makeTile('bg_arrow', 120, 40, (g) => {
      g.fillStyle(0xffcc00); g.fillRect(0, 12, 90, 16);
      g.fillTriangle(90, 0, 120, 20, 90, 40);
    });
  }

  // ── Particle textures ─────────────────────────────────────────────────────
  _drawParticles() {
    // Small star particle
    this._makeTile('particle_star', 12, 12, (g) => {
      g.fillStyle(0xffdd00);
      g.fillTriangle(6, 0, 7, 4, 12, 4);
      g.fillTriangle(6, 0, 5, 4, 0, 4);
      g.fillTriangle(6, 12, 7, 8, 12, 8);
      g.fillTriangle(6, 12, 5, 8, 0, 8);
    });

    // Squish puff (white circle)
    this._makeTile('particle_puff', 8, 8, (g) => {
      g.fillStyle(0xffffff, 0.8); g.fillCircle(4, 4, 4);
    });
  }
}
