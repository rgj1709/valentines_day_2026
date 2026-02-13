'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Heart } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { AnimatePresence, motion } from 'framer-motion';

const memories = [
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

export default function QuizView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [location, setLocation] = useState('');
  const [year, setYear] = useState('');
  const [hint, setHint] = useState('');
  const [showHeart, setShowHeart] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentMemory = memories[currentIndex];
    if (
      location.trim().toLowerCase() === currentMemory.correctLocation.toLowerCase() &&
      year.trim() === currentMemory.correctYear
    ) {
      setHint('');
      setShowHeart(true);
      setTimeout(() => {
        setShowHeart(false);
        if (currentIndex < memories.length - 1) {
          setCurrentIndex(currentIndex + 1);
          setLocation('');
          setYear('');
        } else {
          setQuizComplete(true);
        }
      }, 1200);
    } else {
      setHint('Almost! Think about that special trip...');
    }
  };

  if (quizComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }} 
        animate={{ opacity: 1, scale: 1 }} 
        className="text-center p-4"
      >
        <Heart className="w-24 h-24 text-accent mx-auto mb-8 animate-pulse" style={{ animationDuration: '1.5s' }}/>
        <h2 className="font-headline text-4xl md:text-5xl text-primary drop-shadow-lg">
          Every moment with you is my favorite memory, Kavya.
        </h2>
      </motion.div>
    );
  }

  const currentMemory = memories[currentIndex];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-md">
      <Card className="relative overflow-hidden shadow-2xl border-border/70">
        <AnimatePresence>
          {showHeart && (
            <motion.div
              key="heart"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 150 } }}
              exit={{ opacity: 0, scale: 2, transition: { duration: 0.5 } }}
              className="absolute inset-0 flex items-center justify-center bg-card/80 backdrop-blur-sm z-20"
            >
              <Heart className="w-32 h-32 text-accent fill-accent" />
            </motion.div>
          )}
        </AnimatePresence>
        
        <CardHeader className="p-0">
          <div className="aspect-[4/3] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                <Image
                  src={currentMemory.imageUrl}
                  alt="A cherished memory"
                  fill
                  className="object-cover"
                  sizes="(max-width: 500px) 100vw, 500px"
                  data-ai-hint={currentMemory.dataAiHint}
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </CardHeader>

        <CardContent className="p-4 md:p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="location" className="sr-only">Location</label>
                <Input
                    id="location"
                    placeholder="Where was this?"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    aria-label="Location"
                />
            </div>
            <div>
                <label htmlFor="year" className="sr-only">Year</label>
                <Input
                    id="year"
                    placeholder="What year was it?"
                    type="text"
                    pattern="\d{4}"
                    title="Please enter a 4-digit year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    required
                    aria-label="Year"
                />
            </div>
            
            <Button type="submit" className="w-full">
              Check our Memory
            </Button>
            
            <AnimatePresence>
              {hint && (
                <motion.p 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="text-sm text-destructive text-center !mt-3 h-5"
                >
                  {hint}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </CardContent>

        <CardFooter className="p-4 pt-0">
            <p className="text-xs text-muted-foreground mx-auto">
              Memory {currentIndex + 1} of {memories.length}
            </p>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
