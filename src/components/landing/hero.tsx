
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation.tsx';


export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image-1');
  const { t } = useTranslation();

  return (
    <section className="relative w-full pt-20 md:pt-32 lg:pt-40 pb-20 md:pb-32 lg:pb-40 flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover object-center -z-10"
          priority
        />
      )}
       <div className="absolute inset-0 bg-black/30 -z-10" />

      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col justify-center items-center space-y-6">
          <div className="space-y-4">
            <p className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white animate-fade-in-up">
              {t('hero_tagline')}
            </p>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-white animate-fade-in-up [animation-delay:200ms]">
              {t('hero_title')}
            </h1>
            <p className="max-w-[700px] mx-auto text-primary-foreground/90 md:text-xl animate-fade-in-up [animation-delay:400ms]">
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
