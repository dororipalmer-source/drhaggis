/**
 * BootScene — generates all game textures procedurally using Phaser Graphics.
 * No external image assets required.
 *
 * Key: use graphics.generateTexture(key, w, h) — NOT renderTexture + saveTexture + destroy,
 * which destroys the underlying WebGL texture immediately.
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
    this._drawHaggis();
    this._drawApple();
    this._drawTiles();
    this._drawHUD();
    this._drawBgElements();
    this._drawParticles();
  }

  // ── Helper: draw → generateTexture → destroy ──────────────────────────────
  _makeTex(key, w, h, drawFn) {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    drawFn(g);
    g.generateTexture(key, w, h);
    g.destroy();
  }

  // ── Dr. Haggis sprite (48×48) ─────────────────────────────────────────────
  _drawHaggis() {
    this._makeTex('haggis', 48, 48, (g) => {
      // Body (plushie beige/brown)
      g.fillStyle(0xc8956c);
      g.fillEllipse(24, 28, 36, 30);

      // Spines (dark grey triangles on top)
      g.fillStyle(0x333333);
      for (let i = 0; i < 6; i++) {
        g.fillTriangle(8 + i * 6, 20, 11 + i * 6, 4, 14 + i * 6, 20);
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
    });
  }

  // ── Apple enemy sprite (40×44) ────────────────────────────────────────────
  _drawApple() {
    this._makeTex('apple', 40, 44, (g) => {
      // Body
      g.fillStyle(0xd92b2b);
      g.fillEllipse(20, 24, 36, 34);

      // Shine
      g.fillStyle(0xff6666);
      g.fillEllipse(14, 14, 10, 8);

      // Stalk
      g.fillStyle(0x5a3010);
      g.fillRect(19, 3, 3, 9);

      // Leaf
      g.fillStyle(0x3a9c2f);
      g.fillEllipse(26, 7, 14, 8);

      // Angry eyes (whites)
      g.fillStyle(0xffffff);
      g.fillEllipse(13, 22, 9, 7);
      g.fillEllipse(27, 22, 9, 7);
      // Pupils
      g.fillStyle(0x111111);
      g.fillEllipse(13, 23, 5, 5);
      g.fillEllipse(27, 23, 5, 5);

      // Angry eyebrows (V-shape lines)
      g.lineStyle(2, 0x111111);
      g.beginPath();
      g.moveTo(9, 18);
      g.lineTo(17, 20);
      g.strokePath();
      g.beginPath();
      g.moveTo(23, 20);
      g.lineTo(31, 18);
      g.strokePath();

      // Frown mouth (two lines forming a downward curve)
      g.lineStyle(2, 0x880000);
      g.beginPath();
      g.moveTo(13, 30);
      g.lineTo(20, 33);
      g.lineTo(27, 30);
      g.strokePath();
    });
  }

  // ── Tiles ─────────────────────────────────────────────────────────────────
  _drawTiles() {
    // Ground tile (64×32) — IKEA-style beige laminate
    this._makeTex('tile_ground', 64, 32, (g) => {
      g.fillStyle(0xd4b483);
      g.fillRect(0, 0, 64, 32);
      g.lineStyle(1, 0xb89060);
      g.strokeRect(0, 0, 64, 32);
      g.lineStyle(1, 0xc8a870);
      for (let i = 8; i < 32; i += 8) {
        g.beginPath(); g.moveTo(0, i); g.lineTo(64, i); g.strokePath();
      }
    });

    // Shelf tile (64×16) — IKEA-blue shelf
    this._makeTex('tile_shelf', 64, 16, (g) => {
      g.fillStyle(0x005f9e);
      g.fillRect(0, 0, 64, 16);
      g.fillStyle(0x0078c8);
      g.fillRect(2, 2, 60, 6);
      g.lineStyle(1, 0x003f6e);
      g.strokeRect(0, 0, 64, 16);
    });
  }

  // ── HUD icons ─────────────────────────────────────────────────────────────
  _drawHUD() {
    // Heart (life icon 24×24)
    this._makeTex('icon_heart', 24, 24, (g) => {
      g.fillStyle(0xff2244);
      g.fillCircle(8, 9, 7);
      g.fillCircle(16, 9, 7);
      g.fillTriangle(2, 12, 22, 12, 12, 22);
    });
  }

  // ── Background decoration elements ────────────────────────────────────────
  _drawBgElements() {
    // IKEA product box (80×60)
    this._makeTex('bg_box', 80, 60, (g) => {
      g.fillStyle(0xf5e8c0);
      g.fillRect(0, 0, 80, 60);
      g.lineStyle(2, 0xc8b080);
      g.strokeRect(0, 0, 80, 60);
      g.fillStyle(0xffcc00);
      g.fillRect(5, 5, 70, 20);
      g.fillStyle(0x888888);
      g.fillRect(10, 32, 60, 4);
      g.fillRect(20, 40, 40, 4);
      g.fillRect(15, 48, 50, 4);
    });

    // IKEA direction arrow (120×40)
    this._makeTex('bg_arrow', 120, 40, (g) => {
      g.fillStyle(0xffcc00);
      g.fillRect(0, 12, 90, 16);
      g.fillTriangle(90, 0, 120, 20, 90, 40);
    });
  }

  // ── Particle textures ─────────────────────────────────────────────────────
  _drawParticles() {
    // Small star
    this._makeTex('particle_star', 12, 12, (g) => {
      g.fillStyle(0xffdd00);
      g.fillTriangle(6, 0, 7, 4, 12, 4);
      g.fillTriangle(6, 0, 5, 4, 0, 4);
      g.fillTriangle(6, 12, 7, 8, 12, 8);
      g.fillTriangle(6, 12, 5, 8, 0, 8);
    });

    // Puff circle
    this._makeTex('particle_puff', 8, 8, (g) => {
      g.fillStyle(0xffffff);
      g.fillCircle(4, 4, 4);
    });
  }
}
