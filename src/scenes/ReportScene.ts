import Phaser from 'phaser';
import { NIGHT_1, type Truth } from '../data/night1';
import { Button, COLORS, text } from '../ui';
import type { Choice } from './DeskScene';
import { sfx } from '../audio';

const VERDICTS: Record<Truth, { give: string; refuse: string; giveOk: boolean | null }> = {
  owner: { give: 'Returned to its owner.', refuse: 'Turned away the rightful owner.', giveOk: true },
  impostor: { give: 'Handed to a thief.', refuse: 'Kept it safe from a thief.', giveOk: false },
  ghost: { give: 'Penny is home.', refuse: 'Someone is still waiting on Platform 4.', giveOk: null },
  danger: {
    give: 'You gave back something that should have stayed.',
    refuse: 'The jar is still on the top shelf. Still humming.',
    giveOk: false,
  },
};

export class ReportScene extends Phaser.Scene {
  constructor() {
    super('report');
  }

  create(data: { choices: Choice[] }) {
    this.cameras.main.setBackgroundColor(0x050608);
    const choices = data.choices ?? [];
    text(this, 480, 40, 'END OF SHIFT: NIGHT 1', { size: 22, color: COLORS.accent, bold: true }).setOrigin(0.5);

    let correct = 0;
    let judged = 0;
    choices.forEach((ch, i) => {
      const c = NIGHT_1.find((x) => x.id === ch.id)!;
      const v = VERDICTS[c.truth];
      if (v.giveOk !== null) {
        judged += 1;
        if (v.giveOk === ch.gave) correct += 1;
      }
      text(this, 120, 90 + i * 30, `${c.item.name}:`, { size: 15, color: COLORS.dim });
      text(this, 380, 90 + i * 30, ch.gave ? v.give : v.refuse, { size: 15, width: 480 });
    });

    text(this, 480, 260, `Good calls: ${correct} of ${judged}`, { size: 16, color: COLORS.accent }).setOrigin(0.5);

    const jarGiven = choices.find((c) => c.id === 'conductor')?.gave;
    const ledgerGiven = choices.find((c) => c.id === 'woman')?.gave;
    const ending = [
      jarGiven
        ? 'Platform 3 stays dark until dawn. The morning crew finds frost on the inside of the windows.'
        : 'At 5:58 AM the humming on the top shelf stops. You tell yourself that is a good sign.',
      ledgerGiven
        ? 'Your name is in a ledger you no longer have. Tomorrow night, someone will come to claim you.'
        : 'The ledger sits in your bag on the train home. You do not open it. Not yet.',
    ].join('\n\n');
    text(this, 480, 340, ending, { size: 15, width: 700, align: 'center' }).setOrigin(0.5);

    text(this, 480, 440, 'End of the demo. The full game has five nights and three endings.', {
      size: 14,
      color: COLORS.dim,
    }).setOrigin(0.5);

    new Button(this, 400, 474, 160, 'Play again', () => {
      sfx.click();
      this.scene.start('desk');
    });
  }
}
