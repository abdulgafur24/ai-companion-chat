import { z } from "zod";
import { ai } from "~/server/ai/client";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const chatRouter = createTRPCRouter({
  chat: publicProcedure
    .input(z.object({ message: z.string() }))
    .mutation(async ({ input }) => {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: input.message,
      });

      return response.text;
    }),
});
