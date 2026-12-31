const lastDropUrl = import.meta.env.VITE_LAST_DROP_URL
  || (import.meta.env.DEV ? 'http://localhost:5173' : 'https://last-drop-1g02.onrender.com');
const mindBattleUrl = import.meta.env.VITE_MIND_BATTLE_URL
  || (import.meta.env.DEV ? 'http://localhost:3002' : 'https://mind-battle-lfrl.onrender.com');
const splitSecondUrl = import.meta.env.VITE_SPLIT_SECOND_URL
  || (import.meta.env.DEV ? 'http://localhost:5175' : '');
const shiftThreeUrl = import.meta.env.VITE_SHIFT_THREE_URL
  || 'https://shift-three.onrender.com/';

export const games = [
  {
    id: 'last-drop',
    name: 'Last Drop',
    genre: 'Strategy · Head-to-head',
    description: 'A battle of timing and restraint. Pour more than your opponent to take the round — every drop you spend is gone.',
    thumbnail: '/images/last-drop.svg',
    url: lastDropUrl,
    status: 'Available now',
  },
  {
    id: 'mind-battle',
    name: 'Mind Battle',
    genre: 'Logic · Head-to-head',
    description: 'A private battle of deduction. Hide a four-digit number, read the clues, and outguess your opponent.',
    thumbnail: '/images/mind-battle.svg',
    url: mindBattleUrl,
    status: 'Available now',
  },
  {
    id: 'split-second',
    name: 'Split Second',
    genre: 'Timing · Party multiplayer',
    description: 'Trust your internal clock. Challenge your friends to survive, estimate, or hit the exact moment.',
    thumbnail: '/split-second.svg',
    url: splitSecondUrl,
    status: splitSecondUrl ? 'Available now' : 'Deployment pending',
  },
  {
    id: 'shift-three',
    name: 'Shift Three',
    genre: 'Strategy · Teamwork',
    description: 'A strategic twist on Tic-Tac-Toe. Place your pieces, relocate them and outsmart your opponents to form three in a row.',
    thumbnail: '/images/shift-three.svg',
    url: shiftThreeUrl,
    status: 'Available now',
  },
];
