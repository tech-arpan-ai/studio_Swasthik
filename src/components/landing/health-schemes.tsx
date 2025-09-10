import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { List, ListItem } from "@/components/ui/list";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

const nationalSchemes = [
  { name: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (PM-JAY)", href: "https://pmjay.gov.in" },
  { name: "Central Government Health Scheme (CGHS)", href: "https://cghs.gov.in" },
  { name: "Employees' State Insurance Corporation (ESIC)", href: "https://www.esic.gov.in" }
];

const stateSchemes = [
  { name: "Andhra Pradesh (YSR Aarogyasri)", href: "https://www.ysraarogyasri.ap.gov.in" },
  { name: "Gujarat (Mukhyamantri Amrutam Yojana)", href: "https://www.magujarat.com" },
  { name: "Karnataka (Yeshasvini/Ayushman Bharat-Arogya Karnataka)", href: "https://sast.karnataka.gov.in" },
  { name: "Kerala (Karunya Health Scheme)", href: "https://sha.kerala.gov.in" },
  { name: "Maharashtra (Mahatma Jyotiba Phule Jan Arogya Yojana)", href: "https://www.jeevandayee.gov.in" },
  { name: "Odisha (Biju Swasthya Kalyan Yojana)", href: "https://bsky.odisha.gov.in" },
  { name: "Rajasthan (Mukhyamantri Chiranjeevi Swasthya Bima Yojana)", href: "https://chiranjeevi.rajasthan.gov.in" },
  { name: "Tamil Nadu (Chief Minister's Comprehensive Health Insurance Scheme)", href: "http://cmchistn.com" },
  { name: "Telangana (Employees and Journalists Health Scheme)", href: "http://www.ehf.telangana.gov.in" },
  { name: "West Bengal (Swasthya Sathi Scheme)", href: "https://swasthyasathi.gov.in" }
];


export function HealthSchemes() {
  return (
    <section id="health-schemes" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Government Health Schemes</h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore national and state-level health schemes available for citizens.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl py-12">
           <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-semibold">National Health Schemes</AccordionTrigger>
              <AccordionContent>
                <List>
                  {nationalSchemes.map((scheme, index) => (
                    <ListItem key={index}>
                       <Link href={scheme.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group">
                          <span>{scheme.name}</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                    </ListItem>
                  ))}
                </List>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-semibold">State Health Schemes</AccordionTrigger>
              <AccordionContent>
                 <List>
                  {stateSchemes.map((scheme, index) => (
                    <ListItem key={index}>
                       <Link href={scheme.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between group">
                          <span>{scheme.name}</span>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                    </ListItem>
                  ))}
                </List>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
