import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const founders = [
  {
    name: 'Sujay',
    role: 'CEO',
    bio: 'Visionary leader with a passion for UI/UX and Business Strategy.',
    initials: 'S',
    image: 'https://placehold.co/100x100.png',
    hint: 'man professional',
  },
  {
    name: 'Aniket',
    role: 'CTO',
    bio: 'Full-stack guru specializing in scalable App & Web Development.',
    initials: 'A',
    image: 'https://placehold.co/100x100.png',
    hint: 'man tech',
  },
  {
    name: 'Udayan',
    role: 'COO',
    bio: 'Master of operations and an expert in App & Web Development.',
    initials: 'U',
    image: 'https://placehold.co/100x100.png',
    hint: 'man glasses',
  },
  {
    name: 'Utkal',
    role: 'CPO',
    bio: 'Product expert with deep knowledge in App & Web Development.',
    initials: 'U',
    image: 'https://placehold.co/100x100.png',
    hint: 'man smile',
  },
  {
    name: 'Pavan',
    role: 'CIO',
    bio: 'Specialist in Web Development and creator of powerful internal tools.',
    initials: 'P',
    image: 'https://placehold.co/100x100.png',
    hint: 'man engineer',
  },
];

export default function FoundersSection() {
  return (
    <section id="founders" className="py-16 sm:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Meet the Minds Behind the Magic
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are a team of passionate builders and problem-solvers.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {founders.map((founder) => (
            <Card key={founder.name} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={founder.image} alt={founder.name} data-ai-hint={founder.hint} />
                  <AvatarFallback>{founder.initials}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl">{founder.name}</CardTitle>
                <CardDescription className="text-primary font-semibold">{founder.role}</CardDescription>
                <p className="mt-2 text-muted-foreground text-sm">{founder.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
