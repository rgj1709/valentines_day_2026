
export type Memory = {
  imageUrl: string;
  correctLocation: string;
  correctYear: string;
  dataAiHint: string;
};

export const memories: Memory[] = [
  {
    imageUrl: 'https://picsum.photos/seed/paris-eiffel/800/600',
    correctLocation: 'Paris',
    correctYear: '2022',
    dataAiHint: 'eiffel tower night',
  },
  {
    imageUrl: 'https://picsum.photos/seed/rome-colosseum/800/600',
    correctLocation: 'Rome',
    correctYear: '2023',
    dataAiHint: 'colosseum italy',
  },
  {
    imageUrl: 'https://picsum.photos/seed/maldives-beach/800/600',
    correctLocation: 'Maldives',
    correctYear: '2021',
    dataAiHint: 'beach sunset couple',
  },
];
