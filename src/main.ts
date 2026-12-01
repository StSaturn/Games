import Phaser from 'phaser';
import { TitleScene } from './scenes/TitleScene';
import { DeskScene } from './scenes/DeskScene';
import { ReportScene } from './scenes/ReportScene';
import { findButton, listButtons } from './ui';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 960,
  height: 540,
  backgroundColor: '#050608',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: [TitleScene, DeskScene, ReportScene],
});

// Hooks for automated playtests (tests/playthrough.mjs). Harmless for players.
declare global {
  interface Window {
    __unclaimed: { press(label: string): boolean; buttons(): string[]; scene(): string };
  }
}
window.__unclaimed = {
  press(label) {
    const b = findButton(label);
    if (!b) return false;
    b.press();
    return true;
  },
  buttons: listButtons,
  scene: () => game.scene.getScenes(true).map((s) => s.scene.key).join(','),
};
