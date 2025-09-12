
"use client";

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { teamMembers, TeamMember } from '@/lib/team-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Team() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (section) {
      const members = gsap.utils.toArray('.team-member');
      gsap.from(members, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        stagger: 0.1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }
  }, []);

  const getImageForMember = (member: TeamMember) => {
    const image = PlaceHolderImages.find(img => img.id === member.imageId);
    return image || { imageUrl: `https://picsum.photos/seed/${member.id}/400/400`, description: 'Team member portrait', imageHint: 'person portrait' };
  };

  return (
    <section ref={sectionRef} id="team" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Meet the Team</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              The Minds Behind Swasthik
            </h2>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We are a passionate team of innovators, developers, and healthcare advocates dedicated to making a difference.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {teamMembers.map((member) => {
            const memberImage = getImageForMember(member);
            return (
              <div key={member.id} className="team-member text-center group">
                <Card className="overflow-hidden rounded-full w-48 h-48 mx-auto border-4 border-primary/20 shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-primary/30">
                    <Image
                      src={memberImage.imageUrl}
                      alt={memberImage.description}
                      data-ai-hint={memberImage.imageHint}
                      width={192}
                      height={192}
                      className="w-full h-full object-cover"
                    />
                </Card>
                <div className="mt-4">
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-sm text-primary">{member.role}</p>
                  <p className="text-sm text-muted-foreground mt-2">{member.bio}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
