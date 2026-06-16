import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { createLead, getAllLeads } from "./db";
import { notifyOwner } from "./_core/notification";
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
        // UTM parameters
        utmSource: z.string().nullable().optional(),
        utmMedium: z.string().nullable().optional(),
        utmCampaign: z.string().nullable().optional(),
        utmContent: z.string().nullable().optional(),
        utmTerm: z.string().nullable().optional(),
      }))
      .mutation(async ({ input }) => {
        const leadData = {
          nombrePadre: input.nombrePadre,
          nombreJugador: input.nombreJugador,
          edadJugador: input.edadJugador,
          telefono: input.telefono,
          email: input.email,
          leadSource: "landing_saft_summer_clinic_2026",
          utmSource: input.utmSource || null,
          utmMedium: input.utmMedium || null,
          utmCampaign: input.utmCampaign || null,
          utmContent: input.utmContent || null,
          utmTerm: input.utmTerm || null,
        };
        
        const lead = await createLead(leadData);
        
        // Notificar al propietario
        if (lead) {
          console.log('[Leads] Attempting to notify owner for lead:', lead.id);
          try {
            const notifyResult = await notifyOwner({
              title: `🎯 Nuevo Lead - ${input.nombreJugador}`,
              content: `📋 INFORMACIÓN DEL LEAD\n\nPadre: ${input.nombrePadre}\nJugador: ${input.nombreJugador}\nEdad: ${input.edadJugador} años\nTeléfono: ${input.telefono}\nEmail: ${input.email}\n\n📊 ATRIBUCIÓN (UTM)\nSource: ${input.utmSource || 'N/A'}\nMedium: ${input.utmMedium || 'N/A'}\nCampaign: ${input.utmCampaign || 'N/A'}\nContent: ${input.utmContent || 'N/A'}\nTerm: ${input.utmTerm || 'N/A'}\n\n⏰ Fecha: ${new Date().toLocaleString('es-ES')}\n\n👉 Llama ahora para seguimiento comercial`,
            });
            console.log('[Leads] Notification result:', notifyResult);
          } catch (error) {
            console.error("[Leads] Failed to notify owner:", error);
          }
        }
        
        return { success: !!lead, lead };
      }),
    
    list: publicProcedure
      .query(async () => {
        return await getAllLeads();
      }),
    
    exportCSV: publicProcedure
      .query(async () => {
        const leads = await getAllLeads();
        
        // Crear CSV
        const headers = [
          "ID",
          "Nombre Padre",
          "Nombre Jugador",
          "Edad",
          "Teléfono",
          "Email",
          "UTM Source",
          "UTM Medium",
          "UTM Campaign",
          "UTM Content",
          "UTM Term",
          "Lead Source",
          "Fecha Creación",
        ];
        
        const rows = leads.map(lead => [
          lead.id,
          `"${lead.nombrePadre}"`,
          `"${lead.nombreJugador}"`,
          lead.edadJugador,
          `"${lead.telefono}"`,
          lead.email,
          lead.utmSource || "",
          lead.utmMedium || "",
          lead.utmCampaign || "",
          lead.utmContent || "",
          lead.utmTerm || "",
          lead.leadSource,
          lead.createdAt.toISOString(),
        ]);
        
        const csv = [
          headers.join(","),
          ...rows.map(row => row.join(",")),
        ].join("\n");
        
        return {
          csv,
          filename: `leads_${new Date().toISOString().split('T')[0]}.csv`,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
