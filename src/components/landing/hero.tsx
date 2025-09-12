
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useTranslation } from '@/hooks/use-translation.tsx';


export function Hero() {
  const heroImages = PlaceHolderImages.filter(img => img.id.startsWith('hero-image'));
  const { t } = useTranslation();

  return (
    <section className="relative w-full pt-20 md:pt-32 lg:pt-40 pb-20 md:pb-32 lg:pb-40 flex items-center justify-center text-center text-white">
       <Carousel
        opts={{
          loop: true,
        }}
        plugins={[
            Autoplay({
                delay: 5000,
            }),
        ]}
        className="absolute inset-0 -z-10"
      >
        <CarouselContent>
          {heroImages.map((image) => (
            <CarouselItem key={image.id} className="relative">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover object-center"
                priority={image.id === 'hero-image-1'}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

       <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col justify-center items-center space-y-6">
          <div className="space-y-4">
            <p className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-primary animate-fade-in-up">
              {t('hero_tagline')}
            </p>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline animate-fade-in-up [animation-delay:200ms]">
              {t('hero_title')}
            </h1>
            <p className="max-w-[700px] mx-auto text-primary md:text-xl animate-fade-in-up [animation-delay:400ms]">
              {t('hero_subtitle')}
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row animate-fade-in-up [animation-delay:600ms]">
            <Button asChild size="lg">
              <Link href="/get-health-id">{t('get_health_id_button')}</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/doctor-login">{t('doctor_login_button')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
