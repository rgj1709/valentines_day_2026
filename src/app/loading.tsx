
import { Heart } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background">
      <Heart className="w-24 h-24 text-accent animate-pulse" />
      <p className="text-primary font-headline mt-4 text-xl">Loading your special moment...</p>
    </div>
  );
}
