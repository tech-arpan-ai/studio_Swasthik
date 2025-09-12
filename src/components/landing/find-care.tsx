import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Search } from "lucide-react";

export function FindCare() {
  return (
    <section id="find-care" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-4">
             <div className="inline-block rounded-lg bg-primary/20 px-3 py-1 text-sm text-primary-foreground">Find Care</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Find Clinics & Doctors Nearby
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Get immediate access to healthcare. Find trusted clinics and doctors in your area to get information about your health concerns and receive timely care.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-2xl py-12">
           <div className="flex w-full items-center space-x-2">
                <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Enter your location (e.g., city, PIN code)"
                        className="pl-10 h-12 text-lg"
                    />
                </div>
                <Button type="submit" size="lg">
                    <Search className="mr-2" />
                    Search
                </Button>
            </div>
             <p className="text-center text-sm text-muted-foreground mt-4">
                e.g., Mumbai, or 400001
             </p>
        </div>
      </div>
    </section>
  );
}
