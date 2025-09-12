
"use client";

import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search } from "lucide-react";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation.tsx';

export function FindCare() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-image');
  const { t } = useTranslation();

  return (
    <section id="find-care" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-4">
             <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground">{t('find_care_section_title')}</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              {t('find_care_title')}
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('find_care_subtitle')}
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl py-12">
           <div className="relative rounded-xl overflow-hidden shadow-2xl">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  data-ai-hint={mapImage.imageHint}
                  width={1000}
                  height={500}
                  className="w-full object-cover h-[500px]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg p-6 flex w-full items-center space-x-4">
                      <div className="relative flex-1">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                              placeholder={t('location_input_placeholder')}
                              className="pl-10 h-12 text-lg bg-transparent"
                          />
                      </div>
                      <Button type="submit" size="lg" className="h-12">
                          <Search className="mr-2" />
                          {t('search_button')}
                      </Button>
                  </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
