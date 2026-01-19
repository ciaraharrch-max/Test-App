
export const MOOD_LABELS: Record<number, string> = {
  1: 'Frustrated',
  2: 'Unsettled',
  3: 'Neutral',
  4: 'Good',
  5: 'Amazing'
};

export const MOOD_EMOJIS: Record<number, string> = {
  1: '😫',
  2: '😕',
  3: '😐',
  4: '🙂',
  5: '✨'
};

export const MOOD_COLORS: Record<number, string> = {
  1: '#ef4444',
  2: '#f97316',
  3: '#f59e0b',
  4: '#84cc16',
  5: '#10b981'
};

export const INITIAL_DATA: any[] = [
  { id: '1', timestamp: Date.now() - 86400000 * 2, mood: 5, comment: "I love the new flexible working hours! I feel so much more productive." },
  { id: '2', timestamp: Date.now() - 86400000 * 1.5, mood: 2, comment: "The documentation for the new project is quite confusing. It's slowing us down." },
  { id: '3', timestamp: Date.now() - 86400000 * 1, mood: 4, comment: "Great team bonding event last Friday. We should do it more often." },
  { id: '4', timestamp: Date.now() - 86400000 * 0.5, mood: 3, comment: "Things are moving okay, but I wish meetings were shorter." },
];
