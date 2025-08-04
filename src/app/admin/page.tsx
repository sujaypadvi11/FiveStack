import { runFlow } from '@genkit-ai/next/server';
import { listContactInquiries } from '@/ai/flows/contact';
import { ContactList } from './components/ContactList';
import { Mail } from 'lucide-react';

export default async function AdminPage() {
    const inquiries = await runFlow(listContactInquiries);

    return (
        <div className="container mx-auto py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
                    Contact Inquiries
                </h1>
                <p className="mt-2 text-lg text-muted-foreground">
                    Review and respond to incoming messages from potential clients.
                </p>
            </div>

            {inquiries.length > 0 ? (
                <ContactList inquiries={inquiries} />
            ) : (
                <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
                    <Mail className="w-16 h-16 text-muted-foreground" />
                    <h2 className="mt-4 text-xl font-semibold">No inquiries yet</h2>
                    <p className="mt-1 text-muted-foreground">New messages from the contact form will appear here.</p>
                </div>
            )}
        </div>
    );
}
