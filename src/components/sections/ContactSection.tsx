import ContactForm from '../ContactForm';

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Let's turn your idea into a reality. Fill out the form, and we'll get back to you within 24 hours to schedule a free consultation.
            </p>
            <p className="mt-2 text-lg text-muted-foreground">
              We're excited to hear about your project and explore how we can build something amazing together.
            </p>
          </div>
          <div className="bg-card p-8 rounded-lg shadow-lg">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
