// Night 1 content. Each claimant comes to the window to claim one item.
// `truth` decides how each choice is judged in the end-of-night report.

export type ItemKind = 'umbrella' | 'wallet' | 'doll' | 'jar' | 'briefcase';

export type Truth = 'owner' | 'impostor' | 'ghost' | 'danger';

export interface Look {
  color: number;
  height: number; // 0.6 (child) to 1.0 (tall adult)
  hat?: boolean;
  ghost?: boolean;
}

export interface Claimant {
  id: string;
  name: string;
  look: Look;
  greeting: string;
  claim: string;
  item: {
    kind: ItemKind;
    name: string;
    tag: string[];
  };
  clues: string[];
  questions: { q: string; a: string }[];
  truth: Truth;
  give: string;
  refuse: string;
}

export const NIGHT_1: Claimant[] = [
  {
    id: 'adeyemi',
    name: 'Mrs. Adeyemi',
    look: { color: 0x6b4f7a, height: 0.85 },
    greeting: 'Oh, thank goodness someone is here at this hour.',
    claim:
      '"A green umbrella. The handle is carved like a duck. My late husband carved it. His initials are on the collar: R.A."',
    item: {
      kind: 'umbrella',
      name: 'Green umbrella',
      tag: ['Found: Platform 2', 'Logged: 6:40 PM tonight', 'Notes: duck handle'],
    },
    clues: [
      'The handle is hand-carved. Someone took real care with it.',
      'Stitched on the collar, in faded thread: R.A.',
      'A bus ticket in the fold, dated today. Route 14.',
    ],
    questions: [
      { q: 'When did you lose it?', a: '"This evening, on Platform 2. I set it down to find my glasses."' },
      { q: 'Which bus do you take home?', a: '"The 14. Same as every night for thirty years."' },
    ],
    truth: 'owner',
    give: 'She holds the duck handle to her cheek for a moment, then leaves into the rain.',
    refuse: 'She stares at you, then at the umbrella behind the glass. She leaves without a word.',
  },
  {
    id: 'daniel',
    name: 'Young man',
    look: { color: 0x3d5a6b, height: 0.95 },
    greeting: 'Hey. Quick one, I have a train to catch.',
    claim: '"Brown leather wallet. About forty bucks in it. Just cards and stuff, you know."',
    item: {
      kind: 'wallet',
      name: 'Brown leather wallet',
      tag: ['Found: Platform 1 bench', 'Logged: 11:15 PM', 'Notes: $40 cash'],
    },
    clues: [
      'Forty dollars cash, folded twice.',
      'A library card: TOMAS REYES.',
      'A photo of a woman in her seventies. On the back: "Mum, 1998".',
    ],
    questions: [
      { q: "What's your name?", a: '"Daniel. Why does that matter?"' },
      { q: 'Who is in the photo?', a: '"The photo? My... girlfriend. Yeah."' },
    ],
    truth: 'impostor',
    give: 'He pockets the wallet, pulls out the cash, and drops the rest in the bin by the stairs.',
    refuse: 'He swears, slaps the glass, and leaves. The wallet stays on the shelf for Tomas.',
  },
  {
    id: 'girl',
    name: 'Little girl',
    look: { color: 0xb8c4d0, height: 0.6, ghost: true },
    greeting: '...',
    claim: '"I left my dolly on the train. Her name is Penny. I only lost her today."',
    item: {
      kind: 'doll',
      name: 'Rag doll',
      tag: ['Found: Platform 4', 'Logged: 3 Nov 1987', 'Notes: unclaimed, do not discard'],
    },
    clues: [
      'Stitched on the dress: PENNY.',
      'The tag is yellowed. The date on it is almost forty years ago.',
      'The doll is damp, like it just came in from the rain. It is not raining.',
    ],
    questions: [
      { q: 'Where are your parents?', a: '"Mummy said to wait on Platform 4. I\'ve been waiting a long time."' },
      { q: 'What day is it today?', a: '"Tuesday. The third." She does not blink.' },
    ],
    truth: 'ghost',
    give: 'She hugs the doll. When you look up from the counter, the window is empty and the glass is wet.',
    refuse: 'She does not leave. For the rest of the night she stands just past the edge of the light.',
  },
  {
    id: 'conductor',
    name: 'Conductor',
    look: { color: 0x3c4352, height: 1.0, hat: true },
    greeting: 'Evening. You have something that belongs to me.',
    claim: '"A jar. Glass, sealed with wax. It hums when it is hungry. It is hungry now."',
    item: {
      kind: 'jar',
      name: 'Sealed glass jar',
      tag: ['Found: Back room, top shelf', 'Logged: (no date)', 'Notes: DO NOT RETURN. Station Master'],
    },
    clues: [
      'The jar is warm. Something inside it shifts away from your hand.',
      'Scratched into the wax seal: DO NOT OPEN. DO NOT RETURN.',
      'The humming gets louder the closer you hold it to the window.',
    ],
    questions: [
      { q: "What's inside?", a: '"Something of mine. Something I lent the station a long time ago."' },
      { q: 'Which line do you work?', a: '"The last one." He smiles. His teeth are too even.' },
    ],
    truth: 'danger',
    give: 'He takes the jar in both hands. The humming stops. Every light on Platform 3 goes out at once.',
    refuse: 'He tips his hat. "Tomorrow, then." The humming follows him down the stairs, then fades.',
  },
  {
    id: 'woman',
    name: 'Woman in grey',
    look: { color: 0x5c5c5c, height: 0.9 },
    greeting: 'Last one tonight, I promise.',
    claim:
      '"A black briefcase. The combination is 0-3-1-2. Inside is a ledger. It\'s very important that I have it before morning."',
    item: {
      kind: 'briefcase',
      name: 'Black briefcase',
      tag: ['Found: Lost and found desk', 'Logged: 3:12 AM tonight', 'Notes: combination lock'],
    },
    clues: [
      'You try 0-3-1-2. It opens.',
      'Inside is a lost-and-found ledger, exactly like the one on your desk.',
      'The last line is in your handwriting. It says your name. Status: UNCLAIMED.',
    ],
    questions: [
      { q: 'What is the ledger for?', a: '"Keeping track of what the station keeps."' },
      { q: 'Do I know you?', a: '"Not yet. You will."' },
    ],
    truth: 'owner',
    give: 'She closes the case and smiles. "See you tomorrow night. You\'re on the list too."',
    refuse: 'She nods, as if she expected that. "Then keep it safe. You\'ll need to read it tomorrow."',
  },
];

// Short scenes that play in the back room between some claimants.
export const INTERLUDES: Record<number, string> = {
  1: 'You turn around to log the wallet. A shelf in the back room has been rearranged. You did not rearrange it.',
  3: 'The ledger on your desk is open to a page you did not turn to. A new line is still wet with ink.',
};
