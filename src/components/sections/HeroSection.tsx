import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-[calc(100vh-3.5rem)] flex items-center justify-center text-center">
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-primary/10 via-background to-background" />
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            We Build Custom Software That Scales
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl">
            From sleek mobile apps to powerful business dashboards, our team of expert founders turns your vision into reality.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="#contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                Let's Build Together
              </Button>
            </Link>
            <Link href="#projects">
              <Button size="lg" variant="ghost">
                View Our Work &rarr;
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
