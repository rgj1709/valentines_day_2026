
"use client";

import { Suspense, useState, useTransition } from "react";
import GeneratedResponse from "./GeneratedResponse";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, RotateCw } from "lucide-react";
import PhotoGrid from "./PhotoGrid";

export default function ResponseView() {
  const [key, setKey] = useState(0);
  const [isPending, startTransition] = useTransition();

  const handleRegenerate = () => {
    startTransition(() => {
      setKey(prevKey => prevKey + 1);
    });
  };

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 w-full max-w-lg">
        <div className="flex items-center gap-4 mb-8">
            <Heart className="w-16 h-16 text-primary animate-pulse" />
            <h1 className="font-headline text-5xl md:text-6xl text-primary drop-shadow-lg">
                She said Yes!
            </h1>
            <Heart className="w-16 h-16 text-primary animate-pulse" />
        </div>

        <Suspense fallback={<ResponseSkeleton />}>
            <GeneratedResponse key={key} />
        </Suspense>

        <Button
            onClick={handleRegenerate}
            disabled={isPending}
            className="mt-8"
            size="lg"
        >
            <RotateCw className={`mr-2 h-4 w-4 ${isPending ? 'animate-spin' : ''}`} />
            {isPending ? "Generating..." : "Generate Another"}
        </Button>

        <PhotoGrid />
    </div>
  );
}

const ResponseSkeleton = () => (
    <div className="w-full max-w-md p-6 rounded-xl shadow-2xl bg-card/80 backdrop-blur-sm border border-border">
        <div className="flex items-center gap-3 mb-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-1/2" />
        </div>
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4" />
    </div>
);
