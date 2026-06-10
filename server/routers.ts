import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createLead, getAllLeads } from "./db";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(z.object({
        nombrePadre: z.string().min(1, "Nombre del padre es requerido"),
        nombreJugador: z.string().min(1, "Nombre del jugador es requerido"),
        edadJugador: z.number().min(7, "Edad mínima es 7 años"),
        telefono: z.string().min(1, "Teléfono es requerido"),
        email: z.string().email("Email válido es requerido"),
      }))
      .mutation(async ({ input }) => {
        const lead = await createLead(input);
        return { success: !!lead, lead };
      }),
    list: publicProcedure
      .query(async () => {
        return await getAllLeads();
      }),
  }),
});

export type AppRouter = typeof appRouter;
