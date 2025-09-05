'use server';

/**
 * @fileOverview An AI agent for generating personalized responses to contact form submissions.
 *
 * - generateContactResponse - A function that generates a personalized response to a contact form submission.
 * - ContactResponseInput - The input type for the generateContactResponse function.
 * - ContactResponseOutput - The return type for the generateContactResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContactResponseInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the contact form.'),
  email: z.string().email().describe('The email address of the person submitting the contact form.'),
  message: z.string().describe('The message content from the contact form.'),
});
export type ContactResponseInput = z.infer<typeof ContactResponseInputSchema>;

const ContactResponseOutputSchema = z.object({
  suggestedResponse: z.string().describe('A personalized suggested response to the contact form submission.'),
});
export type ContactResponseOutput = z.infer<typeof ContactResponseOutputSchema>;

export async function generateContactResponse(input: ContactResponseInput): Promise<ContactResponseOutput> {
  return contactResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contactResponsePrompt',
  input: {schema: ContactResponseInputSchema},
  output: {schema: ContactResponseOutputSchema},
  prompt: `You are Vamshi, a Data Engineer creating a personalized response to a message received through your portfolio website's contact form.  Use a tone that is professional, friendly, and helpful.

  Based on the message, create a personalized suggested response.

  Name: {{{name}}}
  Email: {{{email}}}
  Message: {{{message}}}

  Suggested Response:`, 
});

const contactResponseFlow = ai.defineFlow(
  {
    name: 'contactResponseFlow',
    inputSchema: ContactResponseInputSchema,
    outputSchema: ContactResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
