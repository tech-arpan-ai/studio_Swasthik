
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Integration } from '@/components/landing/integration';
import { About } from '@/components/landing/about';
import { HealthSchemes } from '@/components/landing/health-schemes';
import { DashboardPreview } from '@/components/landing/dashboard-preview';
import { FindCare } from '@/components/landing/find-care';
import { ImageGallery } from '@/components/landing/image-gallery';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <ImageGallery />
        <Features />
        <FindCare />
        <DashboardPreview />
        <div className="bg-muted">
          <HealthSchemes />
        </div>
        <Integration />
        <About />
      </main>
      <Footer />
    </div>
  );
}
