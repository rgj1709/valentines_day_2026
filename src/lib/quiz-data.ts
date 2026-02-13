
export type Memory = {
  imageUrl: string;
  correctLocation: string;
  correctYear: string;
  dataAiHint: string;
};

export const memories: Memory[] = [
  {
    imageUrl: 'https://picsum.photos/seed/bombay/800/600',
    correctLocation: 'Bombay Brasserie',
    correctYear: '2018',
    dataAiHint: 'couple restaurant',
  },
  {
    imageUrl: 'https://picsum.photos/seed/isb/800/600',
    correctLocation: 'ISB',
    correctYear: '2019',
    dataAiHint: 'couple formal lights',
  },
];
