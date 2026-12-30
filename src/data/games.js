const lastDropUrl = import.meta.env.VITE_LAST_DROP_URL || 'https://last-drop-1g02.onrender.com';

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
];
