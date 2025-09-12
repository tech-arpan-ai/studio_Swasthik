
"use client";

import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { UserPlus, QrCode, Stethoscope, FileText } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation.tsx';

export function Integration() {
  const { t } = useTranslation();
  
  const workflowSteps = [
    {
      icon: <UserPlus className="w-8 h-8 text-primary" />,
      title: t('integration_step_1_title'),
      description: t('integration_step_1_description'),
    },
    {
      icon: <QrCode className="w-8 h-8 text-primary" />,
      title: t('integration_step_2_title'),
      description: t('integration_step_2_description'),
    },
    {
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      title: t('integration_step_3_title'),
      description: t('integration_step_3_description'),
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: t('integration_step_4_title'),
      description: t('integration_step_4_description'),
    },
  ];

  return (
    <section id="integration" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">{t('integration_title')}</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {t('integration_subtitle')}
            </p>
          </div>
        </div>
        <div className="mx-auto grid gap-8 py-12 lg:grid-cols-4 lg:gap-4">
          {workflowSteps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center">
              <Card className="w-full text-center">
                <CardContent className="flex flex-col items-center justify-center p-6 gap-4">
                  {step.icon}
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < workflowSteps.length - 1 && (
                <ArrowRight className="absolute top-1/2 -right-6 hidden lg:block h-12 w-12 -translate-y-1/2 text-muted-foreground/50" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
