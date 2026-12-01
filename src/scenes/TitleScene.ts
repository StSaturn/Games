import Phaser from 'phaser';
import { Button, COLORS, text } from '../ui';
import { startAudio, sfx } from '../audio';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('title');
  }

  create() {
    this.cameras.main.setBackgroundColor(0x040507);
    const title = text(this, 480, 150, 'UNCLAIMED', { size: 64, color: COLORS.text, bold: true }).setOrigin(0.5);
    this.tweens.add({ targets: title, alpha: { from: 1, to: 0.75 }, duration: 120, yoyo: true, repeat: -1, repeatDelay: 3200 });
    text(this, 480, 215, 'Night shift. Lost and found. Central Station.', { size: 16, color: COLORS.dim }).setOrigin(0.5);

    const intro = [
      'People come to your window to claim what they lost.',
      'Check their story against the item. Inspect it. Ask questions.',
      'Then decide: hand it over, or refuse.',
      '',
      'Not everyone is the owner. Not everyone is alive.',
    ].join('\n');
    text(this, 480, 320, intro, { size: 15, align: 'center', width: 640 }).setOrigin(0.5);

    new Button(this, 390, 430, 180, 'Start your shift', () => {
      startAudio();
      sfx.click();
      this.scene.start('desk');
    }, { color: COLORS.accent, h: 40 });

    text(this, 480, 515, 'Demo build · Night 1 of 5', { size: 12, color: COLORS.dim }).setOrigin(0.5);
  }
}
