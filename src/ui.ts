import Phaser from 'phaser';

export const FONT = '"Courier New", Courier, monospace';

export const COLORS = {
  bg: 0x07080b,
  panel: 0x11141a,
  panelEdge: 0x2a2f3a,
  text: '#d9d3c3',
  dim: '#8a8678',
  accent: '#e0b84f',
  danger: '#c25a4a',
};

export function text(
  scene: Phaser.Scene,
  x: number,
  y: number,
  value: string,
  opts: { size?: number; color?: string; width?: number; align?: string; bold?: boolean } = {},
): Phaser.GameObjects.Text {
  const t = scene.add.text(x, y, value, {
    fontFamily: FONT,
    fontSize: `${opts.size ?? 15}px`,
    color: opts.color ?? COLORS.text,
    align: opts.align ?? 'left',
    fontStyle: opts.bold ? 'bold' : 'normal',
    wordWrap: opts.width ? { width: opts.width, useAdvancedWrap: true } : undefined,
    lineSpacing: 4,
  });
  t.setResolution(2);
  return t;
}

export function panel(scene: Phaser.Scene, x: number, y: number, w: number, h: number) {
  const g = scene.add.graphics();
  g.fillStyle(COLORS.panel, 1).fillRect(x, y, w, h);
  g.lineStyle(1, COLORS.panelEdge, 1).strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  return g;
}

/** All live buttons, so automated playtests can press them by label. */
const registry = new Set<Button>();

export function findButton(label: string): Button | undefined {
  for (const b of registry) if (b.label === label && b.enabled && b.active) return b;
  return undefined;
}

export function listButtons(): string[] {
  return [...registry].filter((b) => b.enabled && b.active).map((b) => b.label);
}

export class Button extends Phaser.GameObjects.Container {
  label: string;
  enabled = true;
  private bg: Phaser.GameObjects.Rectangle;
  private txt: Phaser.GameObjects.Text;
  private onClick: () => void;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    w: number,
    label: string,
    onClick: () => void,
    opts: { color?: string; h?: number } = {},
  ) {
    super(scene, x, y);
    this.label = label;
    this.onClick = onClick;
    const h = opts.h ?? 34;
    this.bg = scene.add.rectangle(0, 0, w, h, 0x1b2029).setOrigin(0).setStrokeStyle(1, 0x4a5262);
    this.txt = text(scene, w / 2, h / 2, label, { size: 14, color: opts.color ?? COLORS.text, width: w - 12, align: 'center' }).setOrigin(0.5);
    this.add([this.bg, this.txt]);
    this.setSize(w, h);
    this.bg.setInteractive({ useHandCursor: true });
    this.bg.on('pointerover', () => this.enabled && this.bg.setFillStyle(0x2a3140));
    this.bg.on('pointerout', () => this.bg.setFillStyle(0x1b2029));
    this.bg.on('pointerdown', () => this.press());
    scene.add.existing(this);
    registry.add(this);
    this.once(Phaser.GameObjects.Events.DESTROY, () => registry.delete(this));
  }

  press() {
    if (!this.enabled) return;
    this.onClick();
  }

  setEnabled(on: boolean) {
    this.enabled = on;
    this.setAlpha(on ? 1 : 0.35);
    return this;
  }
}
