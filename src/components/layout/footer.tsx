import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <p className="text-base font-bold">Swasthya Setu</p>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Swasthya Setu. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 text-center text-xs text-muted-foreground">
          Credits: Built with Next.js and Firebase. Icons by Lucide.
        </div>
      </div>
    </footer>
  );
}
