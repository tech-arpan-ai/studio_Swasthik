"use client";

import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Integration } from '@/components/landing/integration';
import { About } from '@/components/landing/about';
import { HealthSchemes } from '@/components/landing/health-schemes';
import { DashboardPreview } from '@/components/landing/dashboard-preview';
import { FindCare } from '@/components/landing/find-care';
import { Team } from '@/components/landing/team';
import { VideoSection } from '@/components/landing/video-section';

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
