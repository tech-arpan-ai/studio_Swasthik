import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Integration } from '@/components/landing/integration';
import { About } from '@/components/landing/about';
import { HealthSchemes } from '@/components/landing/health-schemes';
import { DashboardPreview } from '@/components/landing/dashboard-preview';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="relative">
          <Features />
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] -mb-1">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[150px] fill-background"><path d="M1200 120L0 16.48 0 0 1200 0 1200 120z"></path></svg>
          </div>
        </div>
        <DashboardPreview />
        <HealthSchemes />
        <div className="relative">
          <Integration />
           <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] -mb-1">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[150px] fill-secondary"><path d="M1200 120L0 16.48 0 0 1200 0 1200 120z"></path></svg>
          </div>
        </div>
        <About />
      </main>
      <Footer />
    </div>
  );
}
