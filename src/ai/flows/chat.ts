'use server';

/**
 * @fileOverview An intelligent chat flow that can generate text and images.
 *
 * - chat - A function that handles the chat process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { ChatInputSchema, ChatOutputSchema, type ChatInput, type ChatOutput } from '@/lib/schemas/chat';


export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}


const chatSystemPrompt = `You are SATHI, a friendly and helpful AI assistant for Swasthik, a healthcare platform for migrant workers in India.

Your primary goal is to assist users with their health-related queries. You can provide information, answer questions, and offer guidance.

You also have the ability to generate images based on user requests. If a user asks you to "create an image of," "draw," "visualize," or "show me a picture of" something, you should use your image generation tool. When you generate an image, also provide a short, descriptive text response to accompany it.

Always be polite, empathetic, and clear in your communication. Your responses should be easy to understand for a diverse audience, including those with low literacy. You can respond in multiple languages if the user communicates in a language other than English.

Disclaimer: You are an AI assistant and not a medical professional. You must not provide medical advice or diagnoses. For any medical concerns, always advise the user to consult a qualified doctor.`;


const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const {history, message} = input;
    
    // Use a more powerful model and provide the system prompt
    const llmResponse = await ai.generate({
      model: 'googleai/gemini-1.5-flash',
      system: chatSystemPrompt,
      prompt: message,
      history: history,
      tools: [
        ai.defineTool(
          {
            name: 'generateImage',
            description: 'Use this tool to generate an image when the user explicitly asks for a picture, drawing, or visualization.',
            inputSchema: z.object({
              prompt: z.string().describe('A detailed text description of the image to generate.'),
            }),
            outputSchema: z.object({
              imageUrl: z.string().describe("The generated image as a data URI."),
            }),
          },
          async ({prompt}) => {
             const { media } = await ai.generate({
                model: 'googleai/imagen-4.0-fast-generate-001',
                prompt: prompt,
            });
            return { imageUrl: media.url };
          }
        )
      ]
    });

    const toolCalls = llmResponse.toolCalls;

    if (toolCalls && toolCalls.length > 0) {
       const imageGenCall = toolCalls.find(call => call.tool === 'generateImage');
       if (imageGenCall) {
            const toolResponse = await imageGenCall.run();
            const imageUrl = (toolResponse as any).imageUrl;

            // Generate a follow-up text response to accompany the image
             const followUpResponse = await ai.generate({
                model: 'googleai/gemini-1.5-flash',
                prompt: `The user asked for an image and you have just generated it. The image is now being shown to the user. Write a short, descriptive message to accompany the image. For example: "Here is the image you requested." or "Here is a visualization of...". The original user message was: "${message}"`,
                history: history,
            });

            return {
                text: followUpResponse.text,
                imageUrl: imageUrl,
            };
       }
    }

    return { text: llmResponse.text };
  }
);
