import Phaser from 'phaser';
import { NIGHT_1, INTERLUDES, type Claimant } from '../data/night1';
import { Button, COLORS, panel, text } from '../ui';
import { drawItem, drawWindow } from '../draw';
import { sfx, toggleMute, isMuted } from '../audio';

export type Choice = { id: string; gave: boolean };

const START_MINUTES = 2 * 60 + 40; // 2:40 AM
const MINUTES_PER_ACTION = 4;

export class DeskScene extends Phaser.Scene {
  private index = 0;
  private minutes = START_MINUTES;
  private choices: Choice[] = [];
  private layer!: Phaser.GameObjects.Container;
  private clock!: Phaser.GameObjects.Text;

  constructor() {
    super('desk');
  }

  create() {
    this.index = 0;
    this.minutes = START_MINUTES;
    this.choices = [];
    this.cameras.main.setBackgroundColor(COLORS.bg);

    text(this, 20, 12, 'NIGHT 1  ·  LOST AND FOUND, CENTRAL STATION', { size: 13, color: COLORS.dim });
    this.clock = text(this, 700, 12, '', { size: 13, color: COLORS.accent });
    this.makeMuteButton();

    this.layer = this.add.container(0, 0);
    this.scheduleFlicker();
    this.showClaimant();
  }

  private makeMuteButton() {
    const b = new Button(this, 860, 6, 80, isMuted() ? 'Sound off' : 'Sound on', () => {
      toggleMute();
      b.destroy();
      this.makeMuteButton();
    }, { h: 24 });
  }

  private tick() {
    this.minutes += MINUTES_PER_ACTION;
    this.updateClock();
  }

  private updateClock() {
    const h = Math.floor(this.minutes / 60) % 12 || 12;
    const m = String(this.minutes % 60).padStart(2, '0');
    this.clock.setText(`${h}:${m} AM`);
  }

  private clear() {
    this.layer.removeAll(true);
  }

  private showClaimant() {
    this.clear();
    this.updateClock();
    const c = NIGHT_1[this.index];
    sfx.bell();

    // Left: the window and what they say.
    const add = <T extends Phaser.GameObjects.GameObject>(o: T) => {
      this.layer.add(o);
      return o;
    };
    add(drawWindow(this, 20, 44, 300, 230, c.look));
    add(text(this, 20, 282, c.name.toUpperCase(), { size: 14, color: COLORS.accent, bold: true }));
    add(panel(this, 20, 306, 300, 214));
    add(text(this, 32, 316, c.greeting, { size: 14, color: COLORS.dim, width: 276 }));
    add(text(this, 32, 360, 'Claim:', { size: 13, color: COLORS.dim }));
    add(text(this, 32, 380, c.claim, { size: 14, width: 276 }));

    // Middle: the item, its tag and what inspection turns up.
    add(panel(this, 335, 44, 290, 476));
    add(drawItem(this, 480, 130, c.item.kind));
    add(text(this, 350, 200, c.item.name.toUpperCase(), { size: 14, color: COLORS.accent, bold: true }));
    c.item.tag.forEach((line, i) => add(text(this, 350, 224 + i * 20, line, { size: 13, color: COLORS.dim, width: 262 })));
    const clueText = add(text(this, 350, 340, '', { size: 13, width: 262 }));
    const shown: string[] = [];
    const inspect = add(
      new Button(this, 350, 292, 260, `Inspect the item (${c.clues.length} left)`, () => {
        sfx.click();
        shown.push(`• ${c.clues[shown.length]}`);
        clueText.setText(shown.join('\n\n'));
        this.tick();
        const left = c.clues.length - shown.length;
        if (left === 0) {
          inspect.destroy();
          if (c.look.ghost || c.truth === 'danger') sfx.sting();
        } else {
          const label = `Inspect the item (${left} left)`;
          inspect.label = label;
          (inspect.list[1] as Phaser.GameObjects.Text).setText(label);
        }
      }),
    );

    // Right: questions, answers and the decision.
    add(panel(this, 640, 44, 300, 476));
    add(text(this, 652, 54, 'Ask them:', { size: 13, color: COLORS.dim }));
    const log = add(text(this, 652, 150, '', { size: 13, width: 276 }));
    const answers: string[] = [];
    c.questions.forEach((qa, i) => {
      const b = add(
        new Button(this, 652, 74 + i * 38, 276, qa.q, () => {
          sfx.click();
          answers.push(`You: ${qa.q}\n${qa.a}`);
          log.setText(answers.join('\n\n'));
          b.setEnabled(false);
          this.tick();
        }),
      );
    });

    const decide = (gave: boolean) => {
      this.choices.push({ id: c.id, gave });
      this.tick();
      inspect.active && inspect.setEnabled(false);
      give.destroy();
      refuse.destroy();
      this.layer.each((o: Phaser.GameObjects.GameObject) => o instanceof Button && (o as Button).setEnabled(false));
      this.showOutcome(c, gave);
    };
    const give = add(new Button(this, 652, 474, 136, 'Hand it over', () => decide(true), { color: COLORS.accent }));
    const refuse = add(new Button(this, 792, 474, 136, 'Refuse', () => decide(false), { color: COLORS.danger }));
  }

  private showOutcome(c: Claimant, gave: boolean) {
    const g = this.add.graphics();
    g.fillStyle(0x000000, 0.82).fillRect(0, 0, 960, 540);
    this.layer.add(g);
    if (c.truth === 'ghost' || (c.truth === 'danger' && gave)) sfx.sting();
    const t = text(this, 480, 230, gave ? c.give : c.refuse, { size: 18, width: 620, align: 'center' }).setOrigin(0.5);
    t.setAlpha(0);
    this.tweens.add({ targets: t, alpha: 1, duration: 900 });
    this.layer.add(t);
    const last = this.index === NIGHT_1.length - 1;
    this.layer.add(
      new Button(this, 400, 340, 160, last ? 'End shift' : 'Next', () => {
        sfx.click();
        this.advance();
      }),
    );
  }

  private advance() {
    const interlude = INTERLUDES[this.index];
    this.index += 1;
    if (this.index >= NIGHT_1.length) {
      this.scene.start('report', { choices: this.choices });
      return;
    }
    if (interlude) this.showInterlude(interlude);
    else this.showClaimant();
  }

  private showInterlude(line: string) {
    this.clear();
    sfx.sting();
    this.minutes += 15;
    this.updateClock();
    const g = this.add.graphics();
    g.fillStyle(0x000000, 1).fillRect(0, 36, 960, 504);
    // Shelves of the back room.
    g.lineStyle(2, 0x2a2f3a, 1);
    for (let i = 0; i < 4; i++) g.lineBetween(160, 120 + i * 50, 800, 120 + i * 50);
    g.fillStyle(0x1b2029, 1);
    for (let i = 0; i < 18; i++) {
      const row = i % 4;
      const x = 180 + ((i * 97) % 600);
      g.fillRect(x, 120 + row * 50 - 22, 28 + ((i * 13) % 20), 22);
    }
    this.layer.add(g);
    const t = text(this, 480, 360, line, { size: 17, width: 640, align: 'center' }).setOrigin(0.5);
    t.setAlpha(0);
    this.tweens.add({ targets: t, alpha: 1, duration: 1400 });
    this.layer.add(t);
    this.layer.add(
      new Button(this, 370, 440, 220, 'Back to the window', () => {
        sfx.click();
        this.showClaimant();
      }),
    );
  }

  /** Every so often the lights stutter. */
  private scheduleFlicker() {
    this.time.delayedCall(Phaser.Math.Between(7000, 16000), () => {
      const cover = this.add.rectangle(0, 0, 960, 540, 0x000000, 0.6).setOrigin(0).setDepth(100);
      this.tweens.add({
        targets: cover,
        alpha: { from: 0.7, to: 0 },
        duration: 90,
        repeat: 2,
        onComplete: () => cover.destroy(),
      });
      this.scheduleFlicker();
    });
  }
}
