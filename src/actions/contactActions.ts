'use server';

import { z } from 'zod';
import { runFlow } from '@genkit-ai/next/server';
import { saveContactInquiry, generateContactResponse } from '@/ai/flows/contact';

const contactSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    message: z.string().min(10),
});

export async function submitContactForm(values: z.infer<typeof contactSchema>) {
    const validation = contactSchema.safeParse(values);

    if (!validation.success) {
        return { success: false, message: "Invalid data provided." };
    }

    try {
        await runFlow(saveContactInquiry, validation.data);
        return { success: true };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Failed to submit message." };
    }
}

export async function generateAIResponse(message: string) {
    try {
        const response = await runFlow(generateContactResponse, message);
        return { success: true, response };
    } catch (error) {
        console.error(error);
        return { success: false, message: "Failed to generate AI response." };
    }
}
