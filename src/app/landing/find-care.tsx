"use client";

import React, { useState, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search, Loader2, XCircle } from "lucide-react";
import { useTranslation } from '@/hooks/use-translation.tsx';
import type { Map } from 'leaflet';
import { findCare, type FindCareOutput, type Clinic } from '@/ai/flows/find-care';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Dynamically import the map component to avoid SSR issues with Leaflet
const InteractiveMap = dynamic(() => import('@/components/landing/interactive-map'), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] w-full flex items-center justify-center bg-muted">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});


export function FindCare() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clinics, setClinics] = useState<Clinic[] | null>(null);
  const mapRef = useRef<Map>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;

    setIsLoading(true);
    setError(null);
    setClinics(null);

    try {
      const result = await findCare({ query });
      setClinics(result.clinics);
      
      // Pan map to new search center
      if (mapRef.current) {
        mapRef.current.flyTo([result.searchCenter.lat, result.searchCenter.lng], 10);
      }

    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "An unknown error occurred.";
        setError(`Failed to find care centers: ${errorMessage}`);
        console.error(err);
    } finally {
      setIsLoading(false);
    }
  }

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
           <div className="relative rounded-xl overflow-hidden shadow-2xl border">
              <InteractiveMap clinics={clinics} mapRef={mapRef} />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 bg-gradient-to-t from-black/20 to-transparent pointer-events-none">
                  <form onSubmit={handleSearch}>
                    <div className="bg-background/90 backdrop-blur-sm rounded-lg p-4 flex w-full items-center space-x-2 md:space-x-4 pointer-events-auto">
                        <div className="relative flex-1">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                placeholder={t('location_input_placeholder')}
                                className="pl-10 h-12 text-base md:text-lg bg-transparent"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>
                        <Button type="submit" size="lg" className="h-12" disabled={isLoading || !query}>
                            {isLoading ? <Loader2 className="animate-spin" /> : <Search />}
                            <span className="hidden md:inline ml-2">{t('search_button')}</span>
                        </Button>
                    </div>
                  </form>
              </div>
           </div>
            {error && (
                <Alert variant="destructive" className="mt-4">
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>Search Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
        </div>
      </div>
    </section>
  );
}
