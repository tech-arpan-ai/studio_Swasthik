import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { UserPlus, QrCode, Stethoscope, FileText } from 'lucide-react';

const workflowSteps = [
  {
    icon: <UserPlus className="w-8 h-8 text-primary" />,
    title: 'Register Worker',
    description: 'Employers, NGOs, or health workers register a migrant worker on the platform.',
  },
  {
    icon: <QrCode className="w-8 h-8 text-primary" />,
    title: 'Issue Health ID',
    description: 'A unique QR code is generated and issued as a physical card or digital pass.',
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-primary" />,
    title: 'Scan at Clinic',
    description: 'A doctor scans the QR code to request access to the worker\'s health records.',
  },
  {
    icon: <FileText className="w-8 h-8 text-primary" />,
    title: 'View Records',
    description: 'Upon consent, the doctor securely views the portable health records.',
  },
];

export function Integration() {
  return (
    <section id="integration" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Simple & Seamless Integration</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our platform supports easy enrollment for employers, NGOs, and government health workers.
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
