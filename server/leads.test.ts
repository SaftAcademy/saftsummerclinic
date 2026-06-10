import { describe, expect, it, vi } from "vitest";
import { appRouter } from "./routers";

// Mock para la base de datos
vi.mock("./db", () => ({
  createLead: vi.fn(async (lead) => ({
    id: 1,
    ...lead,
    createdAt: new Date(),
    updatedAt: new Date(),
  })),
  getAllLeads: vi.fn(async () => []),
  getDb: vi.fn(async () => null),
}));

describe("leads.create", () => {
  it("should validate email format", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as any,
      res: {} as any,
    });

    try {
      await caller.leads.create({
        nombrePadre: "Juan García",
        nombreJugador: "Carlos García",
        edadJugador: 10,
        telefono: "+34 612345678",
        email: "invalid-email",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  }, { timeout: 10000 });

  it("should reject age below 7", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as any,
      res: {} as any,
    });

    try {
      await caller.leads.create({
        nombrePadre: "Juan García",
        nombreJugador: "Carlos García",
        edadJugador: 5,
        telefono: "+34 612345678",
        email: "juan@example.com",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  }, { timeout: 10000 });

  it("should require all fields", async () => {
    const caller = appRouter.createCaller({
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as any,
      res: {} as any,
    });

    try {
      await caller.leads.create({
        nombrePadre: "",
        nombreJugador: "Carlos García",
        edadJugador: 10,
        telefono: "+34 612345678",
        email: "juan@example.com",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.code).toBe("BAD_REQUEST");
    }
  }, { timeout: 10000 });
});
