import Phaser from 'phaser';
import type { ItemKind, Look } from './data/night1';

/** The service window with a claimant standing behind the glass. */
export function drawWindow(scene: Phaser.Scene, x: number, y: number, w: number, h: number, look: Look | null) {
  const c = scene.add.container(x, y);
  const g = scene.add.graphics();
  // Platform beyond the glass.
  g.fillStyle(0x0b1018, 1).fillRect(0, 0, w, h);
  g.fillStyle(0x121a26, 1).fillRect(0, h * 0.62, w, h * 0.38);
  // Overhead light pool.
  g.fillStyle(0xe8dcb0, 0.06).fillTriangle(w / 2, 0, w * 0.1, h, w * 0.9, h);
  c.add(g);

  if (look) {
    const fig = scene.add.graphics();
    const scale = look.height;
    const headR = 26 * (look.height < 0.7 ? 1.05 : 1);
    const baseY = h;
    const bodyH = 150 * scale;
    const bodyW = 120 * (look.height < 0.7 ? 0.7 : 1);
    const cx = w / 2;
    fig.fillStyle(look.color, 1);
    fig.fillRoundedRect(cx - bodyW / 2, baseY - bodyH, bodyW, bodyH, { tl: 28, tr: 28, bl: 0, br: 0 });
    const headY = baseY - bodyH - headR + 6;
    fig.fillCircle(cx, headY, headR);
    if (look.hat) {
      fig.fillStyle(0x151820, 1);
      fig.fillRect(cx - headR - 6, headY - headR + 2, headR * 2 + 12, 7);
      fig.fillRect(cx - headR + 4, headY - headR - 16, headR * 2 - 8, 20);
      fig.fillStyle(0xb89a3e, 1).fillRect(cx - 5, headY - headR - 10, 10, 6);
    }
    // Eyes catch the light.
    fig.fillStyle(look.ghost ? 0xffffff : 0x0a0a0a, look.ghost ? 0.9 : 0.8);
    fig.fillCircle(cx - 9, headY - 2, look.ghost ? 3 : 2.5);
    fig.fillCircle(cx + 9, headY - 2, look.ghost ? 3 : 2.5);
    c.add(fig);
    if (look.ghost) {
      fig.setAlpha(0.55);
      scene.tweens.add({ targets: fig, alpha: { from: 0.35, to: 0.65 }, duration: 1400, yoyo: true, repeat: -1 });
    } else {
      fig.setAlpha(0);
      scene.tweens.add({ targets: fig, alpha: 1, duration: 600 });
    }
  }

  // Glass glare and frame.
  const glass = scene.add.graphics();
  glass.fillStyle(0xffffff, 0.04).fillTriangle(0, 0, w * 0.35, 0, 0, h * 0.5);
  glass.lineStyle(6, 0x3a3f4a, 1).strokeRect(0, 0, w, h);
  glass.lineStyle(2, 0x3a3f4a, 1).lineBetween(0, h * 0.55, w, h * 0.55);
  c.add(glass);
  return c;
}

/** A simple line drawing of each item, centred on (x, y). */
export function drawItem(scene: Phaser.Scene, x: number, y: number, kind: ItemKind) {
  const g = scene.add.graphics({ x, y });
  const line = 0xd9d3c3;
  switch (kind) {
    case 'umbrella':
      g.fillStyle(0x2f5d3a, 1).fillTriangle(-60, 10, 60, 10, 0, -50);
      g.lineStyle(2, line, 1).lineBetween(0, -50, 0, 50);
      g.fillStyle(0xc9a35a, 1).fillEllipse(10, 54, 26, 14);
      g.fillCircle(20, 50, 5);
      break;
    case 'wallet':
      g.fillStyle(0x6b4527, 1).fillRoundedRect(-55, -35, 110, 70, 8);
      g.lineStyle(2, 0x3f2814, 1).strokeRoundedRect(-55, -35, 110, 70, 8);
      g.lineStyle(1, 0xa07a50, 1).lineBetween(0, -35, 0, 35);
      g.fillStyle(0x9fb58a, 1).fillRect(10, -28, 38, 14);
      break;
    case 'doll':
      g.fillStyle(0xe6d5bd, 1).fillCircle(0, -38, 18);
      g.fillStyle(0x8a3b3b, 1).fillTriangle(-30, 40, 30, 40, 0, -22);
      g.lineStyle(3, 0xe6d5bd, 1).lineBetween(-12, -10, -34, 10).lineBetween(12, -10, 34, 10);
      g.fillStyle(0x222222, 1).fillCircle(-6, -40, 2.5).fillCircle(6, -40, 2.5);
      g.lineStyle(2, 0xc9a35a, 1).lineBetween(-16, -52, -24, -30).lineBetween(16, -52, 24, -30);
      break;
    case 'jar':
      g.fillStyle(0x7a2a2a, 1).fillRect(-30, -55, 60, 14);
      g.fillStyle(0x9fb5b0, 0.35).fillRoundedRect(-40, -42, 80, 95, 14);
      g.lineStyle(2, 0xbfd0cc, 0.9).strokeRoundedRect(-40, -42, 80, 95, 14);
      g.fillStyle(0x1a1010, 0.9).fillEllipse(0, 15, 40, 30);
      g.fillStyle(0xe0b84f, 1).fillCircle(-6, 10, 2).fillCircle(6, 10, 2);
      break;
    case 'briefcase':
      g.fillStyle(0x15161a, 1).fillRoundedRect(-65, -35, 130, 80, 6);
      g.lineStyle(2, 0x4a4d57, 1).strokeRoundedRect(-65, -35, 130, 80, 6);
      g.strokeRoundedRect(-20, -52, 40, 18, 4);
      g.fillStyle(0xb89a3e, 1).fillRect(-14, -8, 28, 12);
      break;
  }
  return g;
}
