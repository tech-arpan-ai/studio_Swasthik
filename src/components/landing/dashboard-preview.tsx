"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { BarChart } from "lucide-react";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation.tsx';
import ScrollFloat from '@/components/ui/scroll-float';
import '@/components/ui/scroll-float.css';

export function DashboardPreview() {
    const dashboardImages = PlaceHolderImages.filter(img => img.id.startsWith('dashboard-'));
    const { t } = useTranslation();

    return (
        <section id="dashboard" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <ScrollFloat>
                            {t('dashboard_title')}
                        </ScrollFloat>
                        <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('dashboard_subtitle')}
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-5xl py-12">
                    <Carousel
                        opts={{
                            loop: true,
                        }}
                        className="w-full"
                    >
                        <CarouselContent>
                            {dashboardImages.map((image, index) => (
                                <CarouselItem key={index}>
                                    <Card className="overflow-hidden">
                                        <CardContent className="p-0">
                                            <Image
                                                src={image.imageUrl}
                                                alt={image.description}
                                                data-ai-hint={image.imageHint}
                                                width={1200}
                                                height={700}
                                                className="w-full object-cover object-top aspect-video"
                                            />
                                        </CardContent>
                                    </Card>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="hidden md:flex" />
                        <CarouselNext className="hidden md:flex" />
                    </Carousel>
                    <div className="mt-8 flex justify-center">
                        <Button asChild size="lg">
                            <Link href="/doctor-dashboard">
                                {t('view_full_dashboard_button')}
                                <BarChart className="ml-2" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
