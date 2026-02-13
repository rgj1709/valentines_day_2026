'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { fetchValentinePhotos } from '@/app/actions';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

type Photo = {
  id: string;
  baseUrl: string;
  filename: string;
  dataAiHint?: string; // For placeholder images
};

export default function PhotoGrid() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      setLoading(true);
      const fetchedPhotos = await fetchValentinePhotos();
      if (fetchedPhotos) {
        setPhotos(fetchedPhotos as Photo[]);
      }
      setLoading(false);
    }

    loadPhotos();
  }, []);

  if (loading) {
    return <PhotoGridSkeleton />;
  }
  
  if (photos.length === 0) {
    return (
      <Card className="mt-8 w-full">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            No photos found. You might need to configure Google Photos API access.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mt-8 w-full">
        <h2 className="text-2xl font-headline text-primary mb-4 text-center">Our Memories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo) => (
            <div key={photo.id} className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={photo.baseUrl}
                    alt={photo.filename}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 33vw"
                    data-ai-hint={photo.dataAiHint}
                />
            </div>
        ))}
        </div>
    </div>
  );
}

const PhotoGridSkeleton = () => (
    <div className="mt-8 w-full">
        <Skeleton className="h-8 w-48 mx-auto mb-4" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square w-full rounded-lg" />
            ))}
        </div>
    </div>
)
