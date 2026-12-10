import { asc, desc, lte, sql } from "drizzle-orm";
import { getDb } from "../../../db";
import { orders, staff, stockItems, tasks } from "../../../db/schema";

export const dynamic = "force-dynamic";

const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
});

const tones: Record<string, string> = {
  "In Zubereitung": "amber",
  Bereit: "green",
  Neu: "blue",
  Serviert: "gray",
};

export async function GET() {
  try {
    const db = getDb();
    const [orderRows, stockRows, staffRows, taskRows] = await Promise.all([
      db.select().from(orders).orderBy(desc(orders.id)).limit(10),
      db
        .select()
        .from(stockItems)
        .where(lte(stockItems.quantity, stockItems.minQuantity))
        .orderBy(sql`${stockItems.quantity}::float / ${stockItems.maxQuantity}`),
      db.select().from(staff).orderBy(asc(staff.id)),
      db.select().from(tasks).orderBy(asc(tasks.dueTime)),
    ]);

    const now = Date.now();
    return Response.json({
      orders: orderRows.map((o) => ({
        id: `#${o.id}`,
        table: o.location,
        items: o.items,
        time: `${Math.max(1, Math.round((now - o.createdAt.getTime()) / 60000))} Min.`,
        total: euro.format(o.totalCents / 100),
        status: o.status,
        tone: tones[o.status] ?? "gray",
      })),
      stock: stockRows.map((s) => ({
        name: s.name,
        amount: `${s.quantity} ${s.unit}`,
        percent: Math.round((s.quantity / s.maxQuantity) * 100),
      })),
      shift: {
        onDuty: staffRows.filter((s) => s.status === "Im Dienst").length,
        onBreak: staffRows.filter((s) => s.status === "Pause").length,
        missing: staffRows.filter((s) => s.status === "Fehlend").length,
        initials: staffRows
          .filter((s) => s.status === "Im Dienst")
          .slice(0, 5)
          .map((s) => s.initials),
      },
      tasks: taskRows.map((t) => ({
        id: t.id,
        label: t.label,
        time: t.dueTime.slice(0, 5),
        done: t.done,
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error";
    return Response.json({ error: message }, { status: 500 });
  }
}
