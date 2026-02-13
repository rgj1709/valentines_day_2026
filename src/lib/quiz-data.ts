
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
  {
    imageUrl: '/memories/paris.jpg',
    correctLocation: 'Paris',
    correctYear: '2022',
    dataAiHint: 'eiffel tower night',
  },
  {
    imageUrl: '/memories/rome.jpg',
    correctLocation: 'Rome',
    correctYear: '2023',
    dataAiHint: 'colosseum italy',
  },
  {
    imageUrl: '/memories/maldives.jpg',
    correctLocation: 'Maldives',
    correctYear: '2021',
    dataAiHint: 'beach sunset couple',
  },
];
