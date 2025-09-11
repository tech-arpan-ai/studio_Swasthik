import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="relative w-full pt-20 md:pt-32 lg:pt-40 flex items-center justify-center text-center text-white">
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
       <div className="absolute inset-0 bg-black/50 -z-10" />
      <div className="container px-4 md:px-6 z-10">
        <div className="flex flex-col justify-center items-center space-y-6">
          <div className="space-y-4 animate-fade-in-up">
            <p className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-primary">
              मजदूरों का साथी, स्वास्थ्य का प्रहरी।
            </p>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
              Swasthya Setu – Your Portable Health Record Wallet
            </h1>
            <p className="max-w-[700px] mx-auto text-primary md:text-xl">
              Empowering migrant workers with secure, portable, and accessible health records.
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button asChild size="lg">
              <Link href="/get-health-id">Get Health ID</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/doctor-login">Doctor Login</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] -mb-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[150px] fill-secondary"><path d="M1200 120L0 16.48 0 0 1200 0 1200 120z"></path></svg>
      </div>
    </section>
  );
}
