import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Code, Smartphone, PenTool, LayoutDashboard, CloudCog } from 'lucide-react';

const services = [
  {
    icon: <Code className="w-8 h-8 text-primary" />,
    title: 'Web Development',
    description: 'Crafting responsive, high-performance websites and web applications tailored to your business needs.',
  },
  {
    icon: <Smartphone className="w-8 h-8 text-primary" />,
    title: 'App Development (iOS & Android)',
    description: 'Building beautiful and intuitive mobile applications for both iOS and Android platforms.',
  },
  {
    icon: <PenTool className="w-8 h-8 text-primary" />,
    title: 'UI/UX Design',
    description: 'Designing user-centric interfaces that are not only visually appealing but also provide a seamless user experience.',
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-primary" />,
    title: 'Business Dashboards',
    description: 'Developing custom dashboards to help you visualize data, track KPIs, and make informed business decisions.',
  },
  {
    icon: <CloudCog className="w-8 h-8 text-primary" />,
    title: 'SaaS Product Design',
    description: 'From concept to launch, we design and build scalable SaaS products that users love.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Our Expertise
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We offer a comprehensive suite of services to bring your digital products to life.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col items-start p-6 hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="flex items-center gap-4">
                    {service.icon}
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardDescription className="mt-4 text-base">
                {service.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
