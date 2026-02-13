
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export default function ProposalView({ onYesClick }: { onYesClick: () => void }) {
  const [noPosition, setNoPosition] = useState<React.CSSProperties>({ position: 'relative' });
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const moveButton = () => {
    if (!isClient) return;
    
    // Allow some padding from the edges
    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 100);
    
    setNoPosition({
      position: 'fixed',
      left: `${x}px`,
      top: `${y}px`,
      transition: 'all 0.3s ease',
    });
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <Heart className="w-24 h-24 text-accent mb-8 animate-pulse" />
      <h1 className="font-headline text-5xl md:text-7xl text-primary mb-12 drop-shadow-lg">
        Kavya, will you be my Valentine?
      </h1>
      <div className="flex items-center justify-center gap-4">
        <Button
          onClick={onYesClick}
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground w-32 z-20"
        >
          Yes!
        </Button>
        <Button
          size="lg"
          className="w-32 bg-lilac-no text-lilac-no-foreground hover:bg-lilac-no/90"
          style={noPosition}
          onMouseEnter={moveButton}
          onClick={moveButton}
        >
          No
        </Button>
      </div>
    </div>
  );
}
