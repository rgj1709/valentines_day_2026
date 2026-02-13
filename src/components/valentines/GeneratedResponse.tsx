
import { generatePersonalizedValentineMessage } from "@/ai/flows/generate-personalized-valentine-message";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, CalendarHeart } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default async function GeneratedResponse() {
  const response = await generatePersonalizedValentineMessage({ userName: 'Kavya' });
  const bgImage = PlaceHolderImages.find(img => img.id === 'valentines-response-bg');

  const Icon = response.type === 'message' ? MessageSquare : CalendarHeart;
  const title = response.type === 'message' ? "A Message For You" : "A Date For Us";

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-xl shadow-2xl">
        {bgImage && (
            <Image
                src={bgImage.imageUrl}
                alt={bgImage.description}
                data-ai-hint={bgImage.imageHint}
                fill
                className="object-cover z-0 opacity-30 dark:opacity-20"
            />
        )}
        <div className="relative z-10 p-1">
            <Card className="bg-card/70 dark:bg-card/80 backdrop-blur-md border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-primary">
                        <Icon className="w-8 h-8" />
                        <span className="font-headline text-3xl">{title}</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg font-body text-foreground/90 whitespace-pre-wrap">
                        {response.content}
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
