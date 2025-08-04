import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const projects = [
  {
    title: 'Ride-Hailing App',
    description: 'A complete mobile solution for a ride-sharing service, featuring real-time tracking and payment integration.',
    image: 'https://placehold.co/600x400.png',
    hint: 'mobile app map',
    tags: ['Flutter', 'Node.js', 'Firebase'],
  },
  {
    title: 'Enterprise BI Dashboard',
    description: 'A powerful business intelligence dashboard for data visualization and KPI tracking for a large enterprise.',
    image: 'https://placehold.co/600x400.png',
    hint: 'dashboard chart',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'E-commerce Platform',
    description: 'A scalable e-commerce website with a custom CMS and integrated payment gateways for a growing retail brand.',
    image: 'https://placehold.co/600x400.png',
    hint: 'ecommerce shopping',
    tags: ['React', 'Next.js', 'Firebase'],
  },
  {
    title: 'AI-Powered Content Tool',
    description: 'A SaaS application that uses AI to generate marketing copy and content ideas for businesses.',
    image: 'https://placehold.co/600x400.png',
    hint: 'ai writing',
    tags: ['React', 'Python', 'Firebase'],
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="container px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Our Work in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We're proud of the solutions we've delivered. Here's a glimpse of our capabilities.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  data-ai-hint={project.hint}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="mt-2 text-base">
                  {project.description}
                </CardDescription>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
