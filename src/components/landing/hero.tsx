import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4 animate-fade-in-up">
               <p className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-primary">
                मजदूरों का साथी, स्वास्थ्य का प्रहरी।
              </p>
              <h1 className="text-2xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none font-headline">
                Swasthya Setu – Your Portable Health Record Wallet
              </h1>
              <p className="max-w-[600px] text-foreground/80 md:text-xl">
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
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              width={800}
              height={600}
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
            />
          )}
        </div>
      </div>
    </section>
  );
}
