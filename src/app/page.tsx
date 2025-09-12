"use client";

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/app/landing/hero';
import { Features } from '@/app/landing/features';
import { Integration } from '@/app/landing/integration';
import { About } from '@/app/landing/about';
import { HealthSchemes } from '@/app/landing/health-schemes';
import { DashboardPreview } from '@/app/landing/dashboard-preview';
import { FindCare } from '@/app/landing/find-care';
import { Team } from '@/app/landing/team';
import { VideoSection } from '@/app/landing/video-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <FindCare />
        <DashboardPreview />
        <div className="bg-muted">
          <HealthSchemes />
        </div>
        <Integration />
        <About />
        <Team />
        <VideoSection />
      </main>
      <Footer />
    </div>
  );
}
