'use client';

import { useState, useEffect, useTransition } from 'react';
import type { ContactInquiry } from '@/ai/flows/contact';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { generateAIResponse } from '@/actions/contactActions';
import { useToast } from '@/hooks/use-toast';
import { Copy, Check } from 'lucide-react';

interface GenerateResponseDialogProps {
    isOpen: boolean;
    onOpenChange: (isOpen: boolean) => void;
    inquiry: ContactInquiry | null;
}

export default function GenerateResponseDialog({ isOpen, onOpenChange, inquiry }: GenerateResponseDialogProps) {
    const [isPending, startTransition] = useTransition();
    const [response, setResponse] = useState('');
    const [isCopied, setIsCopied] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (isOpen && inquiry) {
            setResponse('');
            startTransition(async () => {
                const result = await generateAIResponse(inquiry.message);
                if (result.success) {
                    setResponse(result.response!);
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Error',
                        description: result.message || 'Failed to generate AI response.',
                    });
                    onOpenChange(false);
                }
            });
        }
    }, [isOpen, inquiry, toast, onOpenChange]);
    
    const handleCopy = () => {
        navigator.clipboard.writeText(response);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        toast({ title: 'Copied to clipboard!' });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle>Generate AI Response</DialogTitle>
                    <DialogDescription>
                        AI-drafted response for the message from {inquiry?.name}. You can edit it below.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Original Message:</h4>
                        <p className="text-sm p-3 bg-secondary rounded-md text-muted-foreground">{inquiry?.message}</p>
                    </div>
                    <div className="space-y-2 relative">
                        <h4 className="font-semibold text-sm">AI-Generated Draft:</h4>
                        {isPending ? (
                           <div className="space-y-2">
                               <Skeleton className="h-4 w-full" />
                               <Skeleton className="h-4 w-full" />
                               <Skeleton className="h-4 w-3/4" />
                           </div>
                        ) : (
                            <>
                                <Textarea
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    rows={8}
                                />
                                <Button
                                    size="icon"
                                    variant="ghost"
                                    className="absolute top-8 right-2"
                                    onClick={handleCopy}
                                >
                                    {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
