'use client';

import { useState } from 'react';
import type { ContactInquiry } from '@/ai/flows/contact';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import { Bot, Mail, User } from 'lucide-react';
import GenerateResponseDialog from './GenerateResponseDialog';

export function ContactList({ inquiries }: { inquiries: ContactInquiry[] }) {
    const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(null);

    return (
        <>
            <div className="grid gap-6">
                {inquiries.map((inquiry) => (
                    <Card key={inquiry.id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <User className="w-5 h-5" />
                                        {inquiry.name}
                                    </CardTitle>
                                    <CardDescription className="flex items-center gap-2 mt-1">
                                        <Mail className="w-4 h-4" />
                                        {inquiry.email}
                                    </CardDescription>
                                </div>
                                <span className="text-sm text-muted-foreground">
                                    {formatDistanceToNow(new Date(inquiry.createdAt), { addSuffix: true })}
                                </span>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-foreground/90">{inquiry.message}</p>
                        </CardContent>
                        <CardFooter>
                            <Button onClick={() => setSelectedInquiry(inquiry)}>
                                <Bot className="mr-2 h-4 w-4" />
                                Generate Response
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            <GenerateResponseDialog
                isOpen={!!selectedInquiry}
                onOpenChange={(isOpen) => !isOpen && setSelectedInquiry(null)}
                inquiry={selectedInquiry}
            />
        </>
    );
}
