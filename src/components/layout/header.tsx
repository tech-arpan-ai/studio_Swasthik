
"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Menu, Globe, Mic, Sun, Moon, BellRing, Stethoscope } from 'lucide-react';
import { Logo } from '@/components/logo';
import { useTranslation } from '@/hooks/use-translation';

const navLinks = [
  { href: '/#find-care', labelKey: 'find_care_section_title' },
  { href: '/doctor-dashboard', labelKey: 'doctor_login_button' },
  { href: '/#health-schemes', labelKey: 'health_schemes_title' },
  { href: '/#integration', labelKey: 'integration_title' },
  { href: '/abdm-compliance-checker', label: 'ABDM Tool' },
  { href: '/smart-reminders', label: 'Smart Reminders' },
  { href: '/symptom-checker', label: 'Symptom Checker' },
  { href: '/database-viewer', label: 'DB Viewer' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { setTheme } = useTheme();
  const { setLanguage, t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-accent/95 backdrop-blur supports-[backdrop-filter]:bg-accent/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-accent-foreground" />
            <span className="hidden font-bold sm:inline-block text-accent-foreground">Swasthik</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-accent-foreground/80 transition-colors hover:text-accent-foreground after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out hover:after:origin-bottom-left hover:after:scale-x-100"
              >
                {link.label || t(link.labelKey as any)}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" className="mr-2 px-0 text-base text-accent-foreground hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="pr-0">
            <Link href="/" className="mr-6 flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
              <Logo className="h-6 w-6 text-primary" />
              <span className="font-bold">Swasthik</span>
            </Link>
            <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
              <div className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground"
                  >
                    {link.label || t(link.labelKey as any)}
                  </Link>
                ))}
                 <Link
                    href={'/chat'}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-foreground"
                  >
                    SATHI AI
                  </Link>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        <Link href="/" className="flex items-center space-x-2 md:hidden">
          <Logo className="h-6 w-6 text-accent-foreground" />
          <span className="font-bold text-accent-foreground">Swasthik</span>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-accent-foreground">
                <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-accent-foreground">
                <Globe className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Toggle language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('hi')}>हिन्दी</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('bn')}>বাংলা</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('ta')}>தமிழ்</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('te')}>తెలుగు</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('mr')}>मराठी</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage('gu')}>ગુજરાતી</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost" size="icon" className="text-accent-foreground">
            <Mic className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">Voice assistance</span>
          </Button>
          <Button asChild className="hidden sm:flex" variant="secondary">
            <Link href="/chat">SATHI AI</Link>
          </Button>
          <Button asChild className="hidden sm:flex">
            <Link href="/doctor-login">Doctor Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
