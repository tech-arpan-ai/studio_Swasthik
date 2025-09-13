"use client";

import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QrCode, WifiOff, Languages, GitMerge, ShieldCheck, Stethoscope } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation.tsx';
import Link from 'next/link';
import ScrollFloat from '@/components/ui/scroll-float';
import '@/components/ui/scroll-float.css';
import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const featureIcons = {
  healthId: <QrCode key="1" className="w-8 h-8 text-primary" />,
  offline: <WifiOff key="2" className="w-8 h-8 text-red-500" />,
  language: <Languages key="3" className="w-8 h-8 text-accent" />,
  interoperability: <GitMerge key="4" className="w-8 h-8 text-blue-500" />,
  privacy: <ShieldCheck key="5" className="w-8 h-8 text-purple-500" />,
  symptomChecker: <Stethoscope key="6" className="w-8 h-8 text-green-500" />,
};

export function Features() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (section) {
      const cards = gsap.utils.toArray('.feature-card');
      gsap.from(cards, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }
  }, []);

  const features = [
    {
      icon: featureIcons.healthId,
      title: t('feature_1_title'),
      description: t('feature_1_description'),
    },
    {
      icon: featureIcons.offline,
      title: t('feature_2_title'),
      description: t('feature_2_description'),
    },
    {
      icon: featureIcons.language,
      title: t('feature_3_title'),
      description: t('feature_3_description'),
    },
    {
      icon: featureIcons.interoperability,
      title: t('feature_4_title'),
      description: t('feature_4_description'),
    },
    {
      icon: featureIcons.privacy,
      title: t('feature_5_title'),
      description: t('feature_5_description'),
    },
    {
      icon: featureIcons.symptomChecker,
      title: 'AI Symptom Checker',
      description: 'Get a preliminary analysis of your symptoms. Not a substitute for medical advice.',
      href: '/symptom-checker',
    },
  ];

  return (
    <section ref={sectionRef} id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <ScrollFloat>
              {t('features_title')}
            </ScrollFloat>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('features_subtitle')}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {features.map((feature, index) => {
            const cardContent = (
              <CardHeader className="gap-4 h-full">
                {feature.icon}
                <div className="space-y-1">
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </CardHeader>
            );

            return (
              <Card key={index} className="feature-card transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:shadow-primary/30 h-full">
                {feature.href ? (
                  <Link href={feature.href} className="w-full h-full block">
                    {cardContent}
                  </Link>
                ) : (
                  cardContent
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
