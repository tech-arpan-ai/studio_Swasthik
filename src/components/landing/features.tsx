import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QrCode, WifiOff, Languages, GitMerge, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <QrCode className="w-8 h-8 text-blue-500" />,
    title: 'Health ID (QR Code / Aadhaar linked)',
    description: 'Each worker gets a unique QR code card or digital wallet pass for instant access to their health records.',
  },
  {
    icon: <WifiOff className="w-8 h-8 text-red-500" />,
    title: 'Offline & Low Bandwidth Support',
    description: 'Works as a Progressive Web App (PWA) with local encrypted storage, and syncs when connection is available.',
  },
  {
    icon: <Languages className="w-8 h-8 text-green-500" />,
    title: 'Multi-Language & Voice Support',
    description: 'Interfaces in Hindi, Bengali, Oriya, Bhojpuri, with voice assistance to bridge literacy gaps.',
  },
  {
    icon: <GitMerge className="w-8 h-8 text-yellow-500" />,
    title: 'Interoperability with ABDM',
    description: 'FHIR compliant, seamlessly integrates with the Ayushman Bharat Digital Health Mission ecosystem.',
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-purple-500" />,
    title: 'Privacy & Security',
    description: 'Robust role-based access control for doctors, employers, and NGOs, ensuring data privacy and security.',
  },
];

export function Features() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Key Features</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A comprehensive solution designed for the unique needs of migrant workers.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {features.map((feature, index) => (
            <Card key={index} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-2 hover:shadow-primary/30">
              <CardHeader className="gap-4">
                {feature.icon}
                <div className="space-y-1">
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
