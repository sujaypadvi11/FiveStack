'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Menu, Mountain } from 'lucide-react';

export default function Header() {
  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#projects', label: 'Projects' },
    { href: '#founders', label: 'Founders' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Mountain className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block">ScaleUp Software</span>
        </Link>
        <nav className="hidden gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="transition-colors hover:text-foreground/80 text-foreground/60"
          >
            Admin
          </Link>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <Link href="/" className="mr-6 flex items-center space-x-2 mb-6">
                <Mountain className="h-6 w-6 text-primary" />
                <span className="font-bold">ScaleUp Software</span>
              </Link>
              <div className="grid gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex w-full items-center py-2 text-lg font-semibold"
                  >
                    {link.label}
                  </Link>
                ))}
                 <Link
                  href="/admin"
                  className="flex w-full items-center py-2 text-lg font-semibold"
                >
                  Admin
                </Link>
              </div>
            </SheetContent>
          </Sheet>
          <a href="#contact">
            <Button className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              Let's Build Together
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
}
