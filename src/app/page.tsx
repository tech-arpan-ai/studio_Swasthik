import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Integration } from '@/components/landing/integration';
import { About } from '@/components/landing/about';
import { HealthSchemes } from '@/components/landing/health-schemes';
import { DashboardPreview } from '@/components/landing/dashboard-preview';
import { FindCare } from '@/components/landing/find-care';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="relative">
          <Features />
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg
              data-name="Layer 1"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="relative block w-full h-[80px] fill-background"
            >
              <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"></path>
            </svg>
          </div>
        </div>
        <FindCare />
        <DashboardPreview />
        <div className="relative bg-muted">
           <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
             <svg
                data-name="Layer 1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="relative block w-full h-[60px] fill-background"
              >
                <path d="M1200 120L0 120 0 0 1200 0 1200 120z" className="opacity-0"></path>
                <path d="M1200 34.93C1047.34,13.1,894.67,0,742,0,589.33,0,436.67,13.1,284,34.93,131.33,56.77,0,87.53,0,120H1200V34.93z" className="fill-muted"></path>
              </svg>
          </div>
          <HealthSchemes />
        </div>
        <div className="relative">
          <Integration />
           <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
             <svg
                data-name="Layer 1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1200 120"
                preserveAspectRatio="none"
                className="relative block w-full h-[70px] fill-secondary"
              >
                <path d="M600,112.77C268.63,112.77,0,45.42,0,45.42V0H1200V45.42C1200,45.42,931.37,112.77,600,112.77Z"></path>
              </svg>
          </div>
        </div>
        <About />
      </main>
      <Footer />
    </div>
  );
}
