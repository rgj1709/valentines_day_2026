
export type Memory = {
  imageUrl: string;
  correctLocation: string;
  correctYear: string;
  dataAiHint: string;
};

export const memories: Memory[] = [
  {
    imageUrl: '/memories/bombay-brasserie.jpg',
    correctLocation: 'Bombay Brasserie',
    correctYear: '2018',
    dataAiHint: 'couple restaurant',
  },
  {
    imageUrl: '/memories/isb.jpg',
    correctLocation: 'ISB',
    correctYear: '2019',
    dataAiHint: 'couple formal lights',
  },
];
