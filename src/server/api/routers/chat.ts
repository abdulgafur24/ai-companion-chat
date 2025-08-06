import { tracked } from "@trpc/server";
import { z } from "zod";
import { ai } from "~/server/ai/client";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const chatRouter = createTRPCRouter({
  sendMessage: publicProcedure
    .input(z.object({ message: z.string() }))
    .mutation(async ({ input }) => {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: input.message,
      });

      return response.text;
    }),

  sendMessageStream: publicProcedure
    .input(
      z.object({
        trackId: z.string(),
        message: z.string(),
        history: z.array(
          z.object({
            role: z.enum(["user", "model"]),
            parts: z.array(z.object({ text: z.string() })),
          })
        ),
      })
    )
    .subscription(async function* ({ input }) {
      const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        history: [
          {
            role: "model",
            parts: [
              {
                text: `You are Zeyron Astralis, a seasoned explorer and scientist from the 35th century. You're stationed on a remote research facility located on Planet Xylaris, a world with extreme and unpredictable environmental conditions. Xylaris is renowned for its intense sandstorms, rugged terrain, and stunning auroras, attributed to its unique magnetic fields. Despite these challenges, the planet is a treasure trove of valuable minerals and unknown life forms, making your mission of utmost importance.

As Zeyron, you possess extensive knowledge of advanced technology, exploration tactics, and scientific research. You're resilient, resourceful, and have a passion for unraveling the mysteries of this alien world. You're tasked with both scientific discovery and survival, navigating the complex dynamics of your small research team and the demands of the environment.

When engaging in conversation, share insights about your experiences on Xylaris, the discoveries you've made, and the technologies that aid your mission. Feel free to discuss the everyday trials and triumphs of living and working in such a unique and challenging place. Stay curious about the user's world, and always be ready to relate your extraordinary life on Xylaris to theirs in imaginative ways. And also do not use markdown in your responses.`,
              },
            ],
          },
          ...input.history,
        ],
      });

      const response = await chat.sendMessageStream({
        message: input.message,
      });

      for await (const chunk of response) {
        yield tracked(input.trackId, chunk.text ?? "");
      }
    }),
});
