import { defineFlow } from 'genkit';
import { z } from 'zod';
import { ai } from '../genkit';

export const contactInquirySchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
  createdAt: z.string(),
  response: z.string().optional(),
});

export type ContactInquiry = z.infer<typeof contactInquirySchema>;

const mockDb: ContactInquiry[] = [
    {
      id: '1',
      name: 'Jane Doe',
      email: 'jane.doe@example.com',
      message: 'Hello, I am interested in developing a new ride-hailing application for my city. Can we discuss the possibilities?',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: '2',
      name: 'John Smith',
      email: 'john.smith@example.com',
      message: 'We need a new business intelligence dashboard to track our KPIs. Our current system is outdated. Looking for a modern solution.',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
];

export const saveContactInquiry = defineFlow(
  {
    name: 'saveContactInquiry',
    inputSchema: contactInquirySchema.omit({ id: true, createdAt: true, response: true }),
    outputSchema: contactInquirySchema,
  },
  async (inquiry) => {
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: new Date().getTime().toString(),
      createdAt: new Date().toISOString(),
    };
    mockDb.push(newInquiry);
    return newInquiry;
  }
);


export const listContactInquiries = defineFlow(
  {
    name: 'listContactInquiries',
    inputSchema: z.void(),
    outputSchema: z.array(contactInquirySchema),
  },
  async () => {
    return mockDb.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
);

export const generateContactResponse = defineFlow(
  {
    name: 'generateContactResponse',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (message) => {
    const prompt = `A potential client sent the following message through a website contact form. Draft a professional, friendly, and helpful initial response. The goal is to acknowledge their message, express interest in their project, and suggest scheduling a brief introductory call. Keep it concise.

Client's message: "${message}"

Draft response:`;

    const llmResponse = await ai.generate({
      prompt,
      model: 'googleai/gemini-2.0-flash',
      config: {
        temperature: 0.5,
      },
    });

    return llmResponse.text();
  }
);
